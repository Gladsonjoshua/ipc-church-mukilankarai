export interface GalleryImage {
  src: string;
  title: string;
  category: string;
}

/**
 * Shared gallery photos used by both `/gallery` and the homepage `GallerySection`.
 * Add new church photos here and they will appear in both places automatically.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.08.45 AM.jpeg",
    title: "Sunday School Bible Exam",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.08.45 AM (2).jpeg",
    title: "Sunday School Gathering & Fellowship",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.08.46 AM.jpeg",
    title: "Sunday School Teachers & Students",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.08.47 AM.jpeg",
    title: "Sunday School Children's Assembly",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.08.47 AM (1).jpeg",
    title: "Sunday School Hall Activities",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.27 AM.jpeg",
    title: "Pastors & Elders at Sunday School Program",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.27 AM (1).jpeg",
    title: "Church Leaders Fellowship",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.28 AM.jpeg",
    title: "Sunday School Opening Prayer & Message",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.28 AM (1).jpeg",
    title: "Pulpit Ministry & Prize Table",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.29 AM.jpeg",
    title: "Sunday School Students Seated in Sanctuary",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.29 AM (1).jpeg",
    title: "Sunday School Coordinators",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.31 AM.jpeg",
    title: "Children & Youth Congregation",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.34 AM.jpeg",
    title: "Special Word & Encouragement",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.34 AM (1).jpeg",
    title: "Sunday School Gathering in Main Hall",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.36 AM.jpeg",
    title: "Children's Action Song Presentation",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.37 AM.jpeg",
    title: "Sunday School Group Worship Song",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.37 AM (1).jpeg",
    title: "Youth & Children Special Song",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.38 AM.jpeg",
    title: "Sunday School Choreography & Praise",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.39 AM.jpeg",
    title: "Sunday School Award Presentation",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.44 AM.jpeg",
    title: "Recognizing Young Bible Learners",
    category: "Sunday School Photos",
  },
  {
    src: "/sunday class photos/WhatsApp Image 2026-12-16 at 9.43.46 AM.jpeg",
    title: "Sunday School Trophy Distribution",
    category: "Sunday School Photos",
  },
];

export const GALLERY_CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category))),
];
