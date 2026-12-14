'use client';

import { useState, useMemo } from 'react';
import { BookOpen } from 'lucide-react';
import '@/app/animations.css';

import { syllabusData, totalPdfs } from './data';
import SyllabusHero from './SyllabusHero';
import SearchBar from './SearchBar';
import SyllabusCard from './SyllabusCard';

export default function SundaySchoolPage() {
  const [search, setSearch] = useState('');

  const filteredItems = useMemo(() => {
    if (!search.trim()) return syllabusData;

    const query = search.toLowerCase().trim();
    return syllabusData.filter(
      (item) =>
        item.className.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.ageGroup.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <SyllabusHero totalClasses={syllabusData.length} totalPdfs={totalPdfs} />

      {/* Search Section */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <SearchBar
            value={search}
            onChange={setSearch}
            resultCount={filteredItems.length}
            totalCount={syllabusData.length}
          />
        </div>
      </section>

      {/* Syllabus Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          {/* Section header */}
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-[#163A7D] mb-3">
              Explore All Classes
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Each syllabus is carefully crafted to nurture faith at every stage of growth.
            </p>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item, index) => (
                <SyllabusCard key={item.id} item={item} index={index} />
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-20 animate-fadeInUp">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <BookOpen size={36} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">No classes found</h3>
              <p className="text-gray-400 mb-6 text-center max-w-md">
                We couldn't find any syllabus matching "<span className="font-medium text-gray-600">{search}</span>".
                Try a different search term.
              </p>
              <button
                onClick={() => setSearch('')}
                className="px-6 py-2.5 rounded-xl bg-[#163A7D] text-white font-semibold hover:bg-[#1e4d9e] transition-colors"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
