'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Category {
  id: string;
  label: string;
  image: string;
  alt: string;
}

const categories: Category[] = [
  {
    id: 'toilet',
    label: 'Toilet',
    image: '/assets/images/sanitary_toilet_wallhung_minimalist.png',
    alt: 'Wall-hung minimalist toilet in a luxury white bathroom with clean lines and matte finish',
  },
  {
    id: 'faucet',
    label: 'Faucet',
    image: '/assets/images/sanitary_faucet_gold_marble_closeup.png',
    alt: 'Premium brushed gold faucet on white marble countertop in a luxury bathroom',
  },
  {
    id: 'shower',
    label: 'Shower',
    image: '/assets/images/sanitary_shower_system_spa.png',
    alt: 'Luxury spa rain shower system with ceiling-mounted rainfall head in a marble bathroom',
  },
  {
    id: 'basin',
    label: 'Wash Basin',
    image: '/assets/images/sanitary_vessel_basin_walnut.png',
    alt: 'Elegant vessel wash basin in white ceramic on a dark walnut floating vanity',
  },
  {
    id: 'bathtub',
    label: 'Bathtub',
    image: '/assets/images/sanitary_bathtub_marble_villa.png',
    alt: 'Freestanding white ceramic bathtub in a luxury villa bathroom with marble walls',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    image: '/assets/images/sanitary_accessories_gold_marble.png',
    alt: 'Premium brushed gold bathroom accessories set including towel rail and soap dispenser on marble wall',
  },
];

const suppliers = [
  { name: 'KEROVIT', url: 'https://www.kerovit.com/' },
  { name: 'GROHE', url: 'https://www.grohe.com/' },
  { name: 'SAUDI CERAMICS', url: 'https://www.saudiceramics.com/' },
  { name: 'GOCCE', url: 'https://www.gocce.com/' },
  { name: 'STRATOZ', url: 'https://www.stratoz.com/' },
  { name: 'SCHMIDT', url: 'https://www.schmitt-armaturen.de/' },
  { name: 'EDGE', url: 'https://www.idealstandardgulf.com/products/collections/edge/' },
  { name: 'TAGUS', url: 'https://tagusinternational.com/' },
];

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 80);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.6s ease ${index * 0.08}s`,
        aspectRatio: '3/4',
      }}
    >
      <Image
        src={cat.image}
        alt={cat.alt}
        fill
        className="object-cover"
        style={{
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.18) 55%, transparent 80%)',
        }}
      />

      {/* Hover tint */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: 'rgba(255,255,255,0.04)',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-400"
        style={{
          background: 'rgba(200,185,160,0.5)',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <p
          className="text-[10px] font-semibold tracking-[0.25em] uppercase mb-1"
          style={{ color: 'rgba(200,185,160,0.75)' }}
        >
          Sanitary
        </p>
        <h3
          className="text-white font-medium text-sm tracking-wide leading-tight"
          style={{
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
            transition: 'transform 0.4s ease',
          }}
        >
          {cat.label}
        </h3>
        <div
          className="mt-2 h-px transition-all duration-500 ease-out"
          style={{
            background: 'rgba(200,185,160,0.6)',
            width: hovered ? '32px' : '0px',
          }}
        />
      </div>
    </div>
  );
}

function SupplierCard({ supplier, index }: { supplier: { name: string; url: string }; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 60);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <a
      ref={ref}
      href={supplier.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex items-center justify-center px-3 py-4 cursor-pointer no-underline"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.97)',
        transition: `opacity 0.5s ease ${index * 0.06}s, transform 0.5s ease ${index * 0.06}s`,
        background: hovered
          ? 'linear-gradient(135deg, rgba(255,252,245,1) 0%, rgba(250,244,230,1) 100%)'
          : 'linear-gradient(135deg, rgba(252,250,246,0.9) 0%, rgba(248,244,236,0.9) 100%)',
        border: hovered
          ? '1px solid rgba(180,150,90,0.45)'
          : '1px solid rgba(200,185,155,0.25)',
        borderRadius: '2px',
        boxShadow: hovered
          ? '0 4px 20px rgba(160,130,70,0.12), 0 1px 4px rgba(0,0,0,0.06)'
          : '0 1px 4px rgba(0,0,0,0.04)',
      }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{
          background: hovered
            ? 'linear-gradient(to right, rgba(180,150,90,0.7), rgba(200,170,100,0.4))'
            : 'linear-gradient(to right, rgba(180,150,90,0.2), transparent)',
          transition: 'background 0.3s ease',
        }}
      />

      <span
        className="text-[9px] font-bold tracking-[0.28em] uppercase text-center leading-tight whitespace-nowrap"
        style={{
          color: hovered ? 'rgba(100,80,40,0.95)' : 'rgba(90,80,65,0.7)',
          letterSpacing: '0.28em',
          transition: 'color 0.3s ease, letter-spacing 0.3s ease',
          fontFamily: '"Inter", "Helvetica Neue", sans-serif',
        }}
      >
        {supplier.name}
      </span>
    </a>
  );
}

export default function SanitaryWareSection() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [suppliersVisible, setSuppliersVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const suppliersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obsH = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setHeaderVisible(true); obsH.disconnect(); }
      },
      { threshold: 0.15 }
    );
    const obsS = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setSuppliersVisible(true); obsS.disconnect(); }
      },
      { threshold: 0.1 }
    );
    if (headerRef.current) obsH.observe(headerRef.current);
    if (suppliersRef.current) obsS.observe(suppliersRef.current);
    return () => { obsH.disconnect(); obsS.disconnect(); };
  }, []);

  return (
    <section
      className="relative bg-white"
      style={{ borderTop: '1px solid rgba(0,0,0,0.07)' }}
    >
      {/* ── Header ── */}
      <div
        ref={headerRef}
        className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-8"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            {/* Eyebrow */}
            <p
              className="text-[10px] font-bold tracking-[0.32em] uppercase mb-2"
              style={{ color: 'rgba(160,140,110,0.9)' }}
            >
              Product Category
            </p>
            <h2
              className="font-semibold text-gray-900 leading-tight"
              style={{ fontSize: 'clamp(1.35rem, 2.8vw, 2rem)', letterSpacing: '-0.02em' }}
            >
              Sanitary Ware
            </h2>
            <p
              className="mt-1 text-sm font-light tracking-wide"
              style={{ color: 'rgba(80,70,60,0.7)' }}
            >
              Premium Bathroom Solutions for Modern Architecture
            </p>
          </div>

          {/* Right label */}
          <div className="hidden sm:block text-right">
            <p
              className="text-[9px] font-bold tracking-[0.3em] uppercase"
              style={{ color: 'rgba(160,140,110,0.6)' }}
            >
              6 Categories
            </p>
            <p
              className="text-[9px] font-medium tracking-[0.2em] uppercase mt-0.5"
              style={{ color: 'rgba(120,110,100,0.5)' }}
            >
              8 Trusted Suppliers
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-6 h-px"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.12), transparent)' }}
        />
      </div>

      {/* ── Category Grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>
      </div>

      {/* ── Suppliers Strip ── */}
      <div
        ref={suppliersRef}
        className="max-w-7xl mx-auto px-6 lg:px-10 pb-16"
        style={{
          opacity: suppliersVisible ? 1 : 0,
          transform: suppliersVisible ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
        }}
      >
        {/* Section Header */}
        <div className="mb-8">
          <div
            className="h-px mb-6"
            style={{ background: 'linear-gradient(to right, rgba(180,150,100,0.5), rgba(180,150,100,0.1), transparent)' }}
          />
          <div className="flex items-center gap-4">
            <span
              className="text-[9px] font-bold tracking-[0.45em] uppercase"
              style={{ color: 'rgba(160,130,80,0.75)' }}
            >
              Our Brand Partners
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: 'linear-gradient(to right, rgba(180,150,100,0.2), transparent)' }}
            />
          </div>
        </div>

        {/* Brand Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {suppliers.map((s, i) => (
            <SupplierCard key={s.name} supplier={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
