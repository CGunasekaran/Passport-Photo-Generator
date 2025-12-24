"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/20 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-emerald-600 rounded-xl flex items-center justify-center">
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
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold gradient-text">
                  Passport Photo Generator
                </h3>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Create perfect passport photos for any country with exact
              specifications in seconds.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#features"
                  className="text-sm text-gray-600 hover:text-cyan-600 transition-colors flex items-center"
                >
                  <span className="mr-2">→</span> Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm text-gray-600 hover:text-cyan-600 transition-colors flex items-center"
                >
                  <span className="mr-2">→</span> How It Works
                </a>
              </li>
              <li>
                <a
                  href="#specifications"
                  className="text-sm text-gray-600 hover:text-cyan-600 transition-colors flex items-center"
                >
                  <span className="mr-2">→</span> Specifications
                </a>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h4 className="font-bold text-gray-800 mb-4">Connect</h4>
            <Link
              href="https://gunasekaran-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-cyan-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 mb-4"
            >
              <span>Visit My Portfolio</span>
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </Link>
            <p className="text-sm text-gray-600">
              Check out more of my projects and work
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-600">
              © {currentYear} Passport Photo Generator. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <Link
                href="https://gunasekaran-portfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 hover:text-cyan-600 transition-colors flex items-center"
              >
                Created by{" "}
                <span className="font-semibold ml-1 gradient-text">
                  Gunasekaran
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
