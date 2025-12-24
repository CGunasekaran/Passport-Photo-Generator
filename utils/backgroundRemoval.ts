import { removeBackground } from "@imgly/background-removal";

export interface BackgroundRemovalOptions {
  backgroundColor: string;
}

export const removeAndReplaceBackground = async (
  imageFile: File | Blob,
  options: BackgroundRemovalOptions
): Promise<Blob> => {
  try {
    // Remove background
    const blob = await removeBackground(imageFile, {
      output: {
        format: "image/png",
        quality: 0.95,
      },
    });

    // Create canvas to add new background
    const img = await createImageFromBlob(blob);
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Could not get canvas context");
    }

    // Fill with specified background color
    ctx.fillStyle = getBackgroundColor(options.backgroundColor);
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw the image with removed background on top
    ctx.drawImage(img, 0, 0);

    // Convert canvas to blob
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Could not create blob"));
          }
        },
        "image/jpeg",
        0.95
      );
    });
  } catch (error) {
    console.error("Background removal error:", error);
    throw new Error("Failed to remove background. Please try again.");
  }
};

const createImageFromBlob = (blob: Blob): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    img.src = url;
  });
};

const getBackgroundColor = (colorName: string): string => {
  const colors: { [key: string]: string } = {
    white: "#FFFFFF",
    "light-grey": "#E5E7EB",
    "light-gray": "#E5E7EB",
    cream: "#FEF3E2",
    "off-white": "#F9FAFB",
    blue: "#DBEAFE",
    "light-blue": "#E0F2FE",
  };

  return colors[colorName.toLowerCase()] || "#FFFFFF";
};

export const hasTransparentBackground = async (
  imageFile: File
): Promise<boolean> => {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(false);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Check if any pixel has alpha < 255
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] < 255) {
            resolve(true);
            return;
          }
        }

        resolve(false);
      };

      img.onerror = () => resolve(false);
      img.src = e.target?.result as string;
    };

    reader.onerror = () => resolve(false);
    reader.readAsDataURL(imageFile);
  });
};
