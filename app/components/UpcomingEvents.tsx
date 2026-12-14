'use client';

import { Clock, MapPin } from 'lucide-react';
import '@/app/animations.css';

const events = [
  {
    id: 1,
    title: 'Church Prayer Meeting',
    date: '02',
    month: 'JUN',
    day: 'SUN',
    time: '6:30 PM - 7:30 PM',
    location: 'Church Main Hall',
  },
  {
    id: 2,
    title: 'Youth Fellowship',
    date: '09',
    month: 'JUN',
    day: 'SUN',
    time: '5:00 PM - 7:00 PM',
    location: 'Youth Hall',
  },
  {
    id: 3,
    title: "Women's Gathering",
    date: '16',
    month: 'JUN',
    day: 'SUN',
    time: '4:00 PM - 6:00 PM',
    location: 'Fellowship Hall',
  },
  {
    id: 4,
    title: 'Tuesday Evening Worship',
    date: '11',
    month: 'JUN',
    day: 'TUE',
    time: '7:00 PM - 8:30 PM',
    location: 'Church Main Hall',
  },
  {
    id: 5,
    title: 'Saturday Evening Worship',
    date: '15',
    month: 'JUN',
    day: 'SAT',
    time: '7:00 PM - 8:30 PM',
    location: 'Church Main Hall',
  },
  {
    id: 6,
    title: 'Bible Study Class',
    date: '18',
    month: 'JUN',
    day: 'WED',
    time: '5:30 PM - 7:00 PM',
    location: 'Fellowship Hall',
  },
];

export default function UpcomingEvents() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="animate-bounceInUp">
            <p className="text-amber-500 font-bold uppercase tracking-wider mb-2 animate-slideInLeft event-stagger-1">
              Stay Connected
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 animate-slideInLeft event-stagger-2">
              Upcoming Events
            </h2>
          </div>

          <button className="hidden md:flex items-center gap-2 border-2 border-blue-900 text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 animate-flipIn event-stagger-3">
            View All →
          </button>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => {
            const animationSequence = [
              'animate-bounceInDown',
              'animate-rotateIn',
              'animate-popIn',
              'animate-bounceInUp',
              'animate-flipIn',
              'animate-slideRotateIn'
            ];
            const selectedAnimation = animationSequence[index % animationSequence.length];
            
            return (
              <div
                key={event.id}
                className={`bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 ${selectedAnimation} event-stagger-${(index % 6) + 1}`}
              >
                {/* Date Card */}
                <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white px-6 py-6 flex items-center justify-between group hover:animate-pulseGrow">
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold leading-none mb-2">
                      {event.date}
                    </div>
                    <div className="text-sm font-semibold tracking-wider">
                      {event.month}
                    </div>
                    <div className="text-xs text-amber-300 font-bold mt-2">
                      {event.day}
                    </div>
                  </div>

                  <div className="h-16 w-0.5 bg-white/30 group-hover:bg-amber-300 transition-colors duration-300"></div>

                  <div className="flex-1 pl-6">
                    <h3 className="text-lg font-bold leading-tight mb-3">
                      {event.title}
                    </h3>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-amber-300 flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-amber-300 flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Action Button */}
                <div className="px-6 py-4 border-t border-gray-200 hover:bg-blue-50 transition-colors">
                  <button className="w-full text-blue-900 font-semibold py-2 rounded-lg transition-all transform hover:scale-105 text-sm group">
                    <span className="inline-block group-hover:translate-x-1 transition-transform">Learn More →</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile View All Button */}
        <div className="md:hidden flex justify-center mt-8">
          <button className="flex items-center gap-2 border-2 border-blue-900 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 animate-swing">
            View All Events →
          </button>
        </div>
      </div>
    </section>
  );
}
