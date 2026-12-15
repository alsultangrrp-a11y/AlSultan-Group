'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const stats = [
  {
    value: 20,
    suffix: '+',
    label: 'Years of Excellence',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    value: 5000,
    suffix: '+',
    label: 'Projects Delivered',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="2" y="7" width="20" height="14" rx="1" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
  {
    value: 6,
    suffix: '',
    label: 'Countries of Origin',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    value: 100,
    suffix: '%',
    label: 'Quality Guaranteed',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
];

function useCountUp(target: number, duration: number = 1800, start: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatCard({ stat, animate }: { stat: typeof stats[0]; animate: boolean }) {
  const count = useCountUp(stat.value, stat.value >= 1000 ? 2000 : 1600, animate);
  return (
    <div className="group flex flex-col items-center text-center px-6 py-10 bg-white border border-[#E8E0D0] hover:border-[#C9A84C]/50 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(201,168,76,0.12)]">
      {/* Icon */}
      <div className="text-[#C9A84C]/70 group-hover:text-[#C9A84C] transition-colors duration-400 mb-5">
        {stat.icon}
      </div>
      {/* Number */}
      <div
        className="font-serif text-[#0A0A0A] group-hover:text-[#C9A84C] transition-colors duration-400 leading-none mb-3"
        style={{ fontSize: 'clamp(2.6rem, 4.5vw, 3.8rem)', fontWeight: 700, letterSpacing: '-0.03em' }}>
        {count.toLocaleString()}{stat.suffix}
      </div>
      {/* Divider */}
      <div className="w-8 h-px bg-[#C9A84C]/40 group-hover:bg-[#C9A84C] group-hover:w-12 transition-all duration-400 mb-3" />
      {/* Label */}
      <span
        className="text-[#6B6B6B] uppercase font-medium tracking-widest"
        style={{ fontSize: '0.68rem', letterSpacing: '0.2em' }}>
        {stat.label}
      </span>
    </div>
  );
}

export default function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-28 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-20 animate-on-scroll">
          <div className="gold-rule-solid w-10" />
          <span
            className="text-xs uppercase text-muted-foreground font-medium"
            style={{ letterSpacing: '0.26em' }}>
            About Al Sultan Group
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-center">

          {/* Left: Image */}
          <div className="lg:col-span-5 animate-on-scroll">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden"
                style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.08)' }}>
                <AppImage
                  src="/assets/images/WhatsApp_Image_2026-04-30_at_11.40.54_AM__1_-1777913181790.jpeg"
                  alt="Bright luxury showroom interior with large porcelain floor tiles, natural daylight from large windows, minimal elegant furniture and neutral tones"
                  fill={false}
                  width={900}
                  height={1125}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              {/* Gold accent borders */}
              <div className="absolute -bottom-5 -right-5 w-36 h-36 border border-gold/35 pointer-events-none" />
              <div className="absolute -top-5 -left-5 w-24 h-24 border border-gold/18 pointer-events-none" />
              {/* Gold dot accent */}
              <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-gold/60 pointer-events-none" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="animate-on-scroll delay-100">
              <h2
                className="font-serif mb-8"
                style={{
                  fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)',
                  lineHeight: 1.02,
                  fontWeight: 300,
                  letterSpacing: '-0.015em',
                  color: '#0A0A0A',
                }}>
                A Legacy Built on{' '}
                <span className="italic" style={{ color: '#C9A84C' }}>
                  Precision.
                </span>
              </h2>

              <div className="gold-rule w-56 mb-10" />

              <p
                className="text-muted-foreground leading-relaxed mb-5"
                style={{ fontSize: '1.05rem', fontWeight: 300, maxWidth: '50ch', lineHeight: 1.85 }}>
                Al Sultan Group is the UAE&rsquo;s trusted name in premium surfaces.
                We source the finest porcelain from Spain, Italy, India, and Egypt —
                bringing world-class quality to villas, developments, and landmark
                interiors across the Emirates.
              </p>

              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontSize: '1.05rem', fontWeight: 300, maxWidth: '50ch', lineHeight: 1.85 }}>
                From marble staircases to bespoke bathroom suites, every product
                we supply is selected with a single standard: the finest.
                Our showroom in Al Ain stands as a testament to that commitment.
              </p>
            </div>

            {/* Stats grid */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 gap-3 animate-on-scroll delay-200">
              {stats.map((stat, i) => (
                <StatCard key={i} stat={stat} animate={animate} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}