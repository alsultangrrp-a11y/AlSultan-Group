'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface MarbleProduct {
  id: number;
  image: string;
  alt: string;
  category: string;
  title: string;
  marbleType: string;
  application: string;
  span?: 'wide' | 'tall' | 'normal' | 'large';
}

const marbleProducts: MarbleProduct[] = [
{
  id: 1,
  image: "https://images.unsplash.com/photo-1716745101629-79116b810566",
  alt: 'Grand curved white Carrara marble staircase in a palatial luxury villa entrance hall with gold railings and chandelier, wide architectural shot',
  category: 'Grand Staircase',
  title: 'Curved Villa Staircase',
  marbleType: 'White Carrara',
  application: 'Luxury Villa',
  span: 'wide'
},
{
  id: 2,
  image: "https://images.unsplash.com/photo-1680728068403-224834bc175d",
  alt: 'Floating black Nero Marquina marble staircase in a modern luxury penthouse duplex with city skyline view at night, dramatic architectural lighting',
  category: 'Floating Staircase',
  title: 'Nero Penthouse Steps',
  marbleType: 'Nero Marquina',
  application: 'Luxury Penthouse',
  span: 'tall'
},
{
  id: 3,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_112929d6a-1771889060088.png",
  alt: 'Thick Calacatta Gold marble waterfall kitchen island countertop in a luxury penthouse kitchen with warm ambient lighting and sleek cabinetry',
  category: 'Kitchen Countertop',
  title: 'Calacatta Gold Island',
  marbleType: 'Calacatta Gold',
  application: 'Penthouse Kitchen',
  span: 'normal'
},
{
  id: 4,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd21c070-1778047587133.png",
  alt: 'Grand straight Statuario white marble staircase in a 5-star luxury hotel lobby with brass inlay edge detail and architectural spotlights',
  category: 'Hotel Staircase',
  title: 'Statuario Hotel Grand',
  marbleType: 'Statuario White',
  application: '5-Star Hotel Lobby',
  span: 'normal'
},
{
  id: 5,
  image: "https://images.unsplash.com/photo-1596182702367-05a5e080a7ac",
  alt: 'Luxury bathroom vanity countertop in grey Bardiglio marble with double undermount sinks, brushed gold faucets and LED mirror',
  category: 'Bathroom Vanity',
  title: 'Bardiglio Double Vanity',
  marbleType: 'Bardiglio Grey',
  application: 'Luxury Residence',
  span: 'wide'
},
{
  id: 6,
  image: "https://images.unsplash.com/photo-1717249574039-f6befcd0af0d",
  alt: 'Close-up macro texture of premium beige Botticino marble surface showing natural stone veining patterns in warm honey and cream tones',
  category: 'Material Detail',
  title: 'Botticino Texture Study',
  marbleType: 'Botticino Beige',
  application: 'Material Catalog',
  span: 'normal'
},
{
  id: 7,
  image: "https://images.unsplash.com/photo-1612433581933-7e6f1623a01c",
  alt: 'Sweeping grand staircase in a luxury UAE villa with Emperador Dark brown marble and ornate wrought iron railings with gold accents',
  category: 'Grand Staircase',
  title: 'Emperador Villa Stairs',
  marbleType: 'Emperador Dark',
  application: 'UAE Luxury Villa',
  span: 'tall'
},
{
  id: 8,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_100e4ce85-1778138001157.png",
  alt: 'Elegant commercial reception desk counter with Verde Guatemala green marble front panel and white Thassos marble top in a luxury corporate lobby',
  category: 'Reception Counter',
  title: 'Verde Corporate Desk',
  marbleType: 'Verde Guatemala',
  application: 'Corporate HQ',
  span: 'normal'
},
{
  id: 9,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_13a30ea24-1770249148196.png",
  alt: 'Dramatic spiral staircase in a luxury residential tower with translucent honey amber Onyx marble backlit from within creating a glowing sculptural effect',
  category: 'Spiral Staircase',
  title: 'Onyx Amber Spiral',
  marbleType: 'Honey Onyx',
  application: 'Residential Tower',
  span: 'normal'
},
{
  id: 10,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1052f63c4-1766213438869.png",
  alt: 'Luxury outdoor terrace kitchen countertop with Silver Grey marble slab, infinity pool and Dubai skyline view in a high-end villa',
  category: 'Outdoor Countertop',
  title: 'Silver Grey Terrace',
  marbleType: 'Silver Grey',
  application: 'Dubai Villa Terrace',
  span: 'wide'
},
{
  id: 11,
  image: "https://images.unsplash.com/photo-1596180744691-d19a1b90b53c",
  alt: 'Premium bathroom countertop in Arabescato white marble with delicate grey veining, vessel sink and matte black faucet in a luxury spa hotel suite',
  category: 'Spa Vanity',
  title: 'Arabescato Spa Suite',
  marbleType: 'Arabescato White',
  application: 'Hotel Spa Suite',
  span: 'normal'
},
{
  id: 12,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dd21c070-1778047587133.png",
  alt: 'Monumental straight staircase in a luxury real estate showroom with Rosso Levanto deep red marble and dramatic architectural uplighting',
  category: 'Statement Staircase',
  title: 'Rosso Levanto Showroom',
  marbleType: 'Rosso Levanto',
  application: 'Luxury Showroom',
  span: 'normal'
}];


const categoryColors: Record<string, string> = {
  'Grand Staircase': 'bg-stone-800/80 text-stone-100',
  'Floating Staircase': 'bg-zinc-900/80 text-zinc-100',
  'Spiral Staircase': 'bg-amber-900/80 text-amber-100',
  'Hotel Staircase': 'bg-neutral-800/80 text-neutral-100',
  'Statement Staircase': 'bg-red-900/80 text-red-100',
  'Kitchen Countertop': 'bg-yellow-900/80 text-yellow-100',
  'Outdoor Countertop': 'bg-slate-700/80 text-slate-100',
  'Bathroom Vanity': 'bg-stone-600/80 text-stone-100',
  'Spa Vanity': 'bg-teal-900/80 text-teal-100',
  'Reception Counter': 'bg-emerald-900/80 text-emerald-100',
  'Material Detail': 'bg-neutral-600/80 text-neutral-100'
};

function MarbleTile({ product, index }: {product: MarbleProduct;index: number;}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 80);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  const heightClass =
  product.span === 'tall' ? 'row-span-2' :
  product.span === 'large' ? 'row-span-2' : 'row-span-1';

  const colClass =
  product.span === 'wide' || product.span === 'large' ? 'col-span-2 md:col-span-2' : 'col-span-2 md:col-span-1';

  const aspectClass =
  product.span === 'tall' ? 'aspect-[3/4]' :
  product.span === 'wide' || product.span === 'large' ? 'aspect-[16/7]' : 'aspect-[4/3]';

  const badgeClass = categoryColors[product.category] || 'bg-stone-800/80 text-stone-100';

  return (
    <div
      ref={ref}
      className={`${colClass} ${heightClass} group relative overflow-hidden rounded-sm cursor-pointer
        transition-all duration-700 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 60}ms` }}>
      
      <div className={`relative w-full ${product.span === 'tall' ? 'h-full min-h-[480px]' : aspectClass + ' w-full'}`}
      style={product.span === 'tall' ? {} : {}}>
        <div className={`relative w-full overflow-hidden ${product.span === 'tall' ? 'h-full' : aspectClass}`}>
          <Image
            src={product.image}
            alt={product.alt}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
          

          {/* Base gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />

          {/* Elegant hover border reveal */}
          <div className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-all duration-500 rounded-sm" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className={`text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full backdrop-blur-sm ${badgeClass}`}>
              {product.category}
            </span>
          </div>

          {/* Marble type tag */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
            <span className="text-[9px] font-medium tracking-[0.12em] uppercase px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/20">
              {product.marbleType}
            </span>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
            <p className="text-white/60 text-[10px] tracking-[0.18em] uppercase font-medium mb-1">
              {product.application}
            </p>
            <h3 className="text-white text-base font-semibold tracking-wide leading-tight">
              {product.title}
            </h3>
            {/* Decorative line */}
            <div className="mt-2 h-px w-0 group-hover:w-12 bg-white/50 transition-all duration-500 ease-out" />
          </div>
        </div>
      </div>
    </div>);

}

export default function MarbleStairsCountertopsSection() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      { threshold: 0.2 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  const stairs = marbleProducts.filter((p) =>
  ['Grand Staircase', 'Floating Staircase', 'Spiral Staircase', 'Hotel Staircase', 'Statement Staircase'].includes(p.category)
  );
  const countertops = marbleProducts.filter((p) =>
  !['Grand Staircase', 'Floating Staircase', 'Spiral Staircase', 'Hotel Staircase', 'Statement Staircase'].includes(p.category)
  );

  return (
    <section className="bg-[#f5f3ef] py-24 px-4 md:px-8 lg:px-16">
      {/* Section Header */}
      <div
        ref={headerRef}
        className={`max-w-7xl mx-auto mb-16 transition-all duration-1000 ease-out
          ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-stone-400" />
          <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-stone-500">
            Premium Architectural Stone
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight tracking-tight">
              Marble Stairs &<br />
              <span className="text-stone-500 font-light italic">Countertops</span>
            </h2>
          </div>
          <p className="max-w-md text-stone-500 text-sm leading-relaxed md:text-right">
            From grand villa staircases to designer kitchen islands — each piece is a statement of
            architectural excellence, crafted from the world's finest natural stone.
          </p>
        </div>
        <div className="mt-8 h-px bg-gradient-to-r from-stone-300 via-stone-200 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Staircases Sub-section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-400">01</span>
            <div className="h-px w-8 bg-stone-300" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-600">
              Marble Staircases
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-auto">
            {stairs.map((product, index) =>
            <MarbleTile key={product.id} product={product} index={index} />
            )}
          </div>
        </div>

        {/* Countertops Sub-section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-stone-400">02</span>
            <div className="h-px w-8 bg-stone-300" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-stone-600">
              Countertops & Vanities
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-auto">
            {countertops.map((product, index) =>
            <MarbleTile key={product.id} product={product} index={index + stairs.length} />
            )}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="border-t border-stone-200 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-stone-800 font-semibold text-lg tracking-tight">
              Bespoke marble solutions for luxury projects across the UAE
            </p>
            <p className="text-stone-400 text-sm mt-1">
              Villas · Hotels · Penthouses · Commercial Developments
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-stone-300" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-medium">
              Premium Natural Stone
            </span>
            <div className="h-px w-8 bg-stone-300" />
          </div>
        </div>
      </div>
    </section>);

}