import UpcomingEvents from "@/app/components/UpcomingEvents";
import "@/app/animations.css";

export default function EventsPage() {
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
            <div className="flex items-center gap-4 mb-4 animate-bounceInUp">
              <a href="/" className="text-white/70 hover:text-white transition-colors">
                Home
              </a>
              <span className="text-white/50">/</span>
              <span className="text-white">Events</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-flipIn event-stagger-1">Our Events</h1>
            <p className="text-lg md:text-xl opacity-90 animate-bounceInDown event-stagger-2">
              Join us for our upcoming church activities and events
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <UpcomingEvents />

      {/* Additional Info Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Regular Worship */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 hover:shadow-lg transition-shadow animate-rotateIn event-stagger-1">
              <div className="text-5xl text-blue-900 mb-4 animate-swing">🙏</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Sunday Worship Service</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2 hover:translate-x-2 transition-transform">
                  <span className="text-amber-500 font-bold mt-1">•</span>
                  <span><strong>Morning:</strong> 9:00 AM</span>
                </li>
                <li className="flex items-start gap-2 hover:translate-x-2 transition-transform">
                  <span className="text-amber-500 font-bold mt-1">•</span>
                  <span><strong>Evening:</strong> 6:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Weekly Activities */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-8 hover:shadow-lg transition-shadow animate-popIn event-stagger-2">
              <div className="text-5xl text-amber-600 mb-4 animate-pulseGrow">📅</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Weekly Activities</h3>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li className="flex items-start gap-2 hover:translate-x-2 transition-transform">
                  <span className="text-amber-500 font-bold">•</span>
                  <span><strong>Tuesday:</strong> Evening Worship</span>
                </li>
                <li className="flex items-start gap-2 hover:translate-x-2 transition-transform">
                  <span className="text-amber-500 font-bold">•</span>
                  <span><strong>Saturday:</strong> Evening Worship</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 hover:shadow-lg transition-shadow animate-bounceInDown event-stagger-3">
              <div className="text-5xl text-green-600 mb-4 animate-wobble">📞</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Questions?</h3>
              <p className="text-gray-700 mb-4">Contact us for more information about our events and activities.</p>
              <p className="text-sm font-semibold text-blue-900 hover:text-green-600 transition-colors">+91 12345 67890</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
