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
  ChevronRight,
} from "lucide-react";
import Lightbox from "../../components/Lightbox";
import "./youth-ministry.css";

/* ─── Photo Gallery Data ─── */
const galleryPhotos = [
  {
    src: "/youth-ministry/worship.png",
    title: "Youth Worship Night",
    category: "Worship",
  },
  {
    src: "/youth-ministry/bible-study.png",
    title: "Bible Study Circle",
    category: "Bible Study",
  },
  {
    src: "/youth-ministry/fellowship.png",
    title: "Youth Fellowship",
    category: "Fellowship",
  },
  {
    src: "/youth-ministry/outreach.png",
    title: "Community Outreach",
    category: "Outreach",
  },
];

/* ─── Quick Nav Items ─── */
const quickNavItems = [
  { icon: <Camera size={22} />, label: "Photos", href: "#photos" },
  { icon: <Heart size={22} />, label: "Fund", href: "#fund" },
  { icon: <CalendarDays size={22} />, label: "Events", href: "#events" },
  { icon: <BookOpen size={22} />, label: "Bible Study", href: "#biblestudy" },
  { icon: <Users size={22} />, label: "Resources", href: "#resources" },
  { icon: <Info size={22} />, label: "About Us", href: "#about" },
];

/* ─── Upcoming Events ─── */
const upcomingEvents = [
  {
    title: "Youth Worship Night",
    time: "Every Saturday | 6:30 PM",
    desc: "An evening of powerful worship, prayer, and the Word for all youth.",
    icon: "🎵",
    bgColor: "#e8ecf8",
  },
  {
    title: "Friday Bible Study",
    time: "Every Friday | 7:00 PM",
    desc: "Deep dive into God's Word with discussion and fellowship.",
    icon: "📖",
    bgColor: "#fef3e2",
  },
  {
    title: "Youth Sports Day",
    time: "Last Saturday of Month | 3:00 PM",
    desc: "Cricket, football, and team games bringing youth together.",
    icon: "⚽",
    bgColor: "#e8f4e8",
  },
  {
    title: "Monthly Outreach",
    time: "First Sunday of Month | 2:00 PM",
    desc: "Serving our community with love through various outreach activities.",
    icon: "🤝",
    bgColor: "#fde8e8",
  },
];

/* ─── About Cards ─── */
const aboutCards = [
  {
    icon: "🎯",
    title: "Our Vision",
    desc: "To raise a generation of young people who are bold in faith, rooted in God's Word, and empowered to impact the world for Christ.",
    bgColor: "#e8ecf8",
  },
  {
    icon: "💪",
    title: "Our Mission",
    desc: "Equipping youth to live for Christ through worship, discipleship, fellowship, and service to the community.",
    bgColor: "#fef3e2",
  },
  {
    icon: "🙏",
    title: "Our Values",
    desc: "Faith, integrity, unity, servant leadership, and a passion for God's presence in every area of life.",
    bgColor: "#f0e8f4",
  },
];

export default function YouthMinistryPage() {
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
      {/* ─── Hero Section ─── */}
      <section className="ymHero">
        <div className="ymHeroBg">
          <img
            src="/youth-ministry/hero.png"
            alt="Youth standing together at sunset with cross in background"
          />
        </div>

        <div className="ymHeroContent">
          <p className="ymHeroLabel animate-fadeInUp">Youth Ministry</p>

          <h1 className="ymHeroTitle animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            EMPOWERED<br />
            TO LIVE <span className="ymScript">for Christ</span>
          </h1>

          <p className="ymHeroVerse animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            Let no one look down on your youthfulness,
            but set an example for the believers in speech,
            in conduct, in love, in faith and in purity.
          </p>

          <p className="ymHeroRef animate-fadeInUp" style={{ animationDelay: "0.25s" }}>
            1 Timothy 4:12
          </p>

          <div className="ymLeaderCard animate-fadeInUp" style={{ animationDelay: "0.35s" }}>
            <img
              src="/youth-ministry/leader.png"
              alt="Bro. Daniel Raj - Youth Ministry Leader"
              className="ymLeaderPhoto"
            />
            <div className="ymLeaderInfo">
              <p className="ymLeaderLabel">Youth Ministry Leader</p>
              <h3 className="ymLeaderName">Bro. Daniel Raj</h3>
              <p className="ymLeaderDesc">
                Leading the youth to know Christ and make a difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Quick Navigation Bar ─── */}
      <nav className="ymQuickNav">
        <div className="ymQuickNavInner">
          {quickNavItems.map((item, index) => (
            <a key={index} href={item.href} className="ymQuickNavItem">
              <div className="ymNavIcon">{item.icon}</div>
              <span className="ymNavLabel">{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* ─── Photo Gallery ─── */}
      <section id="photos" className="ymGallery">
        <div className="ymSectionHeader">
          <div className="ymSectionTitleGroup">
            <div className="ymSectionIcon">
              <Camera size={22} />
            </div>
            <h2 className="ymSectionTitle">Photo Gallery</h2>
          </div>
          <button className="ymViewAllBtn" onClick={() => openLightbox(0)}>
            View All Photos
          </button>
        </div>

        <div className="ymPhotoGrid">
          {galleryPhotos.map((photo, index) => (
            <div
              key={index}
              className="ymPhotoCard"
              onClick={() => openLightbox(index)}
            >
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <div className="ymPhotoOverlay">
                <span>{photo.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Support / Fund ─── */}
      <section id="fund" className="ymSupport">
        <div className="ymSupportInner">
          <div className="ymSupportText">
            <h2 className="ymSupportTitle">Support Youth Ministry</h2>
            <p className="ymSupportDesc">
              Your generous giving empowers us to equip the next generation of
              leaders for Christ. Help us fund camps, outreach programs, and
              resources for our youth.
            </p>
            <a href="#" className="ymGiveBtn">
              ❤️ Partner With Us
            </a>
          </div>
          <div className="ymSupportVisual">
            <div className="ymSupportIcon">🙌</div>
          </div>
        </div>
      </section>

      {/* ─── Upcoming Events ─── */}
      <section id="events" className="ymEvents">
        <div className="ymEventsInner">
          <div className="ymSectionHeader">
            <div className="ymSectionTitleGroup">
              <div className="ymSectionIcon">
                <CalendarDays size={22} />
              </div>
              <h2 className="ymSectionTitle">Upcoming Events</h2>
            </div>
            <Link href="/events" className="ymViewAllBtn">
              View All Events
            </Link>
          </div>

          <div className="ymEventsGrid">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="ymEventCard">
                <div
                  className="ymEventIconBox"
                  style={{ backgroundColor: event.bgColor }}
                >
                  <span style={{ fontSize: "28px" }}>{event.icon}</span>
                </div>
                <div className="ymEventInfo">
                  <h4>{event.title}</h4>
                  <p className="ymEventTime">{event.time}</p>
                  <p className="ymEventDesc">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bible Verse ─── */}
      <section id="resources" className="ymVerse">
        <div className="ymVerseInner">
          <p className="ymVerseQuote">
            &ldquo;Don&apos;t let anyone look down on you because you are young,
            but set an example for the believers in speech, in conduct,
            in love, in faith and in purity.&rdquo;
          </p>
          <p className="ymVerseRef">— 1 Timothy 4:12</p>
        </div>
      </section>

      {/* ─── About Youth Ministry ─── */}
      <section id="about" className="ymAbout">
        <div className="ymSectionHeader" style={{ justifyContent: "center" }}>
          <div className="ymSectionTitleGroup">
            <div className="ymSectionIcon">
              <Info size={22} />
            </div>
            <h2 className="ymSectionTitle">About Youth Ministry</h2>
          </div>
        </div>

        <div className="ymAboutGrid">
          {aboutCards.map((card, index) => (
            <div key={index} className="ymAboutCard">
              <div
                className="ymAboutCardIcon"
                style={{ backgroundColor: card.bgColor }}
              >
                <span>{card.icon}</span>
              </div>
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Lightbox ─── */}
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
