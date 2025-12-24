import { PassportSpec } from "@/types";

export interface PrintLayoutOptions {
  paperSize: "A4" | "4x6" | "letter";
  photosPerSheet: number;
  spacing: number; // in mm
}

export interface PrintDimensions {
  paperWidthMm: number;
  paperHeightMm: number;
  paperWidthPx: number;
  paperHeightPx: number;
  rows: number;
  cols: number;
  totalPhotos: number;
}

const PAPER_SIZES = {
  A4: { width: 210, height: 297 }, // mm
  "4x6": { width: 102, height: 152 }, // mm
  letter: { width: 216, height: 279 }, // mm
};

export const calculatePrintLayout = (
  spec: PassportSpec,
  options: PrintLayoutOptions
): PrintDimensions => {
  const paperSize = PAPER_SIZES[options.paperSize];
  const dpi = spec.dpi;

  // Convert mm to pixels
  const paperWidthPx = Math.floor((paperSize.width / 25.4) * dpi);
  const paperHeightPx = Math.floor((paperSize.height / 25.4) * dpi);

  const photoWidthPx = spec.widthPx;
  const photoHeightPx = spec.heightPx;
  const spacingPx = Math.floor((options.spacing / 25.4) * dpi);

  // Calculate how many photos fit
  const cols = Math.floor(
    (paperWidthPx + spacingPx) / (photoWidthPx + spacingPx)
  );
  const rows = Math.floor(
    (paperHeightPx + spacingPx) / (photoHeightPx + spacingPx)
  );

  return {
    paperWidthMm: paperSize.width,
    paperHeightMm: paperSize.height,
    paperWidthPx,
    paperHeightPx,
    rows,
    cols,
    totalPhotos: rows * cols,
  };
};

export const generatePrintLayout = (
  imageUrl: string,
  spec: PassportSpec,
  options: PrintLayoutOptions
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const layout = calculatePrintLayout(spec, options);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = layout.paperWidthPx;
      canvas.height = layout.paperHeightPx;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }

      // Fill with white background
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const spacingPx = Math.floor((options.spacing / 25.4) * spec.dpi);
      const photoWidth = spec.widthPx;
      const photoHeight = spec.heightPx;

      // Calculate starting position to center the grid
      const totalGridWidth =
        layout.cols * photoWidth + (layout.cols - 1) * spacingPx;
      const totalGridHeight =
        layout.rows * photoHeight + (layout.rows - 1) * spacingPx;
      const startX = (layout.paperWidthPx - totalGridWidth) / 2;
      const startY = (layout.paperHeightPx - totalGridHeight) / 2;

      // Draw photos in grid
      for (let row = 0; row < layout.rows; row++) {
        for (let col = 0; col < layout.cols; col++) {
          const x = startX + col * (photoWidth + spacingPx);
          const y = startY + row * (photoHeight + spacingPx);

          ctx.drawImage(img, x, y, photoWidth, photoHeight);

          // Draw cut lines (dashed)
          ctx.strokeStyle = "#CCCCCC";
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 1;

          // Vertical cut lines
          if (col < layout.cols - 1) {
            const cutX = x + photoWidth + spacingPx / 2;
            ctx.beginPath();
            ctx.moveTo(cutX, y);
            ctx.lineTo(cutX, y + photoHeight);
            ctx.stroke();
          }

          // Horizontal cut lines
          if (row < layout.rows - 1) {
            const cutY = y + photoHeight + spacingPx / 2;
            ctx.beginPath();
            ctx.moveTo(x, cutY);
            ctx.lineTo(x + photoWidth, cutY);
            ctx.stroke();
          }
        }
      }

      // Add corner markers
      ctx.setLineDash([]);
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 2;
      const markerSize = 10;

      // Top-left
      ctx.beginPath();
      ctx.moveTo(startX - markerSize, startY);
      ctx.lineTo(startX, startY);
      ctx.lineTo(startX, startY - markerSize);
      ctx.stroke();

      // Top-right
      const topRightX = startX + totalGridWidth;
      ctx.beginPath();
      ctx.moveTo(topRightX + markerSize, startY);
      ctx.lineTo(topRightX, startY);
      ctx.lineTo(topRightX, startY - markerSize);
      ctx.stroke();

      // Bottom-left
      const bottomY = startY + totalGridHeight;
      ctx.beginPath();
      ctx.moveTo(startX - markerSize, bottomY);
      ctx.lineTo(startX, bottomY);
      ctx.lineTo(startX, bottomY + markerSize);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(topRightX + markerSize, bottomY);
      ctx.lineTo(topRightX, bottomY);
      ctx.lineTo(topRightX, bottomY + markerSize);
      ctx.stroke();

      const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
      resolve(dataUrl);
    };

    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = imageUrl;
  });
};

export const downloadPrintLayout = (
  dataUrl: string,
  countryCode: string
): void => {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `passport-photos-${countryCode}-print-layout.jpg`;
  link.click();
};
