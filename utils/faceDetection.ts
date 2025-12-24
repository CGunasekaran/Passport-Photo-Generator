import { FilesetResolver, FaceDetector } from "@mediapipe/tasks-vision";

let faceDetector: FaceDetector | null = null;

export interface FaceDetectionResult {
  detected: boolean;
  faceCount: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  confidence?: number;
  warnings: string[];
}

export const initializeFaceDetector = async (): Promise<void> => {
  if (faceDetector) return;

  try {
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    faceDetector = await FaceDetector.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
        delegate: "GPU",
      },
      runningMode: "IMAGE",
      minDetectionConfidence: 0.5,
    });
  } catch (error) {
    console.error("Failed to initialize face detector:", error);
    throw new Error("Face detection initialization failed");
  }
};

export const detectFace = async (
  imageElement: HTMLImageElement
): Promise<FaceDetectionResult> => {
  const warnings: string[] = [];

  try {
    if (!faceDetector) {
      await initializeFaceDetector();
    }

    if (!faceDetector) {
      throw new Error("Face detector not initialized");
    }

    const detections = faceDetector.detect(imageElement);

    if (
      !detections ||
      !detections.detections ||
      detections.detections.length === 0
    ) {
      return {
        detected: false,
        faceCount: 0,
        warnings: ["No face detected in the image"],
      };
    }

    if (detections.detections.length > 1) {
      warnings.push(
        "Multiple faces detected. Please use a photo with only one person."
      );
    }

    const detection = detections.detections[0];
    const boundingBox = detection.boundingBox;

    if (!boundingBox) {
      return {
        detected: false,
        faceCount: 0,
        warnings: ["Could not determine face boundaries"],
      };
    }

    // Calculate face position relative to image
    const imageWidth = imageElement.naturalWidth;
    const imageHeight = imageElement.naturalHeight;
    const faceArea =
      (boundingBox.width * boundingBox.height) / (imageWidth * imageHeight);

    // Check if face is properly centered
    const faceCenterX = boundingBox.originX + boundingBox.width / 2;
    const faceCenterY = boundingBox.originY + boundingBox.height / 2;
    const imageCenterX = imageWidth / 2;
    const imageCenterY = imageHeight / 2;

    const horizontalOffset = Math.abs(faceCenterX - imageCenterX) / imageWidth;
    const verticalOffset = Math.abs(faceCenterY - imageCenterY) / imageHeight;

    if (horizontalOffset > 0.15) {
      warnings.push(
        "Face is not horizontally centered. Please center your face in the image."
      );
    }

    if (verticalOffset > 0.15) {
      warnings.push(
        "Face is not vertically centered. Please adjust your face position."
      );
    }

    // Check face size
    if (faceArea < 0.15) {
      warnings.push("Face is too small. Please move closer to the camera.");
    } else if (faceArea > 0.65) {
      warnings.push("Face is too large. Please move further from the camera.");
    }

    // Check if face is too close to edges
    if (boundingBox.originY < imageHeight * 0.05) {
      warnings.push("Face is too close to the top edge.");
    }

    return {
      detected: true,
      faceCount: detections.detections.length,
      boundingBox: {
        x: boundingBox.originX,
        y: boundingBox.originY,
        width: boundingBox.width,
        height: boundingBox.height,
      },
      confidence: detection.categories[0]?.score || 0,
      warnings,
    };
  } catch (error) {
    console.error("Face detection error:", error);
    return {
      detected: false,
      faceCount: 0,
      warnings: ["Face detection failed. Please try again."],
    };
  }
};

export const cropToFace = (
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  boundingBox: { x: number; y: number; width: number; height: number },
  targetAspect: number
): void => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const padding = 1.8; // Add padding around face
  const faceWidth = boundingBox.width * padding;
  const faceHeight = boundingBox.height * padding;

  const faceCenterX = boundingBox.x + boundingBox.width / 2;
  const faceCenterY = boundingBox.y + boundingBox.height / 2;

  // Calculate crop dimensions while maintaining aspect ratio
  let cropWidth, cropHeight;
  const faceAspect = faceWidth / faceHeight;

  if (faceAspect > targetAspect) {
    cropWidth = faceWidth;
    cropHeight = faceWidth / targetAspect;
  } else {
    cropHeight = faceHeight;
    cropWidth = faceHeight * targetAspect;
  }

  const cropX = Math.max(0, faceCenterX - cropWidth / 2);
  const cropY = Math.max(0, faceCenterY - cropHeight / 2);

  ctx.drawImage(
    sourceImage,
    cropX,
    cropY,
    Math.min(cropWidth, sourceImage.naturalWidth - cropX),
    Math.min(cropHeight, sourceImage.naturalHeight - cropY),
    0,
    0,
    canvas.width,
    canvas.height
  );
};
