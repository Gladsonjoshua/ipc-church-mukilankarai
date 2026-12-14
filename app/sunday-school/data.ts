// Sunday School Syllabus — Mock Data
// Replace this file's exports with Sanity queries later.
// The SyllabusItem type stays the same regardless of the data source.

export interface SyllabusItem {
  id: string;
  className: string;              // e.g. "Class I"
  title: string;                  // descriptive title for the syllabus
  description: string;            // short description
  ageGroup: string;               // e.g. "Ages 4–5"
  syllabusPdfUrl: string;         // URL to the syllabus PDF
  questionPaperPdfUrl: string;    // URL to the question paper PDF
}

export const syllabusData: SyllabusItem[] = [
  {
    id: "class-1",
    className: "Class I",
    title: "Little Lambs",
    description: "Foundation lessons on God's love, creation story, and simple prayers for the youngest learners.",
    ageGroup: "Ages 4–5",
    syllabusPdfUrl: "/pdfs/class-1-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-1-question-paper.pdf",
  },
  {
    id: "class-2",
    className: "Class II",
    title: "Seeds of Faith",
    description: "Stories of Jesus' miracles, the Good Shepherd, and basic Bible verses for memorization.",
    ageGroup: "Ages 5–6",
    syllabusPdfUrl: "/pdfs/class-2-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-2-question-paper.pdf",
  },
  {
    id: "class-3",
    className: "Class III",
    title: "Growing in Grace",
    description: "Old Testament heroes, the Ten Commandments, and lessons on obedience and kindness.",
    ageGroup: "Ages 6–7",
    syllabusPdfUrl: "/pdfs/class-3-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-3-question-paper.pdf",
  },
  {
    id: "class-4",
    className: "Class IV",
    title: "Bible Explorers",
    description: "Journey through Genesis to Exodus — creation, the flood, Abraham, and Moses.",
    ageGroup: "Ages 7–8",
    syllabusPdfUrl: "/pdfs/class-4-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-4-question-paper.pdf",
  },
  {
    id: "class-5",
    className: "Class V",
    title: "Kingdom Builders",
    description: "The life of David, Solomon's wisdom, and the Kingdom of Israel.",
    ageGroup: "Ages 8–9",
    syllabusPdfUrl: "/pdfs/class-5-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-5-question-paper.pdf",
  },
  {
    id: "class-6",
    className: "Class VI",
    title: "Prophets & Promises",
    description: "Major and minor prophets, their messages, and messianic prophecies.",
    ageGroup: "Ages 9–10",
    syllabusPdfUrl: "/pdfs/class-6-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-6-question-paper.pdf",
  },
  {
    id: "class-7",
    className: "Class VII",
    title: "The Gospel Trail",
    description: "In-depth study of the four Gospels — Matthew, Mark, Luke, and John.",
    ageGroup: "Ages 10–11",
    syllabusPdfUrl: "/pdfs/class-7-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-7-question-paper.pdf",
  },
  {
    id: "class-8",
    className: "Class VIII",
    title: "Acts of the Apostles",
    description: "The early church, Paul's missionary journeys, and the spread of Christianity.",
    ageGroup: "Ages 11–12",
    syllabusPdfUrl: "/pdfs/class-8-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-8-question-paper.pdf",
  },
  {
    id: "class-9",
    className: "Class IX",
    title: "Letters of Paul",
    description: "Romans, Corinthians, Galatians — understanding Paul's epistles and their teachings.",
    ageGroup: "Ages 12–13",
    syllabusPdfUrl: "/pdfs/class-9-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-9-question-paper.pdf",
  },
  {
    id: "class-10",
    className: "Class X",
    title: "Faith Foundations",
    description: "Core Christian doctrines — salvation, grace, baptism, communion, and the Holy Spirit.",
    ageGroup: "Ages 13–14",
    syllabusPdfUrl: "/pdfs/class-10-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-10-question-paper.pdf",
  },
  {
    id: "class-11",
    className: "Class XI",
    title: "Christian Living",
    description: "Practical faith — prayer life, spiritual disciplines, and living as Christ's witness.",
    ageGroup: "Ages 14–15",
    syllabusPdfUrl: "/pdfs/class-11-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-11-question-paper.pdf",
  },
  {
    id: "class-12",
    className: "Class XII",
    title: "Church History",
    description: "From the early church fathers to the Reformation and the global spread of Christianity.",
    ageGroup: "Ages 15–16",
    syllabusPdfUrl: "/pdfs/class-12-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-12-question-paper.pdf",
  },
  {
    id: "class-13",
    className: "Class XIII",
    title: "Apologetics & Worldview",
    description: "Defending the faith — evidence for God, the reliability of Scripture, and a Christian worldview.",
    ageGroup: "Ages 16–17",
    syllabusPdfUrl: "/pdfs/class-13-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-13-question-paper.pdf",
  },
  {
    id: "class-14",
    className: "Class XIV",
    title: "Leadership & Service",
    description: "Servant leadership, ministry skills, and preparing for active roles in the church.",
    ageGroup: "Ages 17–18",
    syllabusPdfUrl: "/pdfs/class-14-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-14-question-paper.pdf",
  },
  {
    id: "class-15",
    className: "Class XV",
    title: "Revelation & Hope",
    description: "End-times study — the Book of Revelation, the second coming, and the hope of eternal life.",
    ageGroup: "Ages 18+",
    syllabusPdfUrl: "/pdfs/class-15-syllabus.pdf",
    questionPaperPdfUrl: "/pdfs/class-15-question-paper.pdf",
  },
];

// 2 PDFs per class (syllabus + question paper)
export const totalPdfs = syllabusData.length * 2;
