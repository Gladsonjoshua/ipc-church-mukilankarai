'use client';

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ZoomIn } from "lucide-react";
import Lightbox from "./Lightbox";

const homepageImages = [
  {
    src: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=800",
    title: "Worship Gathering",
    category: "Worship",
  },
  {
    src: "https://images.unsplash.com/photo-1518621736915-f371c4198c2d?auto=format&fit=crop&q=80&w=800",
    title: "Water Baptism",
    category: "Baptism",
  },
  {
    src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
    title: "Outdoor Fellowship",
    category: "Fellowship",
  },
  {
    src: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800",
    title: "Sunday Congregation",
    category: "Service",
  },
  {
    src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800",
    title: "Weekly Bible Study",
    category: "Ministry",
  },
  {
    src: "https://images.unsplash.com/photo-1511649475100-24b94f13437e?auto=format&fit=crop&q=80&w=800",
    title: "Youth Praise & Worship",
    category: "Youth",
  },
];

export default function GallerySection() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? homepageImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === homepageImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-blue-900 tracking-tight">
              Gallery
            </h2>
            <div className="h-1.5 w-16 bg-amber-400 mt-2 rounded-full" />
          </div>

          <Link
            href="/gallery"
            className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-sm hover:shadow"
          >
            <span>View All</span>
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {homepageImages.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image Aspect ratio container */}
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div>
                      <span className="text-xs uppercase bg-amber-500 text-blue-950 px-2.5 py-1 rounded font-bold tracking-wider">
                        {image.category}
                      </span>
                      <h3 className="text-lg font-bold mt-2">
                        {image.title}
                      </h3>
                    </div>
                    <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm">
                      <ZoomIn size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        images={homepageImages}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
