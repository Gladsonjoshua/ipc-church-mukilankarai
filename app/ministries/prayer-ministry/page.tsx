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
    src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&q=80&w=800",
    title: "Prayer Meeting",
    category: "Prayer",
  },
  {
    src: "https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?auto=format&fit=crop&q=80&w=800",
    title: "Morning Devotion",
    category: "Devotion",
  },
  {
    src: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=800",
    title: "Intercessory Prayer",
    category: "Intercession",
  },
  {
    src: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=800",
    title: "Prayer Walk",
    category: "Outreach",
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
    title: "Early Morning Prayer",
    time: "Every Day | 5:30 AM",
    desc: "Start your day in God's presence with powerful corporate prayer.",
    icon: "🌅",
    bgColor: "#e8f4e8",
  },
  {
    title: "Intercessory Prayer",
    time: "Every Tuesday | 7:00 PM",
    desc: "Standing in the gap for families, the church, and our nation.",
    icon: "🙏",
    bgColor: "#fef3e2",
  },
  {
    title: "Fasting & Prayer",
    time: "First Week of Month",
    desc: "Corporate fasting and prayer for breakthroughs and spiritual renewal.",
    icon: "✝️",
    bgColor: "#f0e8f4",
  },
  {
    title: "Prayer Chain",
    time: "24/7 Active",
    desc: "Continuous prayer coverage through our dedicated prayer warriors.",
    icon: "🔗",
    bgColor: "#e8ecf8",
  },
];

const aboutCards = [
  {
    icon: "🙏",
    title: "Power of Prayer",
    desc: "We believe prayer changes things. Our ministry is built on the foundation of fervent, faithful prayer.",
    bgColor: "#e8f4e8",
  },
  {
    icon: "⚔️",
    title: "Spiritual Warfare",
    desc: "Equipped with the armor of God, we stand firm in prayer against every spiritual attack.",
    bgColor: "#fef3e2",
  },
  {
    icon: "💧",
    title: "Healing & Restoration",
    desc: "Through prayer, we see God's healing, restoration, and miraculous work in the lives of His people.",
    bgColor: "#f0e8f4",
  },
];

export default function PrayerMinistryPage() {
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
      "--accent-primary": "#0f766e",
      "--accent-gold": "#14b8a6",
      "--accent-highlight": "#0d9488",
      "--accent-gradient": "linear-gradient(135deg, #0f766e, #14b8a6)",
      "--support-gradient": "linear-gradient(135deg, #042f2e 0%, #0f766e 100%)",
      "--verse-bg": "linear-gradient(135deg, #042f2e 0%, #115e59 100%)",
    } as React.CSSProperties}>
      {/* Hero */}
      <section className="mHero">
        <div className="mHeroBg">
          <img src="/prayer-ministry/hero.png" alt="Church members in prayer with candlelight" />
        </div>
        <div className="mHeroContent">
          <p className="mHeroLabel animate-fadeInUp" style={{ color: "#0f766e" }}>Prayer Ministry</p>
          <h1 className="mHeroTitle animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            STANDING<br />
            IN FAITH <span className="mScript">through Prayer</span>
          </h1>
          <p className="mHeroVerse animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            Devote yourselves to prayer, being watchful and thankful.
            The prayer of a righteous person is powerful and effective.
          </p>
          <p className="mHeroRef animate-fadeInUp" style={{ animationDelay: "0.25s", color: "#0d9488" }}>
            Colossians 4:2 &bull; James 5:16
          </p>
          <div className="mLeaderCard animate-fadeInUp" style={{ animationDelay: "0.35s" }}>
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200"
              alt="Bro. David Solomon"
              className="mLeaderPhoto"
            />
            <div className="mLeaderInfo">
              <p className="mLeaderLabel" style={{ color: "#0d9488" }}>Prayer Ministry Leader</p>
              <h3 className="mLeaderName">Bro. David Solomon</h3>
              <p className="mLeaderDesc">Committed to building a house of prayer for all nations.</p>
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
            <h2 className="mSupportTitle">Support Prayer Ministry</h2>
            <p className="mSupportDesc">
              Help us maintain our prayer rooms, organize prayer retreats,
              and equip prayer warriors with resources for effective intercession.
            </p>
            <a href="#" className="mGiveBtn">❤️ Give Now</a>
          </div>
          <div className="mSupportVisual">
            <div className="mSupportIcon">🙏</div>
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
            &ldquo;The prayer of a righteous person is powerful and effective.&rdquo;
          </p>
          <p className="mVerseRef">— James 5:16</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mAbout">
        <div className="mSectionHeader" style={{ justifyContent: "center" }}>
          <div className="mSectionTitleGroup">
            <div className="mSectionIcon"><Info size={22} /></div>
            <h2 className="mSectionTitle">About Prayer Ministry</h2>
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
