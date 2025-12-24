"use client";

import { PassportSpec } from "@/types";

interface PassportPreviewProps {
  imageUrl: string;
  spec: PassportSpec;
}

export default function PassportPreview({
  imageUrl,
  spec,
}: PassportPreviewProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `passport-photo-${spec.countryCode}.jpg`;
    link.click();
  };

  return (
    <div className="glass-effect card-shadow rounded-2xl p-8 hover-lift">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-xl flex items-center justify-center mr-3">
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold gradient-text">Preview</h3>
      </div>

      <div className="flex flex-col items-center space-y-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-emerald-600 rounded-2xl opacity-75 group-hover:opacity-100 blur transition duration-300"></div>
          <div className="relative bg-white p-3 rounded-2xl">
            <img
              src={imageUrl}
              alt="Passport photo preview"
              className="max-w-full h-auto rounded-lg"
              style={{
                width: `${spec.widthPx / 2}px`,
                height: `${spec.heightPx / 2}px`,
              }}
            />
          </div>
        </div>

        <div className="text-center space-y-2 bg-white/60 p-4 rounded-xl w-full">
          <div className="flex items-center justify-center text-sm text-gray-700">
            <svg
              className="w-4 h-4 mr-2 text-cyan-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
              />
            </svg>
            <span className="font-semibold">
              {spec.width}mm × {spec.height}mm
            </span>
          </div>
          <div className="flex items-center justify-center text-xs text-gray-600">
            <span>
              {spec.widthPx} × {spec.heightPx}px @ {spec.dpi} DPI
            </span>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="w-full px-8 py-4 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-cyan-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center group"
        >
          <svg
            className="w-5 h-5 mr-2 group-hover:animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download Passport Photo
        </button>
      </div>
    </div>
  );
}
