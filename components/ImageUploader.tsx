"use client";

import { useState } from "react";
import { PassportSpec } from "@/types";
import {
  resizeImageToPassportSize,
  ProcessingOptions,
} from "@/utils/imageProcessor";
import { FaceDetectionResult } from "@/utils/faceDetection";

interface ImageUploaderProps {
  spec: PassportSpec;
  onImageProcessed: (
    imageUrl: string,
    faceDetection?: FaceDetectionResult
  ) => void;
}

export default function ImageUploader({
  spec,
  onImageProcessed,
}: ImageUploaderProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useFaceDetection, setUseFaceDetection] = useState(true);
  const [removeBackground, setRemoveBackground] = useState(false);
  const [warnings, setWarnings] = useState<string[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file");
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setWarnings([]);

    try {
      const options: ProcessingOptions = {
        useFaceDetection,
        removeBackground,
        backgroundColor: spec.backgroundColor,
      };

      const result = await resizeImageToPassportSize(
        file,
        spec.widthPx,
        spec.heightPx,
        options
      );

      const imageUrl = URL.createObjectURL(result.blob);

      // Set warnings from face detection
      if (result.faceDetection && result.faceDetection.warnings.length > 0) {
        setWarnings(result.faceDetection.warnings);
      }

      onImageProcessed(imageUrl, result.faceDetection);
    } catch (err) {
      setError("Failed to process image. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Processing Options */}
      <div className="glass-effect card-shadow rounded-2xl p-6">
        <h4 className="text-sm font-bold text-gray-800 mb-4">
          Processing Options
        </h4>

        <div className="space-y-3">
          {/* Face Detection Toggle */}
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={useFaceDetection}
              onChange={(e) => setUseFaceDetection(e.target.checked)}
              className="w-5 h-5 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
            />
            <div className="flex-1">
              <span className="text-sm font-semibold text-gray-700 group-hover:text-cyan-600 transition-colors">
                AI Face Detection
              </span>
              <p className="text-xs text-gray-500">
                Automatically detect and center your face
              </p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-100 to-emerald-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-cyan-600"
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
          </label>

          {/* Background Removal Toggle */}
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={removeBackground}
              onChange={(e) => setRemoveBackground(e.target.checked)}
              className="w-5 h-5 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
            />
            <div className="flex-1">
              <span className="text-sm font-semibold text-gray-700 group-hover:text-cyan-600 transition-colors">
                Remove Background
              </span>
              <p className="text-xs text-gray-500">
                Replace with {spec.backgroundColor} background
              </p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-4 h-4 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
          </label>
        </div>
      </div>

      {/* Upload Area */}
      <label
        htmlFor="image-upload"
        className="glass-effect card-shadow rounded-2xl p-8 border-2 border-dashed border-cyan-200 hover:border-cyan-400 transition-all duration-300 cursor-pointer block text-center"
      >
        <div className="flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-xl">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          </div>

          {isProcessing ? (
            <div className="space-y-3">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-cyan-200 border-t-cyan-600 mx-auto"></div>
              <span className="block text-lg font-semibold gradient-text">
                Processing your image...
              </span>
            </div>
          ) : (
            <>
              <span className="block text-lg font-semibold text-gray-800 mb-2">
                Click to upload your photo
              </span>
              <span className="block text-sm text-gray-600 mb-4">
                or drag and drop here
              </span>
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-100 to-emerald-100 text-cyan-700 text-xs font-medium rounded-full">
                JPG, PNG • Up to 10MB
              </span>
            </>
          )}
        </div>
      </label>

      <input
        id="image-upload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isProcessing}
        className="hidden"
      />

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
          <p className="text-sm text-red-600 flex items-center">
            <svg
              className="w-5 h-5 mr-2 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {error}
          </p>
        </div>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <div className="flex items-start">
            <svg
              className="w-5 h-5 text-amber-600 mr-2 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-800 mb-2">
                Suggestions for better results:
              </p>
              <ul className="space-y-1">
                {warnings.map((warning, index) => (
                  <li key={index} className="text-sm text-amber-700">
                    • {warning}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
