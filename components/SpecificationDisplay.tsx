"use client";

import { PassportSpec } from "@/types";

interface SpecificationDisplayProps {
  spec: PassportSpec;
}

export default function SpecificationDisplay({
  spec,
}: SpecificationDisplayProps) {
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
        <h2 className="text-2xl font-bold gradient-text">{spec.country}</h2>
      </div>

      <p className="text-gray-600 mb-6 text-sm">Passport Photo Requirements</p>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-cyan-50 to-teal-50 p-4 rounded-xl border border-cyan-100">
            <div className="flex items-center mb-2">
              <svg
                className="w-4 h-4 text-cyan-600 mr-2"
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
              <p className="text-xs font-semibold text-gray-600">Dimensions</p>
            </div>
            <p className="text-xl font-bold text-gray-800">
              {spec.width} × {spec.height}
              <span className="text-sm">mm</span>
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-100">
            <div className="flex items-center mb-2">
              <svg
                className="w-4 h-4 text-emerald-600 mr-2"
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
              <p className="text-xs font-semibold text-gray-600">Resolution</p>
            </div>
            <p className="text-xl font-bold text-gray-800">
              {spec.widthPx} × {spec.heightPx}
              <span className="text-sm">px</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">{spec.dpi} DPI</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-xl border border-teal-100">
          <div className="flex items-center mb-2">
            <svg
              className="w-4 h-4 text-teal-600 mr-2"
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
            <p className="text-xs font-semibold text-gray-600">Background</p>
          </div>
          <p className="text-lg font-bold text-gray-800 capitalize">
            {spec.backgroundColor}
          </p>
        </div>

        {spec.additionalRequirements &&
          spec.additionalRequirements.length > 0 && (
            <div className="mt-6 p-4 bg-white/60 rounded-xl">
              <div className="flex items-center mb-3">
                <svg
                  className="w-5 h-5 text-cyan-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-sm font-bold text-gray-800">
                  Additional Requirements
                </p>
              </div>
              <ul className="space-y-2">
                {spec.additionalRequirements.map((req, index) => (
                  <li
                    key={index}
                    className="flex items-start text-sm text-gray-700"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-cyan-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
      </div>
    </div>
  );
}
