"use client";
import Link from "next/link";
import { ArrowLeft, Church, Users, BookOpen } from "lucide-react";

const pastPastors = [
  { name: "Past Pastor 1", years: "", photo: null },
  { name: "Past Pastor 2", years: "", photo: null },
  { name: "Past Pastor 3", years: "", photo: null },
  { name: "Past Pastor 4", years: "", photo: null },
  { name: "Past Pastor 5", years: "", photo: null },
  { name: "Past Pastor 6", years: "", photo: null },
];

export default function ChurchHistoryPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-amber-400 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-white/30 rounded-full" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-3">
            Established · Founded in Faith
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "cursive" }}
          >
            Our Church History
          </h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Over 54 years of God&apos;s faithfulness — a legacy of worship, service, and community in Mukilankarai.
          </p>
        </div>

        {/* Back button */}
        <Link
          href="/"
          className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-5xl font-extrabold text-blue-900">54<span className="text-amber-500">+</span></p>
            <p className="text-gray-600 font-medium mt-2">Years of Ministry</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold text-blue-900">
              <Church className="inline-block text-amber-500 mb-1" size={44} />
            </p>
            <p className="text-gray-600 font-medium mt-2">Mukilankarai Centre</p>
          </div>
          <div>
            <p className="text-5xl font-extrabold text-blue-900">
              <Users className="inline-block text-amber-500 mb-1" size={44} />
            </p>
            <p className="text-gray-600 font-medium mt-2">Growing Congregation</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16 space-y-20">

        {/* Church History */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-amber-500" size={32} />
            <h2 className="text-3xl font-bold text-blue-900">Our Story</h2>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
            <p className="text-gray-700 leading-9 text-lg mb-4">
              IPC Church Mukilankarai Centre was founded over <strong className="text-blue-900">54 years ago</strong> by a
              small group of faithful believers who had a vision to bring the light of Christ to the Mukilankarai community.
              What started as a humble gathering has grown into a thriving congregation, touching thousands of lives across
              generations.
            </p>
            <p className="text-gray-700 leading-9 text-lg mb-4">
              Through decades of faithful ministry, the church has remained rooted in the Word of God, committed to prayer,
              and passionate about serving the community. From humble beginnings, God has blessed this congregation with
              spiritual growth, dedicated leaders, and a heart for the lost.
            </p>
            <p className="text-blue-900 leading-9 text-base italic border-l-4 border-amber-400 pl-4 mt-6">
              54 ஆண்டுகளுக்கும் மேலாக, கர்த்தரின் கிருபையினால் IPC முகிலங்கரை திருச்சபை வளர்ந்து வருகிறது.
              தேவனின் கரம் எங்கள் மீது இருக்கிறது — நாம் அவருக்கு நன்றி செலுத்துகிறோம்.
            </p>
          </div>
        </section>

        {/* Current District Pastor */}
        <section>
          <div className="text-center mb-10">
            <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">Present Leadership</p>
            <h2 className="text-3xl font-bold text-blue-900">District Pastor</h2>
          </div>
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl shadow-2xl overflow-hidden max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-2/5 w-full flex-shrink-0">
                <img
                  src="/paster img.jpeg"
                  alt="District Pastor Christhu Dhas"
                  className="w-full h-[340px] object-cover object-top md:rounded-l-3xl"
                />
              </div>
              <div className="md:w-3/5 w-full p-8 md:p-12 text-white">
                <p className="text-amber-400 font-semibold uppercase tracking-widest text-xs mb-3">
                  Current District Pastor
                </p>
                <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: "cursive" }}>
                  Pr. Christhu Dhas
                </h3>
                <p className="text-blue-300 text-sm mb-6">IPC Church – Mukilankarai District</p>
                <div className="w-12 h-0.5 bg-amber-400 mb-6" />
                <p className="text-blue-100 leading-8 text-sm italic">
                  &ldquo;Leading this congregation is a divine privilege. I am committed to shepherding
                  this flock with love, humility, and the Word of God. Together we will continue the
                  legacy of faith that was laid 54 years ago.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Past Pastors */}
        <section>
          <div className="text-center mb-10">
            <p className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">Our Heritage</p>
            <h2 className="text-3xl font-bold text-blue-900">Past Pastors</h2>
            <p className="text-gray-500 mt-2 text-sm">Faithful servants who built this church over the decades</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {pastPastors.map((pastor, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative">
                  {pastor.photo ? (
                    <img
                      src={pastor.photo}
                      alt={pastor.name}
                      className="w-full h-36 object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-36 bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center gap-2">
                      <div className="w-14 h-14 rounded-full bg-blue-200 flex items-center justify-center">
                        <Users className="text-blue-500" size={24} />
                      </div>
                      <p className="text-blue-400 text-xs font-medium">Photo</p>
                      <p className="text-blue-400 text-xs">Coming Soon</p>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-blue-900 font-semibold text-xs">{pastor.name}</p>
                  {pastor.years && (
                    <p className="text-gray-400 text-xs mt-0.5">{pastor.years}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-6 italic">
            * Pastor photos and names will be updated soon
          </p>
        </section>

      </div>
    </main>
  );
}
