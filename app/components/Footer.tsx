import {
  MapPin,
  Phone,
  Mail,
  Sun,
  Moon,
  ChevronRight,
} from "lucide-react";
import "@/app/animations.css";


export default function Footer() {
  return (
    <footer className="bg-[#06286B] text-white">

      {/* CTA Banner */}
      <div className="relative overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('/footer.png')",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-16">

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

            <div className="animate-slideInLeft">
              <h2
                className="text-5xl lg:text-6xl text-amber-400 text-center lg:text-left animate-fadeInUp stagger-1"
                style={{ fontFamily: "cursive" }}
              >
                Plan Your Visit
              </h2>

              <p className="text-lg mt-4 text-center lg:text-left animate-fadeInUp stagger-2">
                We would love to welcome you in person!
              </p>
            </div>

            <button className="bg-amber-500 hover:bg-amber-600 px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105 hover:shadow-lg animate-slideInRight stagger-1">
              <MapPin size={20} />
              Get Directions
            </button>

          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Church Info */}
          <div className="animate-fadeInUp stagger-1">

            <div className="flex items-start gap-4 mb-6">
              <div className="text-6xl text-amber-400 flex-shrink-0">
                ✝
              </div>

              <div>
                <h3 className="font-bold text-2xl leading-tight">
                  IPC CHURCH
                </h3>

                <p className="font-semibold text-amber-300">
                  MUKILANKARAI CENTRE
                </p>

                <p className="text-gray-300 text-sm">CHITHIRANCODE</p>
              </div>
            </div>

            <p className="text-gray-300 leading-7 text-sm">
              A Christ-centered church dedicated to
              worship, fellowship, discipleship,
              and community outreach.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeInUp stagger-2">
            <h3 className="font-bold text-xl mb-6 text-amber-400">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Home
                </a>
              </li>

              <li>
                <a href="/about" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  About Us
                </a>
              </li>

              <li>
                <a href="/branches" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Branches
                </a>
              </li>

              <li>
                <a href="/ministries" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Ministries
                </a>
              </li>

              <li>
                <a href="/sermons" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Sermons
                </a>
              </li>

              <li>
                <a href="/gallery" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Gallery
                </a>
              </li>

              <li>
                <a href="/offering" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm text-amber-300 font-semibold">
                  <ChevronRight size={16} />
                  Online Offering / காணிக்கை
                </a>
              </li>

              <li>
                <a href="/contact" className="hover:text-amber-400 flex items-center gap-2 transition-colors text-sm">
                  <ChevronRight size={16} />
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div className="animate-fadeInUp stagger-3">
            <h3 className="font-bold text-xl mb-6 text-amber-400">
              Service Times
            </h3>

            <div className="space-y-6">

              <div className="flex gap-3">
                <Sun className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-300">Sunday Morning Service</p>
                  <p className="font-bold text-lg">
                    9:00 AM
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Moon className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-sm text-gray-300">Sunday Evening Service</p>
                  <p className="font-bold text-lg">
                    6:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact */}
          <div className="animate-fadeInUp stagger-4">
            <h3 className="font-bold text-xl mb-6 text-amber-400">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">
                <MapPin size={20} className="flex-shrink-0 text-amber-400 mt-1" />
                <p className="text-sm">
                  Chithirancode,
                  Kanyakumari District,
                  Tamil Nadu, India
                </p>
              </div>

              <div className="flex gap-3">
                <Phone size={20} className="flex-shrink-0 text-amber-400" />
                <p className="text-sm">+91 12345 67890</p>
              </div>

              <div className="flex gap-3">
                <Mail size={20} className="flex-shrink-0 text-amber-400" />
                <p className="text-sm">info@ipcchurch.org</p>
              </div>

            </div>
          </div>

          {/* Newsletter */}
          <div className="animate-fadeInUp stagger-5">

            <h3 className="font-bold text-xl mb-6 text-amber-400">
              Subscribe to our Newsletter
            </h3>

            <p className="text-gray-300 mb-6 text-sm leading-6">
              Stay updated with our latest
              announcements and events.
            </p>

            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg text-black text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition"
              />

              <button className="w-full bg-amber-500 hover:bg-amber-600 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg text-sm">
                Subscribe
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-800 py-5 text-center text-xs text-gray-400 animate-fadeInUp stagger-6">
        © 2026 IPC Church Mukilankarai Centre, Chithirancode.
        All Rights Reserved.
      </div>

    </footer>
  );
}