'use client';

import { useState } from "react";
import Link from "next/link";
import { ZoomIn } from "lucide-react";
import Lightbox from "@/app/components/Lightbox";
import "@/app/animations.css";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=800",
    title: "Sunday Morning Worship",
    category: "Worship",
  },
  {
    src: "https://images.unsplash.com/photo-1518621736915-f371c4198c2d?auto=format&fit=crop&q=80&w=800",
    title: "Baptism Ceremony",
    category: "Baptism",
  },
  {
    src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
    title: "Outdoor Picnic Gathering",
    category: "Fellowship",
  },
  {
    src: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800",
    title: "Sunday Congregation",
    category: "Worship",
  },
  {
    src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800",
    title: "Weekly Bible Study Group",
    category: "Ministry",
  },
  {
    src: "https://images.unsplash.com/photo-1511649475100-24b94f13437e?auto=format&fit=crop&q=80&w=800",
    title: "Youth Praise & Worship",
    category: "Youth",
  },
  {
    src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    title: "Baptismal Service Prayer",
    category: "Baptism",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800",
    title: "Community Dinner",
    category: "Fellowship",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
    title: "Youth Group Discussion",
    category: "Youth",
  },
  {
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800",
    title: "Youth Choir Practice",
    category: "Youth",
  },
  {
    src: "https://images.unsplash.com/photo-1455734729978-db1ab4f48799?auto=format&fit=crop&q=80&w=800",
    title: "Women's Fellowship Meeting",
    category: "Ministry",
  },
  {
    src: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&q=80&w=800",
    title: "Devotional & Bible Reading",
    category: "Ministry",
  },
];

const categories = ["All", "Worship", "Baptism", "Fellowship", "Youth", "Ministry"];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter images based on selected category
  const filteredImages = selectedCategory === "All"
    ? galleryImages
    : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* Hero Section (unified style matching events/sermons) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/footer.png')",
          }}
        />
        <div className="relative py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-4 animate-fadeInUp">
              <Link href="/" className="text-white/70 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-white">Gallery</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp stagger-1">
              Our Gallery
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fadeInUp stagger-2 max-w-2xl">
              Capturing moments of worship, fellowship, and community ministry.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setIsOpen(false); // Close lightbox if changing filter
                }}
                className={`px-5 py-2.5 rounded-full font-semibold transition-all duration-300 animate-fadeInUp ${
                  index === 0 ? 'stagger-1' : index === 1 ? 'stagger-2' : index === 2 ? 'stagger-3' : 'stagger-4'
                } ${
                  selectedCategory === category
                    ? "bg-[#163A7D] text-white shadow-lg transform scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => (
                <div
                  key={index}
                  onClick={() => openLightbox(index)}
                  className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-gray-100">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      loading="lazy"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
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
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
              <p className="text-xl text-gray-500">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Lightbox
        images={filteredImages}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
}
