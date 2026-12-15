'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface ParquetTab {
  id: string;
  flag: string;
  label: string;
  shortLabel: string;
  tagline: string;
  image: string;
  alt: string;
  finish: string;
  size: string;
  accentColor: string;
}

const parquetTabs: ParquetTab[] = [
  {
    id: 'spanish',
    flag: '🇪🇸',
    label: 'Spanish',
    shortLabel: 'ES',
    tagline: 'Warm oak tones with elegant natural grain textures',
    image: '/assets/images/Abea-miel-20x120-living-sanstapis-600x600-1778052381432.jpg',
    alt: 'Spanish wood-look porcelain tile in warm oak tones',
    finish: 'Matte Natural',
    size: '20 × 120 cm',
    accentColor: '#B8860B',
  },
  {
    id: 'italian',
    flag: '🇮🇹',
    label: 'Italian',
    shortLabel: 'IT',
    tagline: 'Refined wood finishes with modern Italian aesthetics',
    image: '/assets/images/parquet_herringbone_light_oak_villa.png',
    alt: 'Italian wood-look porcelain tile in herringbone pattern',
    finish: 'Polished Light Oak',
    size: '30 × 120 cm',
    accentColor: '#6B5B45',
  },
  {
    id: 'indian',
    flag: '🇮🇳',
    label: 'Indian',
    shortLabel: 'IN',
    tagline: 'Rich textures with vibrant wood character',
    image: '/assets/images/parquet_chevron_walnut_penthouse.png',
    alt: 'Indian wood-look porcelain tile with rich grain',
    finish: 'Brushed Satin',
    size: '60 × 120 cm',
    accentColor: '#8B4513',
  },
  {
    id: 'egyptian',
    flag: '🇪🇬',
    label: 'Egyptian',
    shortLabel: 'EG',
    tagline: 'Durable porcelain with timeless desert warmth',
    image: '/assets/images/parquet_straight_oak_office.png',
    alt: 'Egyptian wood-look porcelain tile in straight plank layout',
    finish: 'Natural Matte',
    size: '15 × 120 cm',
    accentColor: '#8B7355',
  },
];

export default function PorcelainParquetSection() {
  const [activeTab, setActiveTab] = useState('spanish');

  const active = parquetTabs.find((t) => t.id === activeTab)!;

  return (
    <section className="py-10 lg:py-14 bg-[#F9F7F4] border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Left-Aligned Editorial Headline Block */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          {/* LEFT: Primary Headline Focus */}
          <div className="flex flex-col items-start gap-3 max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-stone-400" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-stone-400 font-medium">
                Parquet Porcelain
              </span>
            </div>
            <h2
              className="text-stone-900 font-light text-left"
              style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontFamily: 'Georgia, serif', lineHeight: 1.2, letterSpacing: '-0.01em' }}
            >
              Wood-Look Elegance,{' '}
              <span style={{ fontStyle: 'italic', color: '#8B7355' }}>Porcelain Strength</span>
            </h2>
            <p className="text-stone-500 font-light text-left" style={{ fontSize: '0.875rem', lineHeight: 1.7, maxWidth: '44ch' }}>
              Premium wood-effect porcelain tiles from Spain, Italy, India &amp; Egypt — combining natural warmth with architectural durability.
            </p>
          </div>

          {/* RIGHT: Supporting secondary label */}
          <div className="hidden lg:flex flex-col items-end gap-1 shrink-0">
            <span className="text-[9px] uppercase tracking-[0.22em] text-stone-400">Collections</span>
            <p className="text-stone-300 text-[11px] tracking-wider">Spanish · Italian · Indian · Egyptian</p>
          </div>
        </div>

        {/* Main Compact Module */}
        <div className="bg-white border border-stone-100 overflow-hidden">
          <div className="flex flex-col lg:flex-row">

            {/* Left: Tab Navigation */}
            <div className="flex lg:flex-col border-b lg:border-b-0 lg:border-r border-stone-100 bg-[#FAFAF9] lg:w-40 xl:w-48 shrink-0">
              {parquetTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-4 py-3 lg:py-4 text-left transition-all duration-200 relative group flex-1 lg:flex-none"
                  style={{
                    background: activeTab === tab.id ? 'white' : 'transparent',
                    borderBottom: activeTab === tab.id ? `2px solid ${tab.accentColor}` : '2px solid transparent',
                  }}
                >
                  {/* Active indicator for desktop */}
                  <div
                    className="hidden lg:block absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-200"
                    style={{ background: activeTab === tab.id ? tab.accentColor : 'transparent' }}
                  />
                  <span className="text-base leading-none">{tab.flag}</span>
                  <span
                    className="text-[11px] font-medium uppercase tracking-wider transition-colors duration-200 hidden sm:block"
                    style={{ color: activeTab === tab.id ? '#1c1917' : '#a8a29e' }}
                  >
                    {tab.label}
                  </span>
                  <span
                    className="text-[10px] font-medium uppercase tracking-wider transition-colors duration-200 sm:hidden"
                    style={{ color: activeTab === tab.id ? '#1c1917' : '#a8a29e' }}
                  >
                    {tab.shortLabel}
                  </span>
                </button>
              ))}
            </div>

            {/* Right: Content Panel */}
            <div className="flex flex-col sm:flex-row flex-1 min-h-0">

              {/* Image */}
              <div className="relative w-full sm:w-56 lg:w-64 xl:w-72 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-stone-100">
                {parquetTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{ opacity: activeTab === tab.id ? 1 : 0, pointerEvents: activeTab === tab.id ? 'auto' : 'none' }}
                  >
                    <AppImage
                      src={tab.image}
                      alt={tab.alt}
                      fill={false}
                      width={400}
                      height={320}
                      className="w-full h-full object-cover"
                    />
                    {/* Finish badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className="text-[9px] uppercase tracking-widest bg-white/90 text-stone-700 px-2 py-0.5 font-medium">
                        {tab.finish}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Info */}
              <div className="flex flex-col justify-between p-5 lg:p-6 flex-1">
                {parquetTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className="transition-all duration-400 absolute-content"
                    style={{
                      opacity: activeTab === tab.id ? 1 : 0,
                      transform: activeTab === tab.id ? 'translateY(0)' : 'translateY(6px)',
                      transition: 'opacity 0.4s ease, transform 0.4s ease',
                      display: activeTab === tab.id ? 'flex' : 'none',
                      flexDirection: 'column',
                      gap: '1rem',
                      height: '100%',
                    }}
                  >
                    {/* Origin label */}
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{tab.flag}</span>
                      <div>
                        <p
                          className="text-stone-900 font-light"
                          style={{ fontSize: '1.0625rem', fontFamily: 'Georgia, serif' }}
                        >
                          {tab.label} Collection
                        </p>
                        <p className="text-stone-400 text-[11px] uppercase tracking-widest mt-0.5">
                          Parquet Porcelain
                        </p>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="w-8 h-px" style={{ background: tab.accentColor }} />

                    {/* Tagline */}
                    <p className="text-stone-500 font-light leading-relaxed" style={{ fontSize: '0.875rem', maxWidth: '40ch' }}>
                      {tab.tagline}
                    </p>

                    {/* Size + finish tags */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      <span className="text-[10px] uppercase tracking-wider border border-stone-200 text-stone-600 px-2.5 py-1">
                        15 × 120 cm
                      </span>
                      <span className="text-[10px] uppercase tracking-wider border border-stone-200 text-stone-600 px-2.5 py-1">
                        20 × 120 cm
                      </span>
                      <span className="text-[10px] uppercase tracking-wider border border-stone-200 text-stone-600 px-2.5 py-1">
                        30 × 120 cm
                      </span>
                      <span className="text-[10px] uppercase tracking-wider border border-stone-200 text-stone-600 px-2.5 py-1">
                        60 × 120 cm
                      </span>
                      <span
                        className="text-[10px] uppercase tracking-wider px-2.5 py-1 font-medium"
                        style={{ background: tab.accentColor + '15', color: tab.accentColor, border: `1px solid ${tab.accentColor}40` }}
                      >
                        {tab.finish}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Bottom micro caption */}
        <div className="mt-4 flex items-center gap-4" style={{ opacity: 0.55 }}>
          <div className="flex-1 h-px bg-stone-300/50" />
          <p className="text-stone-400 text-[9px] uppercase tracking-[0.22em] whitespace-nowrap">
            Spanish · Italian · Indian · Egyptian &nbsp;·&nbsp; 15×120 &nbsp;·&nbsp; 20×120 &nbsp;·&nbsp; 30×120 &nbsp;·&nbsp; 60×120
          </p>
          <div className="flex-1 h-px bg-stone-300/50" />
        </div>

      </div>
    </section>
  );
}
