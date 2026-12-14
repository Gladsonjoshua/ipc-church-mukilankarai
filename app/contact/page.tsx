'use client';

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "@/app/animations.css";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/footer.png')" }}
        />
        <div className="relative py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-4 animate-fadeInUp">
              <Link href="/" className="text-white/70 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-white">Contact Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp stagger-1">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fadeInUp stagger-2 max-w-2xl">
              We'd love to hear from you. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* LEFT – Pastor + Quick Info */}
            <div className="space-y-8 animate-slideInLeft">

              {/* Pastor Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] p-6 text-white text-center">
                  <div className="relative inline-block mb-4">
                    <img
                      src="/paster2.jpeg"
                      alt="PR. Eliyatha Darling Dhas"
                      className="w-28 h-28 rounded-full object-cover border-4 border-amber-400 shadow-xl mx-auto"
                    />
                    <span className="absolute bottom-1 right-1 w-5 h-5 bg-green-400 border-2 border-white rounded-full" />
                  </div>
                  <h2 className="text-2xl font-bold">PR. Eliyatha Darling Dhas</h2>

                  <p className="text-white/70 text-sm mt-1">IPC Church – Mukilankarai Centre</p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="bg-blue-100 text-blue-900 p-2 rounded-lg">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Phone</p>
                      <a href="tel:+919487612345" className="font-semibold hover:text-blue-700 transition-colors">
                        +91 94876 12345
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="bg-blue-100 text-blue-900 p-2 rounded-lg">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Email</p>
                      <a href="mailto:info@ipcmukilankarai.org" className="font-semibold hover:text-blue-700 transition-colors">
                        info@ipcmukilankarai.org
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-700">
                    <div className="bg-blue-100 text-blue-900 p-2 rounded-lg mt-0.5">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Address</p>
                      <p className="font-semibold leading-relaxed">
                        IPC Church, Mukilankarai Centre,<br />
                        Chithirancode, Kanyakumari District,<br />
                        Tamil Nadu – 629 163
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-gray-700">
                    <div className="bg-blue-100 text-blue-900 p-2 rounded-lg mt-0.5">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Service Times</p>
                      <p className="font-semibold">Sunday – 9:00 AM & 6:00 PM</p>
                      <p className="text-sm text-gray-500">Tuesday & Saturday – Evening Worship</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Cards */}
              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">Connect With Us</h3>
                <div className="grid grid-cols-1 gap-4">

                  {/* Facebook */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white rounded-xl shadow-md hover:shadow-lg p-4 transition-all duration-300 transform hover:-translate-y-0.5 group"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 shadow-md transition-transform group-hover:scale-110"
                      style={{ background: "#1877F2" }}>
                      <FaFacebookF size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Facebook</p>
                      <p className="text-sm text-gray-500">@IPCMukilankarai</p>
                    </div>
                    <span className="ml-auto text-gray-300 group-hover:text-blue-500 transition-colors text-lg">→</span>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white rounded-xl shadow-md hover:shadow-lg p-4 transition-all duration-300 transform hover:-translate-y-0.5 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 shadow-md transition-transform group-hover:scale-110"
                      style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}
                    >
                      <FaInstagram size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Instagram</p>
                      <p className="text-sm text-gray-500">@ipc_mukilankarai</p>
                    </div>
                    <span className="ml-auto text-gray-300 group-hover:text-pink-500 transition-colors text-lg">→</span>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/919487612345"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white rounded-xl shadow-md hover:shadow-lg p-4 transition-all duration-300 transform hover:-translate-y-0.5 group"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0 shadow-md transition-transform group-hover:scale-110"
                      style={{ background: "#25D366" }}
                    >
                      <FaWhatsapp size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">WhatsApp</p>
                      <p className="text-sm text-gray-500">+91 94876 12345</p>
                    </div>
                    <span className="ml-auto text-gray-300 group-hover:text-green-500 transition-colors text-lg">→</span>
                  </a>

                </div>
              </div>
            </div>

            {/* RIGHT – Map + Contact Form */}
            <div className="space-y-8 animate-slideInRight">

              {/* Google Map Embed */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                    <MapPin size={20} className="text-amber-500" />
                    Our Location
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Chithirancode, Kanyakumari District, Tamil Nadu</p>
                </div>
                <div className="relative">
                  <iframe
                    src="https://maps.google.com/maps?q=8.306929,77.312795&z=16&output=embed"
                    width="100%"
                    height="300"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="IPC Church Location"
                  />
                </div>
                <div className="p-4">
                  <a
                    href="https://maps.app.goo.gl/EUCqEdiAMZwH2raD8?g_st=aw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl transition-all transform hover:scale-105 w-full text-sm"
                  >
                    <MapPin size={16} />
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-1">Send Us a Message</h3>
                <p className="text-sm text-gray-500 mb-6">We'll get back to you as soon as possible.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">First Name</label>
                      <input
                        type="text"
                        placeholder="John"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Last Name</label>
                      <input
                        type="text"
                        placeholder="Smith"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                    <textarea
                      rows={4}
                      placeholder="How can we help you?"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] hover:from-[#1e4d9e] hover:to-[#163A7D] text-white font-bold py-3.5 px-6 rounded-xl transition-all transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} />
                    Send Message
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
