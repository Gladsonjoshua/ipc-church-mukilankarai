import { ArrowRight, HandHeart, Quote } from "lucide-react";
import Link from "next/link";
import "@/app/animations.css";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-3 gap-8 items-center">

          {/* Pastor Image */}
          <div className="relative animate-slideInLeft">
            <img
              src="/paster img.jpeg"
              alt="Pastor"
              className="w-full h-[430px] object-cover rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            />

            <div className="absolute bottom-4 left-4 bg-blue-900 text-white px-8 py-4 rounded-r-2xl rounded-bl-2xl shadow-lg hover:shadow-xl transition-shadow animate-float">
              <h3
                className="text-3xl"
                style={{ fontFamily: "cursive" }}
              >
                Pastor&apos;s Word
              </h3>
            </div>
          </div>

          {/* About Content */}
          <div className="lg:col-span-1 animate-slideInRight">

            <p className="text-amber-500 font-bold uppercase tracking-wider mb-2 animate-fadeInUp stagger-1">
              Welcome
            </p>

            <h2 className="text-5xl font-bold text-blue-900 mb-6 animate-fadeInUp stagger-2">
              We are glad you&apos;re here!
            </h2>

            <p className="text-gray-700 leading-8 mb-4 animate-fadeInUp stagger-3">
              Welcome to IPC Church Mukilankarai Centre!
              We are a family of believers passionate about loving God,
              loving people, and making disciples.
              No matter where you are in life, you have a place here.
            </p>

            <p className="text-blue-900 leading-8 mb-8 animate-fadeInUp stagger-4">
              IPC முகிலங்கரை மையத்திற்கு உங்களை அன்புடன் வரவேற்கிறோம்!
              நாங்கள் தேவனை நேசிப்பதிலும், மக்களை நேசிப்பதிலும்,
              சீஷர்களாக்குவதிலும் உறுதியாக இருக்கும் ஒரு குடும்பம்.
              நீங்கள் எங்கு இருந்தாலும், உங்களுக்கான இடம் இங்கே உள்ளது.
            </p>

            <Link href="/church-history">
              <button className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fadeInUp stagger-5 group">
                Know More About Us
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Prayer Request Card */}
          <div className="animate-scaleUp">
            <div className="bg-gray-50 rounded-2xl p-10 shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow duration-300 hover:border-blue-900 hover:animate-glow">

              <div className="flex justify-center mb-6">
                <HandHeart
                  size={90}
                  className="text-amber-500 animate-float"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="text-3xl font-bold text-blue-900 mb-4 animate-fadeInUp stagger-1">
                Need Prayer?
              </h3>

              <p className="text-gray-600 leading-7 mb-8 animate-fadeInUp stagger-2">
                Our prayer team would love to pray for you.
              </p>

              <Link href="/prayer-request">
                <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fadeInUp stagger-3">
                  Submit Prayer Request
                </button>
              </Link>

            </div>
          </div>

        </div>

        {/* Pastor's Word Section */}
        <div className="mt-20 animate-fadeInUp">
          <div className="text-center mb-10">
            <p className="text-amber-500 font-bold uppercase tracking-wider mb-2">A Message From</p>
            <h2 className="text-4xl font-bold text-blue-900" style={{ fontFamily: "cursive" }}>
              Pastor&apos;s Word
            </h2>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center gap-0">

              {/* Pastor Photo */}
              <div className="lg:w-1/3 w-full flex-shrink-0">
                <img
                  src="/paster img.jpeg"
                  alt="Pastor"
                  className="w-full h-[380px] object-cover object-top lg:rounded-l-3xl"
                />
              </div>

              {/* Pastor Message */}
              <div className="lg:w-2/3 w-full p-10 lg:p-14 text-white relative">
                <Quote
                  size={60}
                  className="text-amber-400 opacity-30 absolute top-8 right-10"
                  strokeWidth={1}
                />

                <p className="text-amber-400 font-semibold uppercase tracking-widest text-sm mb-4">
                  Pastor&apos;s Message
                </p>

                <blockquote className="text-white text-lg leading-9 mb-6 italic font-light">
                  &ldquo;Dear beloved family, I am so glad you have found your way to IPC Church Mukilankarai.
                  God has a beautiful plan for your life, and I believe this community is part of that journey.
                  Together, let us grow in faith, serve one another in love, and shine the light of Christ
                  to every corner of our community. You are not alone — you are home.&rdquo;
                </blockquote>

                <blockquote className="text-blue-200 text-base leading-8 mb-8 italic">
                  &ldquo;அன்பான குடும்பத்தினரே, நீங்கள் IPC முகிலங்கரை திருச்சபைக்கு வந்தமைக்கு மிகவும் மகிழ்ச்சியாக உள்ளோம்.
                  விசுவாசத்தில் வளர்வோம், அன்பில் ஒருவரை ஒருவர் சேவிப்போம், நம் சமுதாயத்தில் கிறிஸ்துவின் வெளிச்சத்தை பரப்புவோம்.&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-0.5 bg-amber-400"></div>
                  <div>
                    <p className="text-white font-bold text-lg">Pastor</p>
                    <p className="text-blue-300 text-sm">IPC Church Mukilankarai Centre</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}