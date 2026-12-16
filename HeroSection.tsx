'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 0.75;

    const handleCanPlay = () => {
      setIsLoaded(true);
      video.play().catch(() => {});
    };

    video.addEventListener('canplay', handleCanPlay);
    if (video.readyState >= 3) handleCanPlay();

    return () => video.removeEventListener('canplay', handleCanPlay);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setContentVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.35;

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100svh', minHeight: '640px' }}
    >
      {/* ── VIDEO BACKGROUND with parallax ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${parallaxOffset}px) scale(1.08)`,
          transformOrigin: 'center top',
          willChange: 'transform',
        }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'brightness(0.78) contrast(1.12) saturate(1.18) hue-rotate(-3deg)',
            transition: 'opacity 1.4s ease',
            opacity: isLoaded ? 1 : 0,
          }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/images/Ambiente-BOTICELLI-1777988884906.jpg"
        >
          <source src="/assets/videos/showroom.mp4" type="video/mp4" />
          <source src="/assets/videos/showroom.webm" type="video/webm" />
        </video>

        {/* Fallback image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/assets/images/Ambiente-BOTICELLI-1777988884906.jpg')`,
            opacity: isLoaded ? 0 : 1,
            transition: 'opacity 1.4s ease',
          }}
        />
      </div>

      {/* ── CINEMATIC OVERLAY LAYERS ── */}
      {/* Primary dark gradient */}
      <div className="absolute inset-0 z-1" style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.52) 35%, rgba(0,0,0,0.28) 65%, rgba(0,0,0,0.42) 100%)'
      }} />
      {/* Side vignette */}
      <div className="absolute inset-0 z-1" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)'
      }} />
      {/* Warm gold tint at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-72 z-1" style={{
        background: 'linear-gradient(to top, rgba(180,140,50,0.08) 0%, transparent 100%)'
      }} />
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-40 z-1" style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)'
      }} />

      {/* ── GOLD LETTERBOX ACCENT LINES ── */}
      <div className="absolute top-0 left-0 right-0 h-px z-20"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.7) 25%, rgba(201,168,76,0.7) 75%, transparent 100%)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px z-20"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.45) 25%, rgba(201,168,76,0.45) 75%, transparent 100%)' }} />

      {/* ── CORNER RADIAL GLOWS ── */}
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none z-10 opacity-20"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(201,168,76,0.4) 0%, transparent 65%)' }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none z-10 opacity-12"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(201,168,76,0.28) 0%, transparent 65%)' }} />

      {/* ── HERO CONTENT ── */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 lg:px-16">

        {/* Eyebrow label */}
        <div
          className="flex items-center gap-4 mb-8"
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1s ease 0.15s, transform 1s ease 0.15s',
            animation: contentVisible ? 'floatText 6s ease-in-out infinite 1.5s' : 'none',
          }}
        >
          <div className="h-px w-14" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.9))' }} />
          <span className="text-white/65 text-xs font-medium uppercase" style={{ letterSpacing: '0.32em' }}>
            Premium Construction Materials · UAE
          </span>
          <div className="h-px w-14" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.9), transparent)' }} />
        </div>

        {/* Main Headline */}
        <h1
          className="font-serif text-white mb-6"
          style={{
            fontSize: 'clamp(2.6rem, 6.5vw, 7rem)',
            lineHeight: 1.06,
            letterSpacing: '-0.02em',
            fontWeight: 300,
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(36px)',
            transition: 'opacity 1.1s ease 0.4s, transform 1.1s ease 0.4s',
            animation: contentVisible ? 'floatText 7s ease-in-out infinite 2s' : 'none',
            textShadow: '0 2px 40px rgba(0,0,0,0.5)',
          }}
        >
          Luxury Surfaces.{' '}
          <span className="italic" style={{ color: '#C9A84C', fontWeight: 300 }}>
            Timeless Quality.
          </span>
        </h1>

        {/* Gold divider */}
        <div
          className="mb-8"
          style={{
            width: '90px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.95), transparent)',
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'scaleX(1)' : 'scaleX(0)',
            transition: 'opacity 0.9s ease 0.65s, transform 0.9s ease 0.65s',
          }}
        />

        {/* Subheading */}
        <p
          className="max-w-2xl leading-relaxed mb-12"
          style={{
            fontSize: 'clamp(0.9rem, 1.7vw, 1.12rem)',
            fontWeight: 300,
            letterSpacing: '0.05em',
            lineHeight: 1.9,
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1.1s ease 0.82s, transform 1.1s ease 0.82s',
            animation: contentVisible ? 'floatText 8s ease-in-out infinite 2.5s' : 'none',
            color: '#FFFFFF',
          }}
        >
          Premium porcelain, marble, and sanitary ware solutions for luxury projects across the UAE.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 items-center"
          style={{
            opacity: contentVisible ? 1 : 0,
            transform: contentVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 1.1s ease 1.05s, transform 1.1s ease 1.05s',
          }}
        >
          {/* Primary CTA — gold */}
          <Link
            href="/products"
            className="group inline-flex items-center gap-3 text-xs uppercase font-semibold px-10 py-4 rounded-sm transition-all duration-400"
            style={{
              letterSpacing: '0.22em',
              background: 'linear-gradient(135deg, #b8922e 0%, #e8c96a 45%, #C9A84C 100%)',
              color: '#0a0a0a',
              boxShadow: '0 4px 28px rgba(201,168,76,0.38), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(201,168,76,0.6), inset 0 1px 0 rgba(255,255,255,0.25)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 28px rgba(201,168,76,0.38), inset 0 1px 0 rgba(255,255,255,0.2)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            Explore Collections
            <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>

          {/* Secondary CTA — glass */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-xs uppercase font-medium px-10 py-4 rounded-sm transition-all duration-400"
            style={{
              letterSpacing: '0.22em',
              color: '#ffffff',
              border: '1px solid rgba(201,168,76,0.5)',
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.1)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.8)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.2), inset 0 1px 0 rgba(255,255,255,0.1)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.5)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)';
            }}
          >
            Start Your Project
          </Link>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{
            opacity: contentVisible ? 0.55 : 0,
            transition: 'opacity 1.2s ease 1.6s',
          }}
        >
          <span className="text-white/45 uppercase" style={{ letterSpacing: '0.28em', fontSize: '0.6rem' }}>
            Scroll
          </span>
          <div style={{ position: 'relative', width: '1px', height: '48px' }}>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '1px',
                height: '100%',
                background: 'linear-gradient(to bottom, rgba(201,168,76,0.8), transparent)',
                animation: 'scrollDrop 2.2s ease-in-out infinite',
              }}
            />
          </div>
          {/* Chevron */}
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none" style={{ opacity: 0.5, animation: 'chevronBounce 2.2s ease-in-out infinite' }}>
            <path d="M1 1L6 6L11 1" stroke="rgba(201,168,76,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* ── KEYFRAME ANIMATIONS ── */}
      <style jsx>{`
        @keyframes floatText {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes scrollDrop {
          0% { transform: scaleY(0); transform-origin: top; opacity: 0; }
          30% { transform: scaleY(1); transform-origin: top; opacity: 1; }
          70% { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
        }
        @keyframes chevronBounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(4px); opacity: 0.9; }
        }
      `}</style>
    </section>
  );
}
