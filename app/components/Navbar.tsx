
'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handlePlanVisit = () => {
    const footerElement = document.querySelector('footer');
    if (footerElement) {
      footerElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/contact';
    }
  };

  return (
    <nav>
    
  
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topContent}>
          <div className={styles.serviceText}>
            ✝ Sunday Worship Service: 9:00 AM & 6:00 PM |
            <span className={styles.tamilText}>
              {" "}
              அனைவரும் அன்புடன் வரவேற்கப்படுகிறார்கள்!
            </span>
          </div>

          <div className={styles.topRight}>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.facebook} aria-label="Facebook">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className={styles.youtube} aria-label="YouTube">
                <FaYoutube size={14} />
              </a>
              <a href="#" className={styles.instagram} aria-label="Instagram">
                <FaInstagram size={14} />
              </a>
            </div>

            <div className={styles.languageSwitch}>
              <button className={styles.activeLang}>தமிழ்</button>
              <button>English</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.logoSection}>
          <Image
            src="/logo.png"
            alt="IPC Church Mukilankarai Centre - Chithirancode Logo"
            width={120}
            height={120}
            className={styles.logoImg}
            priority
          />
        </div>

        {/* Hamburger Menu Button - Mobile */}
        <button
          className={styles.hamburger}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Menu - Desktop */}
        <ul className={styles.menu}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About Us</Link></li>
          <li><Link href="/branches">Branches</Link></li>
          <li><Link href="/ministries">Ministries</Link></li>
          <li><Link href="/sermons">Sermons</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
          <li><Link href="/offering">Give / காணிக்கை</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
        </ul>

        <div className={styles.desktopActions}>
          <Link href="/offering" className={styles.visitBtn} style={{ background: '#78350f', color: '#ffffff' }}>
            Give Online
          </Link>
          {isScrolled && (
            <button onClick={handlePlanVisit} className={styles.visitBtn} style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
              Plan Your Visit
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileMenuList}>
            <li><Link href="/" onClick={closeMenu}>Home</Link></li>
            <li><Link href="/about" onClick={closeMenu}>About Us</Link></li>
            <li><Link href="/branches" onClick={closeMenu}>Branches</Link></li>
            <li><Link href="/ministries" onClick={closeMenu}>Ministries</Link></li>
            <li><Link href="/sermons" onClick={closeMenu}>Sermons</Link></li>
            <li><Link href="/events" onClick={closeMenu}>Events</Link></li>
            <li><Link href="/gallery" onClick={closeMenu}>Gallery</Link></li>
            <li><Link href="/offering" onClick={closeMenu}>Give / காணிக்கை</Link></li>
            <li><Link href="/contact" onClick={closeMenu}>Contact Us</Link></li>
            <li className={styles.mobileCta}>
              <Link href="/offering" onClick={closeMenu} className={styles.mobileVisitBtn} style={{ background: '#78350f', color: '#ffffff', display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                Give Online / காணிக்கை
              </Link>
              {isScrolled && (
                <button onClick={() => { closeMenu(); handlePlanVisit(); }} className={styles.mobileVisitBtn}>
                  Plan Your Visit
                </button>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
    
