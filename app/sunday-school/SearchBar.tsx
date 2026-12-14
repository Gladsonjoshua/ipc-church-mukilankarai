'use client';

import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export default function SearchBar({ value, onChange, resultCount, totalCount }: SearchBarProps) {
  return (
    <div className="relative max-w-xl mx-auto">
      {/* Search Input */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <Search
            size={20}
            className="text-[#163A7D]/40 group-focus-within:text-[#163A7D] transition-colors duration-300"
          />
        </div>
        <input
          type="text"
          placeholder="Search by class name, title, or age group…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-13 pr-12 py-4 rounded-2xl border-2 border-gray-200 bg-white text-gray-800 placeholder-gray-400 text-base
                     focus:outline-none focus:border-[#163A7D] focus:ring-4 focus:ring-[#163A7D]/10
                     shadow-sm hover:shadow-md transition-all duration-300"
        />
        {/* Clear button */}
        {value && (
          <button
            onClick={() => onChange('')}
            className="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-400 hover:text-red-500 transition-colors"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Result count */}
      {value && (
        <p className="text-sm text-gray-500 mt-3 text-center animate-fadeInUp">
          Showing <span className="font-semibold text-[#163A7D]">{resultCount}</span> of{' '}
          <span className="font-semibold">{totalCount}</span> classes
        </p>
      )}
    </div>
  );
}
