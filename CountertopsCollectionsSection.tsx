'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface CountertopCategory {
  id: number;
  slug: string;
  label: string;
  tagline: string;
  description: string;
  images: {src: string;alt: string;caption: string;}[];
}

const countertopCategories: CountertopCategory[] = [
{
  id: 1,
  slug: 'kitchen',
  label: 'Kitchen Countertops',
  tagline: 'Culinary Luxury',
  description:
  'Precision-crafted kitchen surfaces in Calacatta Gold, Statuario White, and Nero Marquina — designed for the discerning chef and the luxury home.',
  images: [
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_112929d6a-1771889060088.png",
    alt: 'Calacatta gold marble kitchen island countertop in a luxury penthouse kitchen with warm lighting and sleek cabinetry',
    caption: 'Calacatta Gold Island'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_14fac8c01-1772134652281.png",
    alt: 'White marble waterfall kitchen countertop with undermount sink and brushed gold faucet in a modern luxury kitchen',
    caption: 'Waterfall Edge Vanity'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0331b34-1764777144651.png",
    alt: 'Close-up of polished Statuario marble kitchen surface with natural grey veining in a bright architectural kitchen',
    caption: 'Statuario Surface'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_10833f942-1772221390144.png",
    alt: 'Nero Marquina black marble kitchen countertop with gold hardware in a contemporary luxury kitchen interior',
    caption: 'Nero Marquina Edge'
  }]

},
{
  id: 2,
  slug: 'bathroom',
  label: 'Bathroom Countertops',
  tagline: 'Spa-Grade Surfaces',
  description:
  'Vanity tops and bathroom countertops in Bardiglio Grey, Arabescato White, and Botticino Beige — elevating every private sanctuary.',
  images: [
  {
    src: "https://images.unsplash.com/photo-1596182702367-05a5e080a7ac",
    alt: 'Luxury double vanity bathroom countertop in grey Bardiglio marble with brushed gold faucets and LED mirror',
    caption: 'Bardiglio Double Vanity'
  },
  {
    src: "https://images.unsplash.com/photo-1673557818087-4056db868568",
    alt: 'Arabescato white marble bathroom vanity with vessel sink and matte black faucet in a luxury spa hotel suite',
    caption: 'Arabescato Spa Suite'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1bec96c59-1772134655188.png",
    alt: 'Warm Botticino beige marble bathroom countertop with integrated basin in a premium residential bathroom',
    caption: 'Botticino Integrated Basin'
  },
  {
    src: "https://images.unsplash.com/photo-1658370230118-24aa79649d6c",
    alt: 'Minimalist white marble bathroom countertop with floating vanity and backlit mirror in a contemporary luxury bathroom',
    caption: 'Floating Vanity Top'
  }]

},
{
  id: 3,
  slug: 'marble',
  label: 'Marble Countertops',
  tagline: 'Natural Stone Mastery',
  description:
  'Sourced from the world\u2019s finest quarries — Italian Carrara, Turkish Afyon, and Greek Volakas — each slab is a unique work of natural art.',
  images: [
  {
    src: "https://images.unsplash.com/photo-1606822892556-147d254f00a1",
    alt: 'Close-up macro texture of premium white Carrara marble surface with natural grey veining in warm natural light',
    caption: 'Carrara White Slab'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_14fac8c01-1772134652281.png",
    alt: 'Bookmatched Calacatta marble countertop slab showing dramatic symmetrical veining in a luxury kitchen showroom',
    caption: 'Bookmatched Calacatta'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1f8c9cad3-1772130155636.png",
    alt: 'Dramatic Nero Marquina black marble countertop with white veining in a high-end architectural interior',
    caption: 'Nero Marquina Drama'
  },
  {
    src: "https://images.unsplash.com/photo-1519076536-1f9b495a0050",
    alt: 'Honey Onyx translucent marble countertop backlit with warm amber glow in a luxury residential bar area',
    caption: 'Backlit Onyx Bar'
  }]

},
{
  id: 4,
  slug: 'quartz',
  label: 'Quartz Countertops',
  tagline: 'Engineered Perfection',
  description:
  'Ultra-durable engineered quartz surfaces combining the beauty of natural stone with superior performance — ideal for high-use luxury environments.',
  images: [
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1e76e8a34-1773572742246.png",
    alt: 'Premium white quartz countertop with subtle sparkle in a modern luxury kitchen with integrated appliances',
    caption: 'Arctic White Quartz'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1ddadc87e-1772132492712.png",
    alt: 'Calacatta-look engineered quartz countertop in a bright contemporary kitchen with gold hardware accents',
    caption: 'Calacatta Quartz Look'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1b62a9d95-1772986437884.png",
    alt: 'Charcoal grey quartz countertop with matte finish in a sleek modern kitchen with dark cabinetry',
    caption: 'Charcoal Matte Quartz'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1170137f5-1772132617018.png",
    alt: 'Beige quartz countertop with warm undertones in a transitional luxury kitchen with cream cabinetry',
    caption: 'Warm Beige Quartz'
  }]

},
{
  id: 5,
  slug: 'luxury-stone',
  label: 'Luxury Stone Surfaces',
  tagline: 'Rare & Exclusive',
  description:
  'The rarest stones on earth — Lapis Lazuli, Malachite, Azul Bahia, and Patagonia Granite — transformed into extraordinary countertop statements.',
  images: [
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_107b2839b-1767998121265.png",
    alt: 'Exotic Azul Bahia blue granite countertop with dramatic crystalline pattern in a luxury penthouse kitchen',
    caption: 'Azul Bahia Granite'
  },
  {
    src: "https://images.unsplash.com/photo-1651395266052-2e06e392325f",
    alt: 'Rare Patagonia granite countertop with swirling earth-tone patterns in a high-end architectural interior',
    caption: 'Patagonia Granite'
  },
  {
    src: "https://images.unsplash.com/photo-1661333218430-1b2a4467b737",
    alt: 'Translucent semi-precious stone countertop panel with backlit amber and gold tones in a luxury bar setting',
    caption: 'Semi-Precious Panel'
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_1d146b87a-1772920252410.png",
    alt: 'Dramatic quartzite countertop with bold movement and natural earth tones in a luxury residential kitchen',
    caption: 'Quartzite Statement'
  }]

}];


function CategoryCard({ category, index }: {category: CountertopCategory;index: number;}) {
  const [visible, setVisible] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="group"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`
      }}>
      
      {/* Main image */}
      <div className="relative overflow-hidden aspect-[4/3] mb-4">
        <Image
          src={category.images[activeImg].src}
          alt={category.images[activeImg].alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-500" />

        {/* Corner accents */}
        <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C]/0 group-hover:border-[#C9A84C]/70 transition-all duration-400 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]/0 group-hover:border-[#C9A84C]/70 transition-all duration-400 pointer-events-none" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="text-[9px] font-bold tracking-[0.28em] uppercase px-3 py-1.5"
            style={{
              background: 'rgba(10,10,10,0.65)',
              color: '#C9A84C',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(201,168,76,0.25)'
            }}>
            
            {category.tagline}
          </span>
        </div>

        {/* Caption */}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white text-sm font-semibold tracking-wide">
            {category.images[activeImg].caption}
          </p>
        </div>

        {/* View Collection button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <button
            className="px-6 py-2.5 text-[10px] font-bold tracking-[0.28em] uppercase transition-all duration-300"
            style={{
              background: 'rgba(201,168,76,0.9)',
              color: '#1a1a1a',
              backdropFilter: 'blur(8px)'
            }}>
            
            View Collection
          </button>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 mb-4">
        {category.images.map((img, i) =>
        <button
          key={i}
          onClick={() => setActiveImg(i)}
          className="relative flex-1 aspect-square overflow-hidden transition-all duration-300"
          style={{
            outline: activeImg === i ? '2px solid #C9A84C' : '2px solid transparent',
            outlineOffset: '2px'
          }}>
          
            <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="80px" />
          
            <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ background: 'rgba(0,0,0,0.3)', opacity: activeImg === i ? 0 : 0.4 }} />
          
          </button>
        )}
      </div>

      {/* Text info */}
      <div>
        <h3
          className="text-lg font-semibold tracking-tight mb-1"
          style={{ color: '#1a1a1a' }}>
          
          {category.label}
        </h3>
        <p className="text-sm font-light leading-relaxed" style={{ color: '#6b6b6b' }}>
          {category.description}
        </p>
      </div>
    </div>);

}

export default function CountertopsCollectionsSection() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return null;

  return (
    <section
      className="py-24 px-4 sm:px-8 lg:px-16 border-t border-stone-200"
      style={{ backgroundColor: '#faf9f7' }}>
      
      {/* Section Header */}
      <div
        ref={headerRef}
        className="max-w-5xl mx-auto text-center mb-20"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease'
        }}>
        
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span
            className="text-xs font-semibold tracking-[0.32em] uppercase"
            style={{ color: '#C9A84C' }}>
            
            Premium Stone Collection
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mb-5"
          style={{ color: '#1a1a1a' }}>
          
          Countertops{' '}
          <span className="font-semibold" style={{ color: '#C9A84C' }}>
            Collections
          </span>
        </h2>

        <p
          className="text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          style={{ color: '#6b6b6b' }}>
          
          Five distinct countertop collections — from natural marble and engineered quartz to rare
          luxury stone surfaces — each curated for the world's most prestigious interiors.
        </p>

        <div className="flex items-center justify-center gap-6 mt-10">
          <div className="h-px w-20 bg-[#C9A84C]/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/50" />
          <div className="h-px w-20 bg-[#C9A84C]/30" />
        </div>
      </div>

      {/* Categories Grid — 3 + 2 layout */}
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Row 1: 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {countertopCategories.slice(0, 3).map((cat, i) =>
          <CategoryCard key={cat.id} category={cat} index={i} />
          )}
        </div>

        {/* Divider */}
        <div
          className="flex items-center gap-6"
          style={{
            opacity: headerVisible ? 1 : 0,
            transition: 'opacity 0.6s ease 0.4s'
          }}>
          
          <div className="h-px flex-1 bg-stone-200" />
          <span className="text-[10px] tracking-[0.28em] uppercase font-medium text-stone-400">
            Extended Collection
          </span>
          <div className="h-px flex-1 bg-stone-200" />
        </div>

        {/* Row 2: 2 columns centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {countertopCategories.slice(3).map((cat, i) =>
          <CategoryCard key={cat.id} category={cat} index={i + 3} />
          )}
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="max-w-7xl mx-auto mt-20 pt-10 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{
          opacity: headerVisible ? 1 : 0,
          transition: 'opacity 0.7s ease 0.6s'
        }}>
        
        <div>
          <p className="text-stone-800 font-semibold text-lg tracking-tight">
            Bespoke countertop solutions for luxury projects across the UAE
          </p>
          <p className="text-stone-400 text-sm mt-1">
            Kitchens · Bathrooms · Bars · Reception Desks · Outdoor Terraces
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-px w-8 bg-[#C9A84C]/40" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-medium">
            Premium Stone Surfaces
          </span>
          <div className="h-px w-8 bg-[#C9A84C]/40" />
        </div>
      </div>
    </section>);

}