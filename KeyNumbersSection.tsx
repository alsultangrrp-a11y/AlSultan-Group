'use client';

import React, { useEffect, useRef, useState } from 'react';

interface StatItem {
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  delay: number;
  icon: React.ReactNode;
}

const ClockIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 9h18" />
    <path d="M3 15h18" />
    <path d="M9 3v18" />
    <path d="M15 3v18" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const stats: StatItem[] = [
  { prefix: '+', value: 20, suffix: '', label: 'Years of Excellence', delay: 0, icon: <ClockIcon /> },
  { prefix: '+', value: 5000, suffix: '', label: 'Projects Delivered', delay: 150, icon: <BuildingIcon /> },
  { prefix: '', value: 6, suffix: '', label: 'Countries of Origin', delay: 300, icon: <GlobeIcon /> },
  { prefix: '', value: 100, suffix: '%', label: 'Quality Guaranteed', delay: 450, icon: <ShieldIcon /> },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatCard({ stat, isVisible }: { stat: StatItem; isVisible: boolean }) {
  const [started, setStarted] = useState(false);
  const count = useCountUp(stat.value, 2200, started);

  useEffect(() => {
    if (isVisible && !started) {
      const timer = setTimeout(() => setStarted(true), stat.delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, started, stat.delay]);

  return (
    <div
      className="key-numbers-card group relative flex flex-col items-center justify-center text-center px-8 py-16 border border-white/8 cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${stat.delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${stat.delay}ms`,
      }}>
      {/* Gold corner accents */}
      <span className="absolute top-0 left-0 w-7 h-7 border-t border-l border-gold/0 group-hover:border-gold/50 transition-all duration-500 pointer-events-none" />
      <span className="absolute top-0 right-0 w-7 h-7 border-t border-r border-gold/0 group-hover:border-gold/50 transition-all duration-500 pointer-events-none" />
      <span className="absolute bottom-0 left-0 w-7 h-7 border-b border-l border-gold/0 group-hover:border-gold/50 transition-all duration-500 pointer-events-none" />
      <span className="absolute bottom-0 right-0 w-7 h-7 border-b border-r border-gold/0 group-hover:border-gold/50 transition-all duration-500 pointer-events-none" />

      {/* Background glow on hover */}
      <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-all duration-500 pointer-events-none" />

      {/* Icon */}
      <div
        className="relative z-10 mb-6 text-white/30 group-hover:text-gold/70 transition-colors duration-500"
        style={{ lineHeight: 1 }}>
        {stat.icon}
      </div>

      {/* Number */}
      <div
        className="font-serif relative z-10 mb-5 leading-none group-hover:text-gold transition-colors duration-500"
        style={{
          fontSize: 'clamp(3.8rem, 6.5vw, 6rem)',
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '-0.025em',
        }}>
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </div>

      {/* Gold divider */}
      <div
        className="relative z-10 mb-5 h-px bg-gold/35 group-hover:bg-gold transition-all duration-500"
        style={{ width: '3rem' }}
      />

      {/* Label */}
      <p
        className="relative z-10 text-white/50 group-hover:text-white/85 transition-colors duration-500 uppercase tracking-widest"
        style={{ fontSize: '0.7rem', letterSpacing: '0.2em', fontWeight: 400 }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function KeyNumbersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 lg:py-40 relative overflow-hidden"
      style={{ background: '#0A0A0A' }}>
      {/* Gold gradient borders */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, #C9A84C 60%, transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 40%, #C9A84C 60%, transparent)' }} />

      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        {/* Section header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
          }}>
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="gold-rule-solid" style={{ width: '2.5rem' }} />
            <span
              className="text-white/45 uppercase font-medium text-xs"
              style={{ letterSpacing: '0.26em' }}>
              Our Achievements
            </span>
            <div className="gold-rule-solid" style={{ width: '2.5rem' }} />
          </div>
          <h2
            className="font-serif text-white"
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              fontWeight: 300,
              letterSpacing: '-0.015em',
              lineHeight: 1.05,
            }}>
            Key{' '}
            <span className="italic" style={{ color: '#C9A84C' }}>
              Numbers
            </span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
