"use client";

import { useState, useRef, useEffect } from "react";
import { PassportSpec } from "@/types";

interface CountrySelectorProps {
  countries: PassportSpec[];
  selectedCountry: PassportSpec | null;
  onCountryChange: (country: PassportSpec) => void;
}

export default function CountrySelector({
  countries,
  selectedCountry,
  onCountryChange,
}: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter countries based on search query
  const filteredCountries = countries.filter((country) =>
    country.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (country: PassportSpec) => {
    onCountryChange(country);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="w-full max-w-md" ref={dropdownRef}>
      <label
        htmlFor="country-select"
        className="block text-sm font-semibold text-gray-700 mb-3"
      >
        Select Destination Country
      </label>
      <div className="relative">
        {/* Selected Country Display / Toggle Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-4 bg-white border-2 border-cyan-200 rounded-2xl shadow-lg focus:ring-4 focus:ring-cyan-200 focus:border-cyan-500 transition-all text-gray-800 font-medium hover:border-cyan-300 cursor-pointer flex items-center justify-between"
        >
          <span className={selectedCountry ? "text-gray-800" : "text-gray-500"}>
            {selectedCountry ? selectedCountry.country : "🌍 Select a Country"}
          </span>
          <svg
            className={`w-6 h-6 text-cyan-600 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border-2 border-cyan-200 rounded-2xl shadow-2xl overflow-hidden">
            {/* Search Input */}
            <div className="p-3 border-b border-gray-200 bg-gradient-to-r from-cyan-50 to-emerald-50">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search countries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-cyan-200 rounded-xl focus:ring-2 focus:ring-cyan-300 focus:border-cyan-400 outline-none text-sm"
                  autoFocus
                />
                <svg
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Country List */}
            <div className="max-h-64 overflow-y-auto">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country) => (
                  <button
                    key={country.countryCode}
                    type="button"
                    onClick={() => handleSelect(country)}
                    className={`w-full px-6 py-3 text-left hover:bg-gradient-to-r hover:from-cyan-50 hover:to-emerald-50 transition-colors ${
                      selectedCountry?.countryCode === country.countryCode
                        ? "bg-gradient-to-r from-cyan-100 to-emerald-100 text-cyan-900 font-semibold"
                        : "text-gray-700"
                    }`}
                  >
                    {country.country}
                  </button>
                ))
              ) : (
                <div className="px-6 py-8 text-center text-gray-500">
                  <svg
                    className="w-12 h-12 mx-auto mb-2 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <p className="text-sm">No countries found</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
