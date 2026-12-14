"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Camera,
  Heart,
  CalendarDays,
  BookOpen,
  Users,
  Info,
} from "lucide-react";
import Lightbox from "../../components/Lightbox";
import "../ministry-shared.css";

const galleryPhotos = [
  {
    src: "https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&q=80&w=800",
    title: "Family Worship",
    category: "Worship",
  },
  {
    src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=800",
    title: "Family Prayer Time",
    category: "Prayer",
  },
  {
    src: "https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?auto=format&fit=crop&q=80&w=800",
    title: "Family Gathering",
    category: "Fellowship",
  },
  {
    src: "https://images.unsplash.com/photo-1476234251651-f353703a034d?auto=format&fit=crop&q=80&w=800",
    title: "Family Retreat",
    category: "Retreat",
  },
];

const quickNavItems = [
  { icon: <Camera size={22} />, label: "Photos", href: "#photos" },
  { icon: <Heart size={22} />, label: "Fund", href: "#fund" },
  { icon: <CalendarDays size={22} />, label: "Events", href: "#events" },
  { icon: <BookOpen size={22} />, label: "Bible Study", href: "#biblestudy" },
  { icon: <Users size={22} />, label: "Resources", href: "#resources" },
  { icon: <Info size={22} />, label: "About Us", href: "#about" },
];

const upcomingEvents = [
  {
    title: "Family Bible Study",
    time: "Every Wednesday | 7:00 PM",
    desc: "Studying God's Word together as families, with interactive discussions.",
    icon: "📖",
    bgColor: "#fef3e2",
  },
  {
    title: "Couples Fellowship",
    time: "First Saturday | 6:00 PM",
    desc: "Strengthening marriages through fellowship, prayer, and encouragement.",
    icon: "💑",
    bgColor: "#fde8e8",
  },
  {
    title: "Family Fun Day",
    time: "Last Sunday of Month | 3:00 PM",
    desc: "Games, food, and quality time for the whole family.",
    icon: "🎉",
    bgColor: "#e8f4e8",
  },
  {
    title: "Parenting Workshop",
    time: "Monthly | 10:00 AM",
    desc: "Equipping parents with biblical principles for raising godly children.",
    icon: "👨‍👩‍👧‍👦",
    bgColor: "#e8ecf8",
  },
];

const aboutCards = [
  {
    icon: "🏠",
    title: "Strong Foundations",
    desc: "Building families on the solid rock of God's Word, creating homes filled with faith, love, and grace.",
    bgColor: "#fef3e2",
  },
  {
    icon: "💍",
    title: "Marriage Enrichment",
    desc: "Strengthening marriages through biblical counseling, retreats, and couples' fellowship groups.",
    bgColor: "#fde8e8",
  },
  {
    icon: "🙏",
    title: "Family Devotion",
    desc: "Encouraging daily family worship, prayer, and devotional time to grow closer to God together.",
    bgColor: "#e8ecf8",
  },
];

export default function FamilyMinistryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentPhotoIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setCurrentPhotoIndex((prev) =>
      prev === 0 ? galleryPhotos.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentPhotoIndex((prev) =>
      prev === galleryPhotos.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="mHero">
        <div className="mHeroBg">
          <img src="/family-ministry/hero.png" alt="Family worshipping together in church" />
        </div>
        <div className="mHeroContent">
          <p className="mHeroLabel animate-fadeInUp">Family Ministry</p>
          <h1 className="mHeroTitle animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            BUILDING<br />
            STRONG <span className="mScript">Families</span>
          </h1>
          <p className="mHeroVerse animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            As for me and my house, we will serve the Lord.
            Train up a child in the way he should go; even when he is old he will not depart from it.
          </p>
          <p className="mHeroRef animate-fadeInUp" style={{ animationDelay: "0.25s" }}>
            Joshua 24:15 &bull; Proverbs 22:6
          </p>
          <div className="mLeaderCard animate-fadeInUp" style={{ animationDelay: "0.35s" }}>
            <img src="/family-ministry/leader.png" alt="Bro. Samuel Joseph" className="mLeaderPhoto" />
            <div className="mLeaderInfo">
              <p className="mLeaderLabel">Family Ministry Leader</p>
              <h3 className="mLeaderName">Bro. Samuel Joseph</h3>
              <p className="mLeaderDesc">Guiding families to grow together in God&apos;s love.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Nav */}
      <nav className="mQuickNav">
        <div className="mQuickNavInner">
          {quickNavItems.map((item, index) => (
            <a key={index} href={item.href} className="mQuickNavItem">
              <div className="mNavIcon">{item.icon}</div>
              <span className="mNavLabel">{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Photo Gallery */}
      <section id="photos" className="mGallery">
        <div className="mSectionHeader">
          <div className="mSectionTitleGroup">
            <div className="mSectionIcon"><Camera size={22} /></div>
            <h2 className="mSectionTitle">Photo Gallery</h2>
          </div>
          <button className="mViewAllBtn" onClick={() => openLightbox(0)}>View All Photos</button>
        </div>
        <div className="mPhotoGrid">
          {galleryPhotos.map((photo, index) => (
            <div key={index} className="mPhotoCard" onClick={() => openLightbox(index)}>
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <div className="mPhotoOverlay"><span>{photo.title}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <section id="fund" className="mSupport">
        <div className="mSupportInner">
          <div className="mSupportText">
            <h2 className="mSupportTitle">Support Family Ministry</h2>
            <p className="mSupportDesc">
              Help us strengthen families through retreats, counseling resources,
              and family-building programs. Your support makes a lasting impact.
            </p>
            <a href="#" className="mGiveBtn">❤️ Give Now</a>
          </div>
          <div className="mSupportVisual">
            <div className="mSupportIcon">🏠</div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="mEvents">
        <div className="mEventsInner">
          <div className="mSectionHeader">
            <div className="mSectionTitleGroup">
              <div className="mSectionIcon"><CalendarDays size={22} /></div>
              <h2 className="mSectionTitle">Upcoming Events</h2>
            </div>
            <Link href="/events" className="mViewAllBtn">View All Events</Link>
          </div>
          <div className="mEventsGrid">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="mEventCard">
                <div className="mEventIconBox" style={{ backgroundColor: event.bgColor }}>
                  <span style={{ fontSize: "28px" }}>{event.icon}</span>
                </div>
                <div className="mEventInfo">
                  <h4>{event.title}</h4>
                  <p className="mEventTime">{event.time}</p>
                  <p className="mEventDesc">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bible Verse */}
      <section id="resources" className="mVerse">
        <div className="mVerseInner">
          <p className="mVerseQuote">
            &ldquo;As for me and my house, we will serve the Lord.&rdquo;
          </p>
          <p className="mVerseRef">— Joshua 24:15</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mAbout">
        <div className="mSectionHeader" style={{ justifyContent: "center" }}>
          <div className="mSectionTitleGroup">
            <div className="mSectionIcon"><Info size={22} /></div>
            <h2 className="mSectionTitle">About Family Ministry</h2>
          </div>
        </div>
        <div className="mAboutGrid">
          {aboutCards.map((card, index) => (
            <div key={index} className="mAboutCard">
              <div className="mAboutCardIcon" style={{ backgroundColor: card.bgColor }}>
                <span>{card.icon}</span>
              </div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Lightbox
        images={galleryPhotos}
        currentIndex={currentPhotoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
}
