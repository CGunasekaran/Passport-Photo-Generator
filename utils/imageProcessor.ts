import { detectFace, cropToFace, FaceDetectionResult } from "./faceDetection";
import { removeAndReplaceBackground } from "./backgroundRemoval";

export interface ProcessingOptions {
  useFaceDetection: boolean;
  removeBackground: boolean;
  backgroundColor: string;
}

export interface ProcessingResult {
  blob: Blob;
  faceDetection?: FaceDetectionResult;
}

export const resizeImageToPassportSize = async (
  file: File,
  targetWidth: number,
  targetHeight: number,
  options: ProcessingOptions = {
    useFaceDetection: false,
    removeBackground: false,
    backgroundColor: "white",
  }
): Promise<ProcessingResult> => {
  return new Promise(async (resolve, reject) => {
    try {
      let processedFile: File | Blob = file;

      // Step 1: Remove and replace background if requested
      if (options.removeBackground) {
        try {
          processedFile = await removeAndReplaceBackground(file, {
            backgroundColor: options.backgroundColor,
          });
        } catch (error) {
          console.error("Background removal failed:", error);
          // Continue with original image if background removal fails
        }
      }

      const reader = new FileReader();

      reader.onload = async (e) => {
        const img = new Image();

        img.onload = async () => {
          const canvas = document.createElement("canvas");
          canvas.width = targetWidth;
          canvas.height = targetHeight;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Could not get canvas context"));
            return;
          }

          let faceDetection: FaceDetectionResult | undefined;

          // Step 2: Detect face and crop if requested
          if (options.useFaceDetection) {
            try {
              faceDetection = await detectFace(img);

              if (faceDetection.detected && faceDetection.boundingBox) {
                // Crop to face with proper aspect ratio
                const targetAspect = targetWidth / targetHeight;
                cropToFace(
                  canvas,
                  img,
                  faceDetection.boundingBox,
                  targetAspect
                );
              } else {
                // No face detected, use standard crop
                standardCrop(canvas, img, targetWidth, targetHeight, ctx);
              }
            } catch (error) {
              console.error("Face detection failed:", error);
              standardCrop(canvas, img, targetWidth, targetHeight, ctx);
            }
          } else {
            // No face detection, use standard crop
            standardCrop(canvas, img, targetWidth, targetHeight, ctx);
          }

          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve({ blob, faceDetection });
              } else {
                reject(new Error("Could not create blob"));
              }
            },
            "image/jpeg",
            0.95
          );
        };

        img.onerror = () => reject(new Error("Could not load image"));
        img.src = e.target?.result as string;
      };

      reader.onerror = () => reject(new Error("Could not read file"));
      reader.readAsDataURL(processedFile);
    } catch (error) {
      reject(error);
    }
  });
};

const standardCrop = (
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  ctx: CanvasRenderingContext2D
): void => {
  // Calculate aspect ratios
  const imgAspect = img.width / img.height;
  const targetAspect = targetWidth / targetHeight;

  let sx = 0,
    sy = 0,
    sw = img.width,
    sh = img.height;

  // Crop to match aspect ratio
  if (imgAspect > targetAspect) {
    sw = img.height * targetAspect;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / targetAspect;
    sy = (img.height - sh) / 2;
  }

  // Draw and resize
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight);
};
