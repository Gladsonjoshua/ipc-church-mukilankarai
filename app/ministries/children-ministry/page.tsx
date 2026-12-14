"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Camera,
  Heart,
  Sparkles,
  CalendarDays,
  BookOpen,
  Info,
  ChevronRight,
  ZoomIn,
  Star,
  Cross,
} from "lucide-react";
import Lightbox from "../../components/Lightbox";
import "./children-ministry.css";

/* ─── Photo Gallery Data ─── */
const galleryPhotos = [
  {
    src: "/children-ministry/sunday-school.png",
    title: "Sunday School",
    category: "Sunday School",
  },
  {
    src: "/children-ministry/worship.png",
    title: "Children's Worship",
    category: "Worship",
  },
  {
    src: "/children-ministry/bible-study.png",
    title: "Bible Study",
    category: "Bible Study",
  },
  {
    src: "/children-ministry/outdoor-activity.png",
    title: "Fun Activities",
    category: "Activities",
  },
];

/* ─── Quick Nav Items ─── */
const quickNavItems = [
  { icon: "📸", label: "Photos", color: "#fde8e8", href: "#photos" },
  { icon: "❤️", label: "Fund", color: "#fde8e8", href: "#support" },
  { icon: "🎉", label: "VBS", color: "#fde8e8", href: "#vbs" },
  { icon: "📅", label: "Events", color: "#e8f4e8", href: "#events" },
  { icon: "📖", label: "Resources", color: "#e8ecf4", href: "#resources" },
  { icon: "ℹ️", label: "About Us", color: "#e8f0f4", href: "#about" },
];

/* ─── Upcoming Events Data ─── */
const upcomingEvents = [
  {
    title: "Sunday School",
    time: "Every Sunday | 9:30 AM",
    desc: "Join us for a wonderful time of learning God's Word and fun activities.",
    icon: "📖",
    bgColor: "#fef3e2",
  },
  {
    title: "Children's Fellowship",
    time: "Every Friday | 5:00 PM",
    desc: "Fellowship, games, worship and snacks for all children.",
    icon: "📅",
    bgColor: "#e8f4fd",
  },
];

/* ─── About Cards ─── */
const aboutCards = [
  {
    icon: "🎯",
    title: "Our Mission",
    desc: "To lead children to grow in the love and knowledge of Jesus Christ through worship, fellowship and fun.",
    bgColor: "#fef3e2",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Our Team",
    desc: "Dedicated teachers and volunteers passionate about nurturing the next generation in faith.",
    bgColor: "#e8f4fd",
  },
  {
    icon: "🙏",
    title: "Our Values",
    desc: "Faith, love, joy, kindness, and service – building a foundation that lasts a lifetime.",
    bgColor: "#f0e8f4",
  },
];

export default function ChildrenMinistryPage() {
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
      {/* ─── Breadcrumb ─── */}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span className="separator">&gt;</span>
        <Link href="/ministries">Ministries</Link>
        <span className="separator">&gt;</span>
        <span className="current">Children&apos;s Ministry</span>
      </nav>

      {/* ─── Hero Section ─── */}
      <section className="heroSection">
        {/* Floating decorations */}
        <span className="floatingHeart" style={{ top: "15%", left: "8%" }}>
          💖
        </span>
        <span className="floatingStar" style={{ top: "25%", left: "35%" }}>
          ⭐
        </span>
        <span className="floatingHeart" style={{ top: "60%", left: "42%" }}>
          💗
        </span>
        <span className="floatingStar" style={{ top: "12%", right: "15%" }}>
          ✨
        </span>
        <span className="floatingCross" style={{ top: "8%", right: "8%" }}>
          ✝
        </span>

        <div className="heroContent">
          <div className="heroText">
            <h1 className="heroTitle animate-fadeInUp">
              <span className="line1">CHILDREN&apos;S</span>
              <span className="line2">MINISTRY</span>
            </h1>
            <p className="heroDescription animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
              Leading children to grow in the love and knowledge of Jesus Christ
              through worship, fellowship and fun.
            </p>
          </div>
          <div className="heroImage animate-scaleUp" style={{ animationDelay: "0.3s" }}>
            <Image
              src="/children-ministry/hero.png"
              alt="Children's Ministry - Happy kids reading Bible together"
              width={560}
              height={380}
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* ─── Quick Navigation ─── */}
      <div className="quickNav animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
        {quickNavItems.map((item, index) => (
          <a key={index} href={item.href} className="quickNavItem">
            <div
              className="quickNavIcon"
              style={{ backgroundColor: item.color }}
            >
              {item.icon}
            </div>
            <span className="quickNavLabel">{item.label}</span>
          </a>
        ))}
      </div>

      {/* ─── Ministry Leader ─── */}
      <section className="leaderSection">
        <div className="leaderContainer">
          <div className="sectionHeader" style={{ justifyContent: "center", marginBottom: "32px" }}>
            <div className="sectionTitleGroup">
              <span className="sectionIcon">👨‍🏫</span>
              <h2 className="sectionTitle">Ministry Leader</h2>
            </div>
          </div>

          <div className="leaderCard">
            <div className="leaderImageWrapper">
              <img
                src="/paster2.jpeg"
                alt="PR. Eliyatha Darling Dhas - Children's Ministry Leader"
                className="leaderPhoto"
              />
              <span className="leaderOnlineDot" />
            </div>
            <div className="leaderInfo">
              <p className="leaderLabel">Children&apos;s Ministry Leader</p>
              <h3 className="leaderName">PR. Eliyatha Darling Dhas</h3>
              <p className="leaderChurch">IPC Church – Mukilankarai Centre</p>
              <div className="leaderDivider" />
              <p className="leaderQuote">
                &ldquo;Our heart is to see every child know Jesus personally and grow
                in His love. We are committed to nurturing their faith through
                worship, teaching, and joyful fellowship.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Photo Gallery ─── */}
      <section id="photos" className="gallerySection">
        <div className="sectionHeader">
          <div className="sectionTitleGroup">
            <span className="sectionIcon">📸</span>
            <h2 className="sectionTitle">Photo Gallery</h2>
          </div>
          <button className="viewAllBtn" onClick={() => openLightbox(0)}>
            View All Photos
          </button>
        </div>

        <div className="photoGrid">
          {galleryPhotos.map((photo, index) => (
            <div
              key={index}
              className="photoCard"
              onClick={() => openLightbox(index)}
            >
              <img src={photo.src} alt={photo.title} loading="lazy" />
              <div className="photoOverlay">
                <span>{photo.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="carouselDots">
          <button className="dot active" aria-label="Page 1" />
          <button className="dot inactive" aria-label="Page 2" />
          <button className="dot inactive" aria-label="Page 3" />
        </div>
      </section>

      {/* ─── Support / Fund Section ─── */}
      <section id="support" className="supportSection">
        <div className="supportContent">
          <div className="supportText">
            <div className="supportTitleGroup">
              <div className="heartIcon">❤️</div>
              <h2 className="supportTitle">Support Children&apos;s Ministry</h2>
            </div>
            <p className="supportDescription">
              Your generous support helps us nurture the next generation in
              God&apos;s Word and love. Every contribution makes a difference in a
              child&apos;s life.
            </p>
            <a href="#" className="giveBtn">
              ❤️ Give Now
            </a>
          </div>

          <div className="supportImageArea">
            <div className="supportIllustration">
              📦
              <span
                className="floatingRupee"
                style={{ top: "-20px", right: "-16px" }}
              >
                ₹
              </span>
              <span
                className="floatingRupee"
                style={{ bottom: "-12px", left: "-20px", animationDelay: "0.5s" }}
              >
                ₹
              </span>
              <span
                className="floatingHeartSmall"
                style={{ top: "50%", right: "-40px" }}
              >
                💙
              </span>
              <span
                className="floatingHeartSmall"
                style={{ bottom: "-24px", right: "40px", animationDelay: "1s" }}
              >
                ❤️
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── VBS Section ─── */}
      <section id="vbs" className="vbsSection">
        <div className="vbsCard">
          <div className="vbsText">
            <h2 className="vbsTitle">VBS – Vacation Bible School</h2>
            <p className="vbsDescription">
              A fun-filled week of learning, worship, games, and Bible stories.
              Children will explore God&apos;s Word through exciting themes,
              creative crafts, and memorable experiences.
            </p>
            <a href="#" className="learnMoreBtn">
              Learn More <ChevronRight size={16} />
            </a>
          </div>
          <div className="vbsImageArea">
            <Image
              src="/children-ministry/vbs.png"
              alt="Vacation Bible School - Kids doing fun activities"
              width={400}
              height={280}
              style={{ objectFit: "cover", borderRadius: "20px" }}
            />
          </div>
        </div>
      </section>

      {/* ─── Upcoming Events ─── */}
      <section id="events" className="eventsSection">
        <div className="eventsContainer">
          <div className="sectionHeader">
            <div className="sectionTitleGroup">
              <span className="sectionIcon">📅</span>
              <h2 className="sectionTitle">Upcoming Events</h2>
            </div>
            <Link href="/events" className="viewEventsBtn">
              View All Events
            </Link>
          </div>

          <div className="eventsGrid">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="eventCard">
                <div
                  className="eventIconBox"
                  style={{ backgroundColor: event.bgColor }}
                >
                  <span style={{ fontSize: "28px" }}>{event.icon}</span>
                </div>
                <div className="eventInfo">
                  <h4>{event.title}</h4>
                  <p className="eventTime">{event.time}</p>
                  <p className="eventDesc">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bible Verse Quote ─── */}
      <section id="resources" className="verseSection">
        <div className="verseCard">
          <div className="verseIcon">✝️</div>
          <div className="verseText">
            <blockquote>
              &ldquo;Let the little children come to me, and do not hinder them,
              for the kingdom of God belongs to such as these.&rdquo;
            </blockquote>
            <p className="verseReference">— Mark 10:14</p>
          </div>
          <span className="verseHeartFloat">💗</span>
        </div>
      </section>

      {/* ─── About Us Cards ─── */}
      <section id="about" className="aboutSection">
        <div className="sectionHeader" style={{ justifyContent: "center" }}>
          <div className="sectionTitleGroup">
            <span className="sectionIcon">ℹ️</span>
            <h2 className="sectionTitle">About Children&apos;s Ministry</h2>
          </div>
        </div>

        <div className="aboutGrid">
          {aboutCards.map((card, index) => (
            <div key={index} className="aboutCard">
              <div
                className="aboutCardIcon"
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
