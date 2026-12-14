'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, PlayCircle, Sun, MoonStar } from 'lucide-react';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [particles, setParticles] = useState<{
    id: number;
    size: number;
    left: string;
    top: string;
    delay: string;
    duration: string;
    opacity: number;
    drift: number;
  }[]>([]);

  useEffect(() => {
    // Generate particles client-side only to prevent hydration mismatch
    const generated = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 3, // 3px to 7px
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 60 + 20}%`, // middle/lower portion
      delay: `${Math.random() * 10}s`,
      duration: `${Math.random() * 15 + 15}s`, // 15s to 30s
      opacity: Math.random() * 0.3 + 0.15,
      drift: Math.random() * 40 - 20, // horizontal drift
    }));
    setParticles(generated);
  }, []);

  // Flying doves configurations
  const doves = useMemo(() => {
    return [
      { id: 1, delay: '0s', duration: '28s', top: '15%', scale: 0.75, flapSpeed: '0.6s' },
      { id: 2, delay: '7s', duration: '34s', top: '28%', scale: 0.55, flapSpeed: '0.8s' },
      { id: 3, delay: '15s', duration: '24s', top: '8%', scale: 0.9, flapSpeed: '0.5s' },
      { id: 4, delay: '22s', duration: '31s', top: '22%', scale: 0.65, flapSpeed: '0.7s' },
    ];
  }, []);

  // Motion variants for text content
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 50, damping: 15 },
    },
  } as const;

  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-slate-900 text-white pt-24 pb-36">
      
      {/* CSS Styles inside the component for clean scoping */}
      <style jsx global>{`
        /* Celestial Sky Gradient Animation */
        @keyframes skyGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .sky-bg {
          background: linear-gradient(-45deg, #091a33, #122c54, #1a427d, #08162b);
          background-size: 400% 400%;
          animation: skyGradient 15s ease infinite;
        }

        /* Particle Float Animation */
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: var(--max-opacity);
          }
          90% {
            opacity: var(--max-opacity);
          }
          100% {
            transform: translateY(-150px) translateX(var(--drift-x));
            opacity: 0;
          }
        }

        /* Slow horizontal cloud scroll */
        @keyframes scrollCloud {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        /* Flying Dove Animation across the screen */
        @keyframes flyAcross {
          0% {
            transform: translate(-10%, 100%) scale(var(--scale)) rotate(10deg);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translate(110vw, -10%) scale(var(--scale)) rotate(-5deg);
            opacity: 0;
          }
        }

        /* Bird Wing Flapping keyframes */
        @keyframes wingFlapLeft {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(-32deg) translateY(-1px);
          }
        }

        @keyframes wingFlapRight {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(32deg) translateY(-1px);
          }
        }

        /* Reduced Motion Fallbacks */
        @media (prefers-reduced-motion: reduce) {
          .sky-bg {
            animation: none !important;
          }
          .particle-element,
          .cloud-layer,
          .dove-element,
          .left-wing,
          .right-wing {
            animation: none !important;
            display: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND LAYERS */}
      <div className="absolute inset-0 sky-bg z-0 pointer-events-none" />

      {/* Dark readable overlay */}
      <div className="absolute inset-0 bg-blue-950/40 z-0 pointer-events-none" />
      
      {/* Light ray / Radial glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-400/10 via-transparent to-transparent z-0 pointer-events-none" />

      {/* LIGHT PARTICLES */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle-element absolute rounded-full bg-amber-200/40 blur-[1px]"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: p.left,
                top: p.top,
                animation: `floatParticle ${p.duration} linear infinite`,
                animationDelay: p.delay,
                // Passing variables safely to keyframes
                ['--drift-x' as any]: `${p.drift}px`,
                ['--max-opacity' as any]: p.opacity,
              }}
            />
          ))}
        </div>
      )}

      {/* PARALLAX CLOUDS */}
      {!shouldReduceMotion && (
        <div className="absolute inset-x-0 bottom-0 h-44 z-0 pointer-events-none overflow-hidden select-none opacity-20">
          {/* First layer of slow clouds */}
          <div 
            className="cloud-layer absolute bottom-0 w-[200%] h-full bg-repeat-x bg-bottom flex items-end"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M0,288L120,266.7C240,245,480,203,720,202.7C960,203,1200,245,1320,266.7L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")`,
              backgroundSize: '50% 100%',
              animation: 'scrollCloud 180s linear infinite',
            }}
          />
          {/* Second offset layer for depth */}
          <div 
            className="cloud-layer absolute bottom-0 w-[200%] h-36 bg-repeat-x bg-bottom flex items-end opacity-60"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23ffffff' fill-opacity='1' d='M0,224L120,240C240,256,480,288,720,277.3C960,267,1200,213,1320,186.7L1440,160L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")`,
              backgroundSize: '50% 100%',
              animation: 'scrollCloud 110s linear infinite reverse',
            }}
          />
        </div>
      )}

      {/* FLYING DOVES */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {doves.map((d) => (
            <div
              key={d.id}
              className="dove-element absolute w-14 h-14"
              style={{
                top: d.top,
                animation: `flyAcross ${d.duration} linear infinite`,
                animationDelay: d.delay,
                ['--scale' as any]: d.scale,
              }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-white/85">
                {/* Bird body */}
                <path d="M 42 50 Q 50 46, 58 50 Q 50 54, 42 50 Z" fill="currentColor" />
                {/* Left wing */}
                <path 
                  className="left-wing" 
                  d="M 50 48 Q 30 22, 22 32 Q 35 44, 50 48 Z" 
                  fill="currentColor" 
                  style={{
                    transformOrigin: '50px 48px',
                    animation: `wingFlapLeft ${d.flapSpeed} ease-in-out infinite`,
                  }} 
                />
                {/* Right wing */}
                <path 
                  className="right-wing" 
                  d="M 50 48 Q 70 22, 78 32 Q 65 44, 50 48 Z" 
                  fill="currentColor" 
                  style={{
                    transformOrigin: '50px 48px',
                    animation: `wingFlapRight ${d.flapSpeed} ease-in-out infinite`,
                  }} 
                />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* HERO FOREGROUND CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-grow flex items-center justify-center lg:justify-start">
        <motion.div
          className="text-center lg:text-left max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Welcome Tagline */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-amber-300 font-medium text-sm mb-6 select-none">
            <Sun size={15} className="animate-spin-slow text-amber-300" />
            <span>Growing Together in Faith &amp; Grace</span>
          </motion.div>

          <motion.p variants={itemVariants} className="text-3xl md:text-4xl text-amber-500 font-script mb-2 drop-shadow-md">
            Welcome to
          </motion.p>

          <motion.h1 
            variants={itemVariants} 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none drop-shadow-xl font-sans"
          >
            IPC CHURCH
          </motion.h1>

          <motion.h2 
            variants={itemVariants} 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white/90 mt-2 drop-shadow-md tracking-wide"
          >
            MUKILANKARAI CENTRE
          </motion.h2>

          <motion.p 
            variants={itemVariants} 
            className="mt-6 text-2xl sm:text-3xl font-semibold text-blue-100/90 leading-relaxed font-sans"
          >
            இந்திய பெந்தெகொஸ்தே சபை
            <span className="block text-xl sm:text-2xl text-blue-200/80 font-normal mt-1">முகிலங்கரை மையம்</span>
          </motion.p>

          {/* Location details */}
          <motion.div 
            variants={itemVariants} 
            className="flex items-center justify-center lg:justify-start gap-2.5 mt-6 text-base md:text-lg text-white/80"
          >
            <div className="bg-white/15 p-1.5 rounded-full backdrop-blur-sm">
              <MapPin size={18} className="text-amber-400" />
            </div>
            <span>Chithirancode, Kanyakumari District, Tamil Nadu</span>
          </motion.div>

          {/* Scripture Quote */}
          <motion.p 
            variants={itemVariants} 
            className="mt-6 text-lg md:text-xl text-blue-100/75 italic max-w-xl leading-relaxed"
          >
            "For where two or three gather in my name, there am I with them."
            <span className="block text-amber-400 font-bold font-sans not-italic text-sm mt-1.5">
              – Matthew 18:20
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-8"
          >
            <Link href="#worship" className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-amber-500/10 hover:-translate-y-0.5 transition-all duration-300 text-center select-none">
              Join Worship
            </Link>

            <Link href="/sermons" className="w-full sm:w-auto border-2 border-white/30 hover:border-white text-white bg-white/5 hover:bg-white/10 px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all duration-300 select-none">
              <PlayCircle size={20} className="text-amber-400" />
              Watch Sermons
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* SERVICE TIMES CARD AT THE BOTTOM */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-20">
        <motion.div 
          className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 text-slate-900 border border-white/20"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 45 }}
        >
          <div className="grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {/* Morning Service */}
            <div className="flex items-center gap-5 pb-6 md:pb-0">
              <div className="bg-[#163A7D] h-16 w-16 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <Sun className="text-amber-400" size={30} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                  Sunday Morning Service
                </p>
                <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 leading-tight">
                  9:00 AM
                </h3>
                <p className="text-slate-600 text-sm">
                  Worship | Word | Prayer
                </p>
              </div>
            </div>

            {/* Evening Service */}
            <div className="flex items-center gap-5 pt-6 md:pt-0 md:pl-8">
              <div className="bg-[#163A7D] h-16 w-16 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <MoonStar className="text-amber-400" size={30} />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                  Sunday Evening Service
                </p>
                <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 leading-tight">
                  6:00 PM
                </h3>
                <p className="text-slate-600 text-sm">
                  Worship | Word | Fellowship
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
