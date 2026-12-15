import UpcomingEvents from "./UpcomingEvents";
import GallerySection from "./GallerySection";
import MinistriesSection from "./MinistriesSection";
import HeroSection from "./HeroSection";
import MonthlyProverbSection from "./MonthlyProverbSection";
import DailyProverbsSlider from "./DailyProverbsSlider";
import { getKolkataIsoDate } from "../lib/kolkataDate";

export default function Home() {
  const initialDateKey = getKolkataIsoDate();

  return (
    <main className="bg-gray-50">

      {/* HERO SECTION */}
      <HeroSection />

      {/* PROVERB OF THE MONTH SECTION */}
      <MonthlyProverbSection initialDateKey={initialDateKey} />

      {/* DAILY PROVERBS SLIDER SECTION */}
      <DailyProverbsSlider initialDateKey={initialDateKey} />

      {/* CHURCH PHOTO SECTION */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/9] max-h-[600px] w-full bg-slate-100 flex items-center justify-center">
            <img
              src="/church photo.png"
              alt="IPC Church"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>


      {/* MINISTRIES SECTION */}
      <MinistriesSection isHomepage={true} />

      {/* UPCOMING EVENTS SECTION */}
      <UpcomingEvents />

      {/* GALLERY SECTION */}
      <GallerySection />

    </main>
  );
}
