'use client';

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageItem {
  src: string;
  title?: string;
  category?: string;
}

interface LightboxProps {
  images: ImageItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    // Prevent background scrolling when open
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onPrev, onNext, onClose]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 transition-opacity duration-300">
      {/* Top Bar / Metadata */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between text-white z-10 bg-gradient-to-b from-black/60 to-transparent">
        <div>
          {currentImage.title && (
            <h3 className="text-lg font-semibold tracking-wide text-amber-400">
              {currentImage.title}
            </h3>
          )}
          {currentImage.category && (
            <span className="text-xs uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono mt-1 inline-block">
              {currentImage.category}
            </span>
          )}
        </div>
        
        {/* Progress display */}
        <div className="text-sm font-semibold text-gray-400">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
          aria-label="Close lightbox"
        >
          <X size={28} />
        </button>
      </div>

      {/* Main Image View */}
      <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center p-4">
        {/* Prev Arrow */}
        <button
          onClick={onPrev}
          className="absolute left-4 z-10 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-all transform hover:scale-105 active:scale-95 focus:outline-none"
          aria-label="Previous image"
        >
          <ChevronLeft size={36} />
        </button>

        {/* Next Arrow */}
        <button
          onClick={onNext}
          className="absolute right-4 z-10 text-white/70 hover:text-white p-3 rounded-full hover:bg-white/10 transition-all transform hover:scale-105 active:scale-95 focus:outline-none"
          aria-label="Next image"
        >
          <ChevronRight size={36} />
        </button>

        {/* Image Container with fade-in animation */}
        <div className="relative max-w-full max-h-full flex items-center justify-center select-none animate-fadeInUp">
          <img
            src={currentImage.src}
            alt={currentImage.title || "Gallery image"}
            className="max-h-[75vh] max-w-[90vw] object-contain rounded shadow-2xl transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
}
