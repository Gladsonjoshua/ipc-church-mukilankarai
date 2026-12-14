import Link from 'next/link';
import { BookOpen, Download, ClipboardList } from 'lucide-react';

interface SyllabusHeroProps {
  totalClasses: number;
  totalPdfs: number;
}

export default function SyllabusHero({ totalClasses, totalPdfs }: SyllabusHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#163A7D] to-[#1e4d9e] text-white">
      {/* Background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/footer.png')" }}
      />

      {/* Decorative floating elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-4 mb-4 animate-fadeInUp">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/50">/</span>
            <span className="text-white">Sunday School Syllabus</span>
          </div>

          {/* Title row */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4 animate-fadeInUp stagger-1">
                <div className="p-3 bg-amber-400/20 rounded-xl backdrop-blur-sm">
                  <BookOpen size={28} className="text-amber-300" />
                </div>
                <span className="text-amber-300 font-semibold tracking-wide text-sm uppercase">
                  Learning & Growing Together
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp stagger-2">
                Sunday School
                <span className="block text-amber-300">Syllabus</span>
              </h1>

              <p className="text-lg md:text-xl text-white/80 max-w-2xl animate-fadeInUp stagger-3">
                Explore our comprehensive curriculum for {totalClasses} classes — from little lambs
                to young leaders. Download syllabi and question papers ({totalPdfs} PDFs total).
              </p>
            </div>

            {/* Download buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp stagger-4">
              <a
                href="/pdfs/all-syllabus.zip"
                download
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-base
                           bg-gradient-to-r from-amber-400 to-amber-500 text-[#163A7D]
                           hover:from-amber-300 hover:to-amber-400 hover:shadow-2xl hover:shadow-amber-400/30
                           active:scale-[0.97]
                           transition-all duration-300 shadow-lg"
              >
                <Download size={20} />
                Download All PDFs
              </a>
              <a
                href="/pdfs/all-question-papers.zip"
                download
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-base
                           bg-white/15 text-white border-2 border-white/40 backdrop-blur-sm
                           hover:bg-white/25 hover:border-white/60 hover:shadow-2xl hover:shadow-white/10
                           active:scale-[0.97]
                           transition-all duration-300 shadow-lg"
              >
                <ClipboardList size={20} />
                Download All Question Papers
              </a>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 mt-12 max-w-md animate-fadeInUp stagger-5">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-300">{totalClasses}</p>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Classes</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-white">4–18+</p>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Age Range</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-amber-300">{totalPdfs}</p>
              <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">Total PDFs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
