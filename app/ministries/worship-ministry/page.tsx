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
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=800",
    title: "Praise & Worship",
    category: "Worship",
  },
  {
    src: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=800",
    title: "Worship Band",
    category: "Music",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    title: "Choir Ministry",
    category: "Choir",
  },
  {
    src: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=800",
    title: "Music Practice",
    category: "Practice",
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
    title: "Sunday Worship Service",
    time: "Every Sunday | 9:00 AM & 6:00 PM",
    desc: "Join us for Spirit-filled worship, praise, and the Word of God.",
    icon: "🎵",
    bgColor: "#f0e8f4",
  },
  {
    title: "Choir Practice",
    time: "Every Thursday | 7:00 PM",
    desc: "Rehearsals for the church choir – new members welcome!",
    icon: "🎤",
    bgColor: "#e8ecf8",
  },
  {
    title: "Worship Night",
    time: "Last Friday of Month | 7:30 PM",
    desc: "An evening of extended worship, prayer, and God's presence.",
    icon: "🙌",
    bgColor: "#fef3e2",
  },
  {
    title: "Music Workshop",
    time: "Quarterly | 10:00 AM",
    desc: "Training in instruments, vocals, and sound engineering for worship.",
    icon: "🎸",
    bgColor: "#e8f4e8",
  },
];

const aboutCards = [
  {
    icon: "🎵",
    title: "Spirit-Led Worship",
    desc: "Creating an atmosphere where God's presence is tangible through anointed praise and worship.",
    bgColor: "#f0e8f4",
  },
  {
    icon: "🎸",
    title: "Musical Excellence",
    desc: "Training and equipping musicians and singers to offer their best in service to God.",
    bgColor: "#e8ecf8",
  },
  {
    icon: "❤️",
    title: "Heart of Worship",
    desc: "More than music — cultivating hearts that worship God in spirit and in truth.",
    bgColor: "#fef3e2",
  },
];

export default function WorshipMinistryPage() {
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
    <main className="min-h-screen bg-white" style={{
      "--accent-primary": "#5b21b6",
      "--accent-gold": "#a855f7",
      "--accent-highlight": "#7c3aed",
      "--accent-gradient": "linear-gradient(135deg, #5b21b6, #7c3aed)",
      "--support-gradient": "linear-gradient(135deg, #3b0764 0%, #5b21b6 100%)",
      "--verse-bg": "linear-gradient(135deg, #2e1065 0%, #4c1d95 100%)",
    } as React.CSSProperties}>
      {/* Hero */}
      <section className="mHero">
        <div className="mHeroBg">
          <img src="/worship-ministry/hero.png" alt="Worship band performing with stage lights" />
        </div>
        <div className="mHeroContent">
          <p className="mHeroLabel animate-fadeInUp" style={{ color: "#5b21b6" }}>Worship Ministry</p>
          <h1 className="mHeroTitle animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            GLORIFYING<br />
            GOD <span className="mScript">in Worship</span>
          </h1>
          <p className="mHeroVerse animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            Worship the Lord in the splendor of his holiness;
            tremble before him, all the earth. Sing to the Lord a new song,
            for he has done marvelous things.
          </p>
          <p className="mHeroRef animate-fadeInUp" style={{ animationDelay: "0.25s", color: "#7c3aed" }}>
            Psalm 96:9 &bull; Psalm 98:1
          </p>
          <div className="mLeaderCard animate-fadeInUp" style={{ animationDelay: "0.35s" }}>
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
              alt="Bro. Joshua Praise"
              className="mLeaderPhoto"
            />
            <div className="mLeaderInfo">
              <p className="mLeaderLabel" style={{ color: "#7c3aed" }}>Worship Ministry Leader</p>
              <h3 className="mLeaderName">Bro. Joshua Praise</h3>
              <p className="mLeaderDesc">Leading hearts into God&apos;s presence through music and praise.</p>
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
            <h2 className="mSupportTitle">Support Worship Ministry</h2>
            <p className="mSupportDesc">
              Help us invest in quality instruments, sound equipment, and training
              to enhance our worship experience and glorify God.
            </p>
            <a href="#" className="mGiveBtn">❤️ Give Now</a>
          </div>
          <div className="mSupportVisual">
            <div className="mSupportIcon">🎵</div>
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
            &ldquo;Worship the Lord in the splendor of his holiness; tremble before him, all the earth.&rdquo;
          </p>
          <p className="mVerseRef">— Psalm 96:9</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mAbout">
        <div className="mSectionHeader" style={{ justifyContent: "center" }}>
          <div className="mSectionTitleGroup">
            <div className="mSectionIcon"><Info size={22} /></div>
            <h2 className="mSectionTitle">About Worship Ministry</h2>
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
