import Link from "next/link";
import MinistriesSection from "../components/MinistriesSection";
import "@/app/animations.css";

export default function Ministries() {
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
              <span className="text-white">Ministries</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp stagger-1">
              Our Ministries
            </h1>
            <p className="text-lg md:text-xl opacity-90 animate-fadeInUp stagger-2 max-w-2xl">
              Serving God and building lives through dedicated ministry programs
            </p>
          </div>
        </div>
      </section>

      {/* Ministries Cards */}
      <MinistriesSection />
    </main>
  );
}
