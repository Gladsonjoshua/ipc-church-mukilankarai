import { Play } from "lucide-react";
import Link from "next/link";

const sermons = [
  {
    title: "God's Plan for Your Life",
    pastor: "Pastor Samuel",
    date: "May 12, 2024",
    duration: "32:45",
    image: "/sermons/sermon1.jpg",
  },
  {
    title: "The Power of Prayer",
    pastor: "Pastor Samuel",
    date: "May 5, 2024",
    duration: "28:10",
    image: "/sermons/sermon2.jpg",
  },
  {
    title: "Walking in Faith",
    pastor: "Pastor Samuel",
    date: "Apr 28, 2024",
    duration: "30:15",
    image: "/sermons/sermon3.jpg",
  },
];

export default function LatestSermons() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 w-full max-w-md">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-[#163A7D]">
          Latest Sermons
        </h2>

        <Link href="/sermons">
          <button className="border border-[#163A7D] text-[#163A7D] px-3 py-1 rounded-md text-sm font-medium hover:bg-[#163A7D] hover:text-white transition">
            View All →
          </button>
        </Link>
      </div>

      {/* Sermons */}
      <div className="space-y-4">
        {sermons.map((sermon, index) => (
          <div
            key={index}
            className="flex gap-3 items-start"
          >
            {/* Thumbnail */}
            <div className="relative min-w-[110px] h-[70px] rounded-md overflow-hidden">
              <img
                src={sermon.image}
                alt={sermon.title}
                className="w-full h-full object-cover"
              />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 rounded-full p-2 shadow">
                  <Play
                    size={18}
                    className="fill-[#163A7D] text-[#163A7D]"
                  />
                </div>
              </div>

              {/* Duration */}
              <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded">
                {sermon.duration}
              </span>
            </div>

            {/* Content */}
            <div>
              <h3 className="font-semibold text-[#163A7D] text-lg leading-5">
                {sermon.title}
              </h3>

              <p className="text-gray-600 text-sm mt-1">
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
  );
}
