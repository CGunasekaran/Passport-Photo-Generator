"use client";

import { useState } from "react";
import CountrySelector from "@/components/CountrySelector";
import SpecificationDisplay from "@/components/SpecificationDisplay";
import ImageUploader from "@/components/ImageUploader";
import PassportPreview from "@/components/PassportPreview";
import PrintLayoutComponent from "@/components/PrintLayoutComponent";
import { passportSpecs } from "@/data/passportSpecs";
import { PassportSpec } from "@/types";
import { FaceDetectionResult } from "@/utils/faceDetection";

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState<PassportSpec | null>(
    null
  );
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(
    null
  );
  const [faceDetection, setFaceDetection] = useState<
    FaceDetectionResult | undefined
  >(undefined);

  const handleCountryChange = (country: PassportSpec) => {
    setSelectedCountry(country);
    setProcessedImageUrl(null); // Reset image when country changes
    setFaceDetection(undefined); // Reset face detection
  };

  const handleImageProcessed = (
    imageUrl: string,
    faceDetectionResult?: FaceDetectionResult
  ) => {
    setProcessedImageUrl(imageUrl);
    setFaceDetection(faceDetectionResult);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="flex items-center justify-center w-20 h-20 mx-auto bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-2xl shadow-lg mb-4">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl font-bold gradient-text mb-4">
            Passport Photo Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create passport-sized photos for any country with exact
            specifications
          </p>
        </div>

        {/* Features Section */}
        <section id="features" className="mb-16 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold gradient-text mb-4">Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to create perfect passport photos
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                    />
                  </svg>
                ),
                title: "50+ Countries Supported",
                description:
                  "Comprehensive passport photo specifications for countries across all continents including US, UK, Canada, India, and more.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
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
                ),
                title: "AI Face Detection",
                description:
                  "Advanced ML-powered face detection ensures your face is properly centered and meets official requirements.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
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
                ),
                title: "Background Removal",
                description:
                  "Automatically remove and replace backgrounds with country-specific colors using AI technology.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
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
                ),
                title: "Print Layout Generator",
                description:
                  "Create printable sheets with multiple copies in A4, Letter, or 4x6 formats with crop guides.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                ),
                title: "Exact Specifications",
                description:
                  "Precise dimensions, DPI settings, and photo requirements matching official government standards.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                ),
                title: "Instant Processing",
                description:
                  "Fast image processing with real-time preview and immediate download capability.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass-effect card-shadow rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="mb-16 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create your perfect passport photo in just 5 simple steps
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  icon: "🌍",
                  title: "Select Your Country",
                  description:
                    "Choose your destination country from our searchable list of 50+ countries. Each country has specific requirements that are automatically loaded.",
                },
                {
                  icon: "📋",
                  title: "Review Requirements",
                  description:
                    "Check the official passport photo specifications including dimensions, background color, and special guidelines for your selected country.",
                },
                {
                  icon: "📤",
                  title: "Upload Your Photo",
                  description:
                    "Select a clear photo from your device. Enable AI features like face detection and background removal for best results.",
                },
                {
                  icon: "✨",
                  title: "Automatic Processing",
                  description:
                    "Our AI automatically detects your face, centers it properly, removes the background if needed, and resizes to exact specifications.",
                },
                {
                  icon: "💾",
                  title: "Download & Print",
                  description:
                    "Download your passport-sized photo or generate a printable sheet with multiple copies for professional printing.",
                },
              ].map((step, index) => (
                <div
                  key={index}
                  className="glass-effect card-shadow rounded-2xl p-6 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                        {step.icon}
                      </div>
                    </div>
                    <div className="ml-6 flex-1">
                      <div className="flex items-center mb-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-gradient-to-br from-cyan-600 to-emerald-600 text-white text-sm font-bold rounded-full mr-3">
                          {index + 1}
                        </span>
                        <h3 className="text-2xl font-bold text-gray-800">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-base leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specifications Section */}
        <section id="specifications" className="mb-16 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Photo Specifications
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding the technical requirements for passport photos
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dimension Requirements */}
              <div className="glass-effect card-shadow rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-white"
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
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Dimensions
                  </h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>
                      Varies by country (e.g., US: 2×2 inches, UK: 35×45mm)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>High resolution for professional printing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>
                      Precise pixel dimensions calculated automatically
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>DPI settings match official requirements</span>
                  </li>
                </ul>
              </div>

              {/* Background Requirements */}
              <div className="glass-effect card-shadow rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-white"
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
                  <h3 className="text-xl font-bold text-gray-800">
                    Background
                  </h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>
                      Country-specific colors (white, off-white, light grey,
                      blue)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>AI-powered automatic background removal</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Clean, uniform background guaranteed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Meets all official government standards</span>
                  </li>
                </ul>
              </div>

              {/* Face Position */}
              <div className="glass-effect card-shadow rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-white"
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
                  <h3 className="text-xl font-bold text-gray-800">
                    Face Position
                  </h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-teal-600 mr-2">•</span>
                    <span>Face centered and properly sized</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 mr-2">•</span>
                    <span>ML detection ensures correct positioning</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 mr-2">•</span>
                    <span>Real-time warnings for adjustments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-teal-600 mr-2">•</span>
                    <span>Head-to-chin ratio automatically validated</span>
                  </li>
                </ul>
              </div>

              {/* Quality Standards */}
              <div className="glass-effect card-shadow rounded-2xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                    <svg
                      className="w-6 h-6 text-white"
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
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Quality Standards
                  </h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>High-resolution output for printing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>JPEG format with optimal compression</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>Consistent lighting and contrast</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-cyan-600 mr-2">•</span>
                    <span>Professional-grade results guaranteed</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Additional Info Card */}
            <div className="mt-6 glass-effect card-shadow rounded-2xl p-6 bg-gradient-to-r from-cyan-50 to-emerald-50">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-cyan-600 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-800 mb-2">
                    Important Note
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Each country has unique passport photo requirements. Our app
                    automatically applies the correct specifications when you
                    select your destination country. All dimensions, background
                    colors, and formatting rules are pre-configured to match
                    official government standards, ensuring your photos are
                    accepted without issues.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Country Selector */}
        <div className="flex justify-center mb-8">
          <CountrySelector
            countries={passportSpecs}
            selectedCountry={selectedCountry}
            onCountryChange={handleCountryChange}
          />
        </div>

        {/* Main Content */}
        {selectedCountry && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Left Column: Specifications */}
            <div>
              <SpecificationDisplay spec={selectedCountry} />
            </div>

            {/* Right Column: Upload and Preview */}
            <div className="space-y-6">
              <ImageUploader
                spec={selectedCountry}
                onImageProcessed={handleImageProcessed}
              />

              {processedImageUrl && (
                <>
                  <PassportPreview
                    imageUrl={processedImageUrl}
                    spec={selectedCountry}
                  />

                  {faceDetection && faceDetection.detected && (
                    <div className="glass-effect card-shadow rounded-2xl p-6">
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <h4 className="text-sm font-bold text-gray-800">
                          Face Detection Results
                        </h4>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-700">
                          <span className="font-semibold">Faces detected:</span>{" "}
                          {faceDetection.faceCount}
                        </p>
                        {faceDetection.confidence && (
                          <p className="text-gray-700">
                            <span className="font-semibold">Confidence:</span>{" "}
                            {(faceDetection.confidence * 100).toFixed(1)}%
                          </p>
                        )}
                        {faceDetection.warnings.length === 0 && (
                          <div className="flex items-center text-emerald-600 mt-2">
                            <svg
                              className="w-4 h-4 mr-2"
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
                            Photo meets all requirements
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <PrintLayoutComponent
                    imageUrl={processedImageUrl}
                    spec={selectedCountry}
                  />
                </>
              )}
            </div>
          </div>
        )}

        {/* Instructions */}
        {!selectedCountry && (
          <div className="max-w-3xl mx-auto">
            <div className="glass-effect card-shadow rounded-2xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold gradient-text">How to Use</h2>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: "🌍",
                    text: "Select your destination country from the dropdown above",
                  },
                  {
                    icon: "📋",
                    text: "Review the passport photo requirements for that country",
                  },
                  { icon: "📤", text: "Upload your photo" },
                  {
                    icon: "✨",
                    text: "The image will be automatically resized to exact specifications",
                  },
                  { icon: "💾", text: "Download your passport-sized photo" },
                ].map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all"
                  >
                    <span className="text-2xl mr-4">{step.icon}</span>
                    <div className="flex-1">
                      <span className="inline-flex items-center justify-center w-7 h-7 bg-gradient-to-br from-cyan-600 to-emerald-600 text-white text-sm font-bold rounded-full mr-3">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 text-lg">{step.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
