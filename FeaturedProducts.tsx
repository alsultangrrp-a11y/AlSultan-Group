'use client';

import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

// ─── Scroll Reveal Hook ──────────────────────────────────────────────────────
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

// ─── Arrow Icon ──────────────────────────────────────────────────────────────
function ArrowIcon({ color = '#C9A84C' }: { color?: string }) {
  return (
    <svg width="13" height="9" viewBox="0 0 14 10" fill="none" className="transform group-hover:translate-x-1 transition-transform duration-300">
      <path d="M1 5H13M9 1L13 5L9 9" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Category Card ───────────────────────────────────────────────────────────
interface CategoryCardProps {
  image: string;
  alt: string;
  label: string;
  name: string;
  description: string;
  href: string;
  index?: number;
}

function CategoryCard({ image, alt, label, name, description, href, index = 0 }: CategoryCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      href={href}
      className="group block overflow-hidden bg-white"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.55s ease ${index * 60}ms, transform 0.55s ease ${index * 60}ms`,
        border: '1px solid #EDEAE4',
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
        <AppImage
          src={image}
          alt={alt}
          fill={false}
          width={640}
          height={400}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)' }}
        />
      </div>
      {/* Content */}
      <div className="px-5 py-4">
        <p style={{ fontSize: '9px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#C9A84C', fontWeight: 500, marginBottom: '5px' }}>{label}</p>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#111', letterSpacing: '0.01em', marginBottom: '5px', lineHeight: 1.3 }}>{name}</h4>
            <p style={{ fontSize: '12px', color: '#888', fontWeight: 300, lineHeight: 1.6 }}>{description}</p>
          </div>
          <span className="flex-shrink-0 mt-1 text-[#C9A84C]">
            <ArrowIcon />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

const categories: CategoryCardProps[] = [
  {
    image: '/assets/images/pisa-gold-large-format-porcelain-tile-lifestyle-2-1777883191494.jpg',
    alt: 'Premium porcelain tiles Spanish Italian Indian Egyptian',
    label: 'Category 01',
    name: 'Porcelain',
    description: 'Premium Spanish, Italian, Indian & Egyptian porcelain with modern finishes.',
    href: '/products?section=porcelain',
    index: 0,
  },
  {
    image: '/assets/images/How-to-Create-Bookmatched-Porcelain-Slabs-1778052311392.webp',
    alt: 'Large format porcelain slabs luxury interior',
    label: 'Category 02',
    name: 'Slabs',
    description: 'Large-format bookmatched slabs for luxury walls, floors & statement surfaces.',
    href: '/products?section=porcelain-slabs',
    index: 1,
  },
  {
    image: '/assets/images/parquet_herringbone_light_oak_villa.png',
    alt: 'Parquet wood-look porcelain flooring',
    label: 'Category 03',
    name: 'Parquet',
    description: 'Natural wood warmth with the durability of premium porcelain flooring.',
    href: '/products?section=parquet',
    index: 2,
  },
  {
    image: '/assets/images/sanitary_master_bathroom_villa.png',
    alt: 'Premium sanitary ware bathroom collection',
    label: 'Category 04',
    name: 'Sanitary Ware',
    description: 'Complete bathroom solutions — basins, toilets, showers, bathtubs & fittings.',
    href: '/products?section=sanitary-ware',
    index: 3,
  },
  {
    image: '/assets/images/Curved-Marble-Stairs-with-Luxury-Tile-Accents-1778076367155.jpg',
    alt: 'Marble and granite staircase luxury',
    label: 'Category 05',
    name: 'Marble & Granite for Stairs',
    description: 'Premium natural stone stair applications — every step a refined statement.',
    href: '/products?section=marble-staircases',
    index: 4,
  },
  {
    image: '/assets/images/marble_kitchen_countertop_calacatta_gold.png',
    alt: 'Kitchen and bathroom marble countertops',
    label: 'Category 06',
    name: 'Kitchen & Bathroom Countertops',
    description: 'Luxury marble & stone countertops for residential and commercial spaces.',
    href: '/products?section=countertops',
    index: 5,
  },
];

export default function FeaturedProducts() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.1);

  return (
    <section style={{ background: '#FAFAF8', paddingTop: '5rem', paddingBottom: '5rem', position: 'relative' }}>
      {/* Top rule */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C50, transparent)' }} />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.65s ease, transform 0.65s ease',
          }}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div style={{ width: '28px', height: '1px', background: '#C9A84C' }} />
              <span style={{ fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C9A84C', fontWeight: 500 }}>
                Product Collections
              </span>
            </div>
            <h2 className="font-serif" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.8rem)', fontWeight: 300, color: '#111', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Architectural Product{' '}
              <em style={{ fontStyle: 'italic', color: '#C9A84C' }}>Overview</em>
            </h2>
            <p style={{ fontSize: '13px', color: '#888', fontWeight: 300, lineHeight: 1.7, marginTop: '10px', maxWidth: '480px' }}>
              A curated summary of our complete product divisions — from porcelain to natural stone.
            </p>
          </div>
          <Link
            href="/products"
            className="group flex items-center gap-2 whitespace-nowrap self-start sm:self-auto"
            style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, color: '#111', borderBottom: '1px solid #C9A84C', paddingBottom: '3px' }}
          >
            Full Catalog <ArrowIcon color="#111" />
          </Link>
        </div>

        {/* ── Category Grid ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <CategoryCard key={cat.label} {...cat} />
          ))}
        </div>

        {/* ── Bottom CTA ──────────────────────────────────────────────────── */}
        <div
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5"
          style={{ paddingTop: '36px', borderTop: '1px solid #E8E4DC' }}
        >
          <p style={{ fontSize: '13px', color: '#888', fontWeight: 300, lineHeight: 1.7 }}>
            Visit our showroom or browse the full catalog for every surface solution.
          </p>
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5"
              style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, color: '#fff', background: '#111', padding: '12px 28px' }}
            >
              View Catalog <ArrowIcon color="#fff" />
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5"
              style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, color: '#111', background: 'transparent', padding: '11px 28px', border: '1px solid #C9A84C' }}
            >
              Showroom <ArrowIcon />
            </Link>
          </div>
        </div>

      </div>

      {/* Bottom rule */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C50, transparent)' }} />
    </section>
  );
}
