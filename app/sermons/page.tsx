'use client';

import { Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import "@/app/animations.css";

const allSermons = [
  {
    title: "God's Plan for Your Life",
    pastor: "Pastor Samuel",
    date: "May 12, 2024",
    duration: "32:45",
    image: "/sermons/sermon1.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_1",
  },
  {
    title: "The Power of Prayer",
    pastor: "Pastor Samuel",
    date: "May 5, 2024",
    duration: "28:10",
    image: "/sermons/sermon2.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_2",
  },
  {
    title: "Walking in Faith",
    pastor: "Pastor Samuel",
    date: "Apr 28, 2024",
    duration: "30:15",
    image: "/sermons/sermon3.jpg",
    youtubeLink: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID_3",
  },
];

export default function SermonsPage() {
  const [viewAll, setViewAll] = useState(true);

  const handlePlayClick = (youtubeLink: string) => {
    window.open(youtubeLink, "_blank");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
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
              <span className="text-white">Sermons</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp stagger-1">Our Sermons</h1>
            <p className="text-lg md:text-xl opacity-90 animate-fadeInUp stagger-2">
              Listen to our latest messages and grow in your faith
            </p>
          </div>
        </div>
      </section>

      {/* View All Button */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <button
            onClick={() => setViewAll(true)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all animate-fadeInUp stagger-3 ${
              viewAll
                ? "bg-[#163A7D] text-white shadow-lg hover:shadow-xl transform hover:scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            View All Sermons
          </button>
        </div>
      </section>

      {/* Sermons Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allSermons.map((sermon, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 animate-fadeInUp ${
                  index === 0 ? 'stagger-1' : index === 1 ? 'stagger-2' : 'stagger-3'
                }`}
              >
                {/* Sermon Image */}
                <div className="relative w-full h-48 bg-gray-200 overflow-hidden group">
                  <img
                    src={sermon.image}
                    alt={sermon.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Play Button Overlay */}
                  <div 
                    onClick={() => handlePlayClick(sermon.youtubeLink)}
                    className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <div className="bg-white/90 rounded-full p-3 hover:bg-white transition-all group-hover:animate-bounce-slow">
                      <Play
                        size={24}
                        className="fill-[#163A7D] text-[#163A7D]"
                      />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded animate-pulse-slow">
                    {sermon.duration}
                  </span>
                </div>

                {/* Sermon Details */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#163A7D] mb-2 hover:text-[#1e4d9e] transition-colors">
                    {sermon.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-1">
                    {sermon.pastor}
                  </p>
                  
                  <p className="text-gray-500 text-sm">
                    {sermon.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
