'use client';

import React, { useEffect, useRef, useState } from 'react';

const strengths = [
  {
    id: 1,
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <rect x="4" y="24" width="8" height="12" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="16" width="8" height="20" stroke="currentColor" strokeWidth="1.5" />
        <rect x="28" y="8" width="8" height="28" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 20L18 12L30 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: 'Large-Scale Execution',
    description:
      'From 3,000-villa national housing projects to major retail malls — we deliver at any scale without compromise.',
  },
  {
    id: 2,
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <circle cx="20" cy="14" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 10l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: 'Trusted by Major Developers',
    description:
      'Government authorities, luxury developers, and international hospitality brands rely on us across all seven Emirates.',
  },
  {
    id: 3,
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <rect x="4" y="4" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="4" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="4" y="22" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="22" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    label: 'Multi-Sector Expertise',
    description:
      'Residential, commercial, hospitality, healthcare, and education — premium materials tailored to every sector.',
  },
  {
    id: 4,
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="20" cy="20" rx="6" ry="14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 20h28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 13h24M8 27h24" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    label: 'Premium International Sourcing',
    description:
      'Italian, Spanish, and global-standard materials ensuring the highest quality for every project phase.',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function StrengthCard({
  strength,
  index,
  parentVisible,
}: {
  strength: (typeof strengths)[0];
  index: number;
  parentVisible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const delay = 0.15 + index * 0.12;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: parentVisible ? 1 : 0,
        transform: parentVisible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
      className="relative group flex flex-col gap-5 p-8 border border-white/8 bg-white/[0.02] overflow-hidden cursor-default"
    >
      {/* Hover fill */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.06) 0%, transparent 70%)',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Top-left corner accent */}
      <span
        className="absolute top-0 left-0 w-6 h-6 border-t border-l transition-all duration-400"
        style={{ borderColor: hovered ? '#C9A84C' : 'rgba(255,255,255,0.1)' }}
      />
      {/* Bottom-right corner accent */}
      <span
        className="absolute bottom-0 right-0 w-6 h-6 border-b border-r transition-all duration-400"
        style={{ borderColor: hovered ? '#C9A84C' : 'rgba(255,255,255,0.1)' }}
      />

      {/* Icon */}
      <div
        className="transition-colors duration-300"
        style={{ color: hovered ? '#C9A84C' : 'rgba(255,255,255,0.35)' }}
      >
        {strength.icon}
      </div>

      {/* Divider */}
      <div
        className="w-8 h-px transition-colors duration-300"
        style={{ backgroundColor: hovered ? '#C9A84C' : 'rgba(255,255,255,0.12)' }}
      />

      {/* Label */}
      <h4
        className="text-sm font-semibold uppercase tracking-[0.18em] leading-snug transition-colors duration-300"
        style={{ color: hovered ? '#ffffff' : 'rgba(255,255,255,0.85)' }}
      >
        {strength.label}
      </h4>

      {/* Description */}
      <p
        className="text-sm font-light leading-relaxed"
        style={{ color: 'rgba(255,255,255,0.45)' }}
      >
        {strength.description}
      </p>
    </div>
  );
}

export default function OurExperienceSection() {
  const { ref: headerRef, visible: headerVisible } = useInView(0.2);
  const { ref: textRef, visible: textVisible } = useInView(0.15);
  const { ref: cardsRef, visible: cardsVisible } = useInView(0.1);

  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* Subtle architectural background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-28 lg:py-36">

        {/* ── Section Header ── */}
        <div
          ref={headerRef}
          className="mb-20"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.75s cubic-bezier(0.22,1,0.36,1), transform 0.75s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-7">
            <div className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.3em] uppercase">
              Our Experience
            </span>
          </div>

          {/* Main heading */}
          <h2
            className="font-light text-white leading-tight mb-5"
            style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', letterSpacing: '-0.01em' }}
          >
            Trusted by the UAE's Most{' '}
            <span style={{ color: '#C9A84C', fontStyle: 'italic' }}>Ambitious Developers</span>
          </h2>

          {/* Gold rule */}
          <div className="w-16 h-px bg-[#C9A84C] mt-8" />
        </div>

        {/* ── Body Text + Stats ── */}
        <div
          ref={textRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24"
          style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.75s cubic-bezier(0.22,1,0.36,1) 0.1s, transform 0.75s cubic-bezier(0.22,1,0.36,1) 0.1s',
          }}
        >
          {/* Paragraphs */}
          <div className="lg:col-span-7 space-y-6">
            <p
              className="font-light leading-[1.85] text-base sm:text-lg"
              style={{ color: 'rgba(255,255,255,0.65)' }}
            >
              For over 20 years, Al Sultan Group has been the trusted partner for the UAE's most
              ambitious construction and development projects. From landmark commercial destinations
              to exclusive private residences, we deliver premium building materials that define
              luxury, durability, and architectural excellence at every scale.
            </p>
            <p
              className="font-light leading-[1.85] text-base sm:text-lg"
              style={{ color: 'rgba(255,255,255,0.65)' }}
            >
              Our portfolio spans all seven Emirates, encompassing residential towers, five-star
              hotels, world-class healthcare facilities, and prestigious educational institutions —
              each project a testament to our commitment to quality, consistency, and on-time
              delivery.
            </p>
          </div>

          {/* Stats column */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-8 lg:pl-8 lg:border-l lg:border-white/8">
            {[
              { value: '+20', label: 'Years of Excellence' },
              { value: '7', label: 'Emirates Covered' },
              { value: '+5000', label: 'Projects Delivered' },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-6"
                style={{
                  opacity: textVisible ? 1 : 0,
                  transform: textVisible ? 'translateX(0)' : 'translateX(20px)',
                  transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${0.2 + i * 0.1}s, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${0.2 + i * 0.1}s`,
                }}
              >
                <div
                  className="text-4xl font-light"
                  style={{ color: '#C9A84C', letterSpacing: '-0.02em', minWidth: '4rem' }}
                >
                  {stat.value}
                </div>
                <div>
                  <div className="w-6 h-px bg-[#C9A84C]/50 mb-2" />
                  <div
                    className="text-xs uppercase tracking-[0.2em] font-medium"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Strength Cards ── */}
        <div ref={cardsRef}>
          {/* Cards label */}
          <div
            className="flex items-center gap-4 mb-10"
            style={{
              opacity: cardsVisible ? 1 : 0,
              transition: 'opacity 0.6s ease 0.05s',
            }}
          >
            <span
              className="text-xs font-semibold uppercase tracking-[0.28em]"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Key Strengths
            </span>
            <div className="h-px flex-1 bg-white/6" />
          </div>

          {/* Asymmetric bento grid: 2 wide + 2 narrow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
            {strengths.map((strength, index) => (
              <StrengthCard
                key={strength.id}
                strength={strength}
                index={index}
                parentVisible={cardsVisible}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
    </section>
  );
}
