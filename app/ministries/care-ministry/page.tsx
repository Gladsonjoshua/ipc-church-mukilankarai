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
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800",
    title: "Community Service",
    category: "Service",
  },
  {
    src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800",
    title: "Food Distribution",
    category: "Outreach",
  },
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=800",
    title: "Hospital Visits",
    category: "Care",
  },
  {
    src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800",
    title: "Helping Hands",
    category: "Charity",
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
    title: "Hospital Visitation",
    time: "Every Saturday | 10:00 AM",
    desc: "Visiting the sick and bringing prayer, comfort, and God's love.",
    icon: "🏥",
    bgColor: "#fde8e8",
  },
  {
    title: "Food & Clothing Drive",
    time: "First Sunday of Month | 2:00 PM",
    desc: "Collecting and distributing essentials to families in need.",
    icon: "🤝",
    bgColor: "#fef3e2",
  },
  {
    title: "Elder Care Fellowship",
    time: "Every Wednesday | 4:00 PM",
    desc: "Fellowship, prayer, and support for senior members of our community.",
    icon: "👴",
    bgColor: "#e8f4e8",
  },
  {
    title: "Community Clean-Up",
    time: "Last Saturday of Month | 8:00 AM",
    desc: "Serving our neighborhood by keeping our community clean and beautiful.",
    icon: "🌿",
    bgColor: "#e8ecf8",
  },
];

const aboutCards = [
  {
    icon: "❤️",
    title: "Compassion in Action",
    desc: "Demonstrating God's love through tangible acts of kindness, service, and care for those in need.",
    bgColor: "#fde8e8",
  },
  {
    icon: "🤝",
    title: "Community Support",
    desc: "Providing practical help, counseling, and encouragement to families facing difficult situations.",
    bgColor: "#fef3e2",
  },
  {
    icon: "🌍",
    title: "Mission Outreach",
    desc: "Extending God's love beyond our church walls to reach the marginalized and underserved in our region.",
    bgColor: "#e8f4e8",
  },
];

export default function CareMinistryPage() {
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
      "--accent-primary": "#be123c",
      "--accent-gold": "#f43f5e",
      "--accent-highlight": "#e11d48",
      "--accent-gradient": "linear-gradient(135deg, #be123c, #f43f5e)",
      "--support-gradient": "linear-gradient(135deg, #4c0519 0%, #be123c 100%)",
      "--verse-bg": "linear-gradient(135deg, #4c0519 0%, #881337 100%)",
    } as React.CSSProperties}>
      {/* Hero */}
      <section className="mHero">
        <div className="mHeroBg">
          <img src="/care-ministry/hero.png" alt="Church volunteers serving the community" />
        </div>
        <div className="mHeroContent">
          <p className="mHeroLabel animate-fadeInUp" style={{ color: "#be123c" }}>Care Ministry</p>
          <h1 className="mHeroTitle animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            SERVING<br />
            WITH <span className="mScript">Compassion</span>
          </h1>
          <p className="mHeroVerse animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            Truly I tell you, whatever you did for one of the least of these
            brothers and sisters of mine, you did for me.
            Let us love not with words or speech but with actions and truth.
          </p>
          <p className="mHeroRef animate-fadeInUp" style={{ animationDelay: "0.25s", color: "#e11d48" }}>
            Matthew 25:40 &bull; 1 John 3:18
          </p>
          <div className="mLeaderCard animate-fadeInUp" style={{ animationDelay: "0.35s" }}>
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
              alt="Sis. Mary Grace"
              className="mLeaderPhoto"
            />
            <div className="mLeaderInfo">
              <p className="mLeaderLabel" style={{ color: "#e11d48" }}>Care Ministry Leader</p>
              <h3 className="mLeaderName">Sis. Mary Grace</h3>
              <p className="mLeaderDesc">Reaching hearts with God&apos;s love through acts of service.</p>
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
            <h2 className="mSupportTitle">Support Care Ministry</h2>
            <p className="mSupportDesc">
              Your donations help us feed the hungry, clothe the needy, visit the sick,
              and bring hope to those who need it most. Every rupee makes a difference.
            </p>
            <a href="#" className="mGiveBtn">❤️ Give Now</a>
          </div>
          <div className="mSupportVisual">
            <div className="mSupportIcon">🤝</div>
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
            &ldquo;Truly I tell you, whatever you did for one of the least of these
            brothers and sisters of mine, you did for me.&rdquo;
          </p>
          <p className="mVerseRef">— Matthew 25:40</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mAbout">
        <div className="mSectionHeader" style={{ justifyContent: "center" }}>
          <div className="mSectionTitleGroup">
            <div className="mSectionIcon"><Info size={22} /></div>
            <h2 className="mSectionTitle">About Care Ministry</h2>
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
