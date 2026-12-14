'use client';

import { FileText, ClipboardList, Eye, Download } from 'lucide-react';
import type { SyllabusItem } from './data';

interface SyllabusCardProps {
  item: SyllabusItem;
  index: number;
}

export default function SyllabusCard({ item, index }: SyllabusCardProps) {
  const classNumber = item.className.replace('Class ', '');

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2 animate-fadeInUp border border-gray-100"
      style={{ animationDelay: `${(index % 6) * 0.08}s` }}
    >
      {/* Top accent bar — gold gradient */}
      <div className="h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400" />

      {/* Card body */}
      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start gap-4 mb-4">
          {/* PDF icon circle */}
          <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[#163A7D] to-[#1e4d9e] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <FileText size={26} className="text-white" />
          </div>

          {/* Class info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 tracking-wide">
                {classNumber}
              </span>
              <span className="text-xs text-gray-400 font-medium">{item.ageGroup}</span>
            </div>
            <h3 className="text-lg font-bold text-[#163A7D] leading-tight group-hover:text-[#1e4d9e] transition-colors">
              {item.className} — {item.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">
          {item.description}
        </p>

        {/* PDF Sections */}
        <div className="space-y-3">
          {/* Syllabus PDF */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50/60 border border-blue-100">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#163A7D] flex items-center justify-center">
              <FileText size={16} className="text-white" />
            </div>
            <span className="flex-1 text-sm font-semibold text-[#163A7D]">Syllabus</span>
            <a
              href={item.syllabusPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold
                         bg-[#163A7D] text-white
                         hover:bg-[#1e4d9e] hover:shadow-md
                         active:scale-[0.97]
                         transition-all duration-300"
            >
              <Eye size={13} />
              View
            </a>
            <a
              href={item.syllabusPdfUrl}
              download
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold
                         border border-[#163A7D]/30 text-[#163A7D]
                         hover:bg-[#163A7D]/10 hover:shadow-md
                         active:scale-[0.97]
                         transition-all duration-300"
            >
              <Download size={13} />
            </a>
          </div>

          {/* Question Paper PDF */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50/60 border border-amber-100">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
              <ClipboardList size={16} className="text-white" />
            </div>
            <span className="flex-1 text-sm font-semibold text-amber-700">Question Paper</span>
            <a
              href={item.questionPaperPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold
                         bg-amber-500 text-white
                         hover:bg-amber-600 hover:shadow-md
                         active:scale-[0.97]
                         transition-all duration-300"
            >
              <Eye size={13} />
              View
            </a>
            <a
              href={item.questionPaperPdfUrl}
              download
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold
                         border border-amber-400/50 text-amber-700
                         hover:bg-amber-100 hover:shadow-md
                         active:scale-[0.97]
                         transition-all duration-300"
            >
              <Download size={13} />
            </a>
          </div>
        </div>
      </div>

      {/* Hover glow ring */}
      <div className="absolute inset-0 rounded-2xl ring-2 ring-transparent group-hover:ring-[#163A7D]/10 transition-all duration-500 pointer-events-none" />
    </div>
  );
}
