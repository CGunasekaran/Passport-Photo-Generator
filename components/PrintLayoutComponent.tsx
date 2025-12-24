"use client";

import { useState } from "react";
import { PassportSpec } from "@/types";
import {
  generatePrintLayout,
  downloadPrintLayout,
  calculatePrintLayout,
  PrintLayoutOptions,
} from "@/utils/printLayout";

interface PrintLayoutComponentProps {
  imageUrl: string;
  spec: PassportSpec;
}

export default function PrintLayoutComponent({
  imageUrl,
  spec,
}: PrintLayoutComponentProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [printLayoutUrl, setPrintLayoutUrl] = useState<string | null>(null);
  const [options, setOptions] = useState<PrintLayoutOptions>({
    paperSize: "A4",
    photosPerSheet: 0,
    spacing: 3,
  });

  const layout = calculatePrintLayout(spec, options);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const layoutUrl = await generatePrintLayout(imageUrl, spec, options);
      setPrintLayoutUrl(layoutUrl);
    } catch (error) {
      console.error("Error generating print layout:", error);
      alert("Failed to generate print layout. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (printLayoutUrl) {
      downloadPrintLayout(printLayoutUrl, spec.countryCode);
    }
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold gradient-text">Print Layout</h3>
      </div>

      <p className="text-sm text-gray-600 mb-6">
        Generate a printable sheet with multiple copies of your passport photo
      </p>

      {/* Options */}
      <div className="space-y-4 mb-6">
        {/* Paper Size */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Paper Size
          </label>
          <select
            value={options.paperSize}
            onChange={(e) =>
              setOptions({
                ...options,
                paperSize: e.target.value as "A4" | "4x6" | "letter",
              })
            }
            className="w-full px-4 py-3 bg-white border-2 border-cyan-200 rounded-xl focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 transition-all"
          >
            <option value="A4">A4 (210 × 297 mm)</option>
            <option value="4x6">4×6 inch (102 × 152 mm)</option>
            <option value="letter">Letter (8.5 × 11 inch)</option>
          </select>
        </div>

        {/* Spacing */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Spacing: {options.spacing}mm
          </label>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={options.spacing}
            onChange={(e) =>
              setOptions({ ...options, spacing: parseFloat(e.target.value) })
            }
            className="w-full"
          />
        </div>

        {/* Layout Info */}
        <div className="bg-gradient-to-br from-cyan-50 to-teal-50 p-4 rounded-xl border border-cyan-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-gray-700">Layout</span>
            <span className="text-lg font-bold text-gray-800">
              {layout.cols} × {layout.rows}
            </span>
          </div>
          <p className="text-sm text-gray-600">
            Total photos:{" "}
            <span className="font-semibold">{layout.totalPhotos}</span>
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full px-6 py-4 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-bold rounded-2xl hover:from-cyan-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
              Generating...
            </>
          ) : (
            <>
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                />
              </svg>
              Generate Print Layout
            </>
          )}
        </button>

        {printLayoutUrl && (
          <button
            onClick={handleDownload}
            className="w-full px-6 py-4 bg-white border-2 border-cyan-600 text-cyan-600 font-bold rounded-2xl hover:bg-cyan-50 transition-all shadow-md hover:shadow-lg flex items-center justify-center"
          >
            <svg
              className="w-5 h-5 mr-2"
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
            Download Print Layout
          </button>
        )}
      </div>

      {/* Preview */}
      {printLayoutUrl && (
        <div className="mt-6 border-2 border-cyan-200 rounded-xl overflow-hidden">
          <img
            src={printLayoutUrl}
            alt="Print layout preview"
            className="w-full h-auto"
          />
        </div>
      )}
    </div>
  );
}
