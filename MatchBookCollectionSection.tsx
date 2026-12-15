'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface MatchEntry {
  id: number;
  image: string;
  alt: string;
  combination: string;
  title: string;
  materials: string[];
  mood: string;
  span?: 'wide' | 'tall' | 'normal';
}

const matchBookEntries: MatchEntry[] = [
{
  id: 1,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1af617459-1772201531263.png",
  alt: 'Calacatta Gold porcelain floor tiles paired with matching quartz countertop in a luxury kitchen — editorial architectural photography',
  combination: 'Porcelain + Countertop',
  title: 'Calacatta Gold Harmony',
  materials: ['Calacatta Porcelain', 'Quartz Countertop'],
  mood: 'Warm Elegance',
  span: 'wide'
},
{
  id: 2,
  image: "https://images.unsplash.com/photo-1648475233136-e291e7bed05a",
  alt: 'White Carrara marble wall tiles with matching freestanding bathtub and brushed gold faucets in a luxury bathroom',
  combination: 'Marble + Sanitary Ware',
  title: 'Carrara White Suite',
  materials: ['Carrara Marble', 'White Ceramic WC', 'Gold Fixtures'],
  mood: 'Classic Luxury',
  span: 'tall'
},
{
  id: 3,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_103c1b046-1772194719123.png",
  alt: 'Herringbone oak parquet floor with marble bathroom vanity and contemporary interior concept in a luxury residence',
  combination: 'Parquet + Interior',
  title: 'Oak & Marble Concept',
  materials: ['Herringbone Oak Parquet', 'Marble Vanity'],
  mood: 'Natural Warmth',
  span: 'normal'
},
{
  id: 4,
  image: "https://images.unsplash.com/photo-1684380740169-0c345caee60b",
  alt: 'Nero Marquina black marble countertop paired with dark grey porcelain floor tiles and matte black sanitary ware',
  combination: 'Marble + Sanitary Ware',
  title: 'Nero Drama Collection',
  materials: ['Nero Marquina Marble', 'Matte Black WC', 'Dark Porcelain'],
  mood: 'Bold Contrast',
  span: 'normal'
},
{
  id: 5,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ffed6f35-1778162205958.png",
  alt: 'Warm walnut parquet flooring with beige porcelain wall tiles and brushed bronze sanitary ware in a luxury interior',
  combination: 'Parquet + Interior',
  title: 'Walnut & Bronze Mood',
  materials: ['Walnut Parquet', 'Beige Porcelain', 'Bronze Fixtures'],
  mood: 'Earthy Luxury',
  span: 'normal'
},
{
  id: 6,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bec96c59-1772134655188.png",
  alt: 'Bookmatched Calacatta porcelain slabs on walls paired with matching countertop and vessel basin in a luxury bathroom',
  combination: 'Porcelain + Countertop',
  title: 'Bookmatched Perfection',
  materials: ['Bookmatched Porcelain', 'Matching Countertop', 'Vessel Basin'],
  mood: 'Architectural Drama',
  span: 'wide'
},
{
  id: 7,
  image: "https://images.unsplash.com/photo-1721825157707-58b6c32eaeaf",
  alt: 'Sage green porcelain tiles with natural stone countertop and brushed gold accessories in a contemporary luxury bathroom',
  combination: 'Porcelain + Countertop',
  title: 'Sage & Stone Palette',
  materials: ['Sage Porcelain', 'Natural Stone Top', 'Gold Accessories'],
  mood: 'Contemporary Calm',
  span: 'normal'
},
{
  id: 8,
  image: "https://images.unsplash.com/photo-1613891593663-290ad585dca1",
  alt: 'Chevron ash parquet flooring with grey marble countertop and chrome sanitary ware in a modern luxury interior',
  combination: 'Parquet + Interior',
  title: 'Ash Chevron & Grey Marble',
  materials: ['Chevron Ash Parquet', 'Grey Marble', 'Chrome Fixtures'],
  mood: 'Modern Refinement',
  span: 'normal'
},
{
  id: 9,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cc8880d2-1778048194636.png",
  alt: 'Travertine porcelain floor paired with matching travertine countertop and warm-toned sanitary ware in a Mediterranean luxury villa',
  combination: 'Marble + Sanitary Ware',
  title: 'Travertine Mediterranean',
  materials: ['Travertine Porcelain', 'Travertine Countertop', 'Warm Ceramic'],
  mood: 'Mediterranean Warmth',
  span: 'normal'
}];


const combinationColors: Record<string, {bg: string;text: string;border: string;}> = {
  'Porcelain + Countertop': {
    bg: 'rgba(201,168,76,0.15)',
    text: '#C9A84C',
    border: 'rgba(201,168,76,0.4)'
  },
  'Marble + Sanitary Ware': {
    bg: 'rgba(180,180,180,0.15)',
    text: '#e0e0e0',
    border: 'rgba(200,200,200,0.3)'
  },
  'Parquet + Interior': {
    bg: 'rgba(139,100,60,0.2)',
    text: '#d4a96a',
    border: 'rgba(180,130,80,0.35)'
  }
};

function MatchTile({ entry, index }: {entry: MatchEntry;index: number;}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setVisible(true), index * 70);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  const isWide = entry.span === 'wide';
  const isTall = entry.span === 'tall';
  const colors = combinationColors[entry.combination] || combinationColors['Porcelain + Countertop'];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden cursor-pointer group ${isWide ? 'col-span-2' : 'col-span-1'}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(28px) scale(0.98)',
        transition: `opacity 0.7s ease ${index * 0.065}s, transform 0.7s ease ${index * 0.065}s`,
        minHeight: isTall ? '520px' : isWide ? '300px' : '300px',
        aspectRatio: isTall ? undefined : isWide ? '2/1' : '1/1'
      }}>
      
      <Image
        src={entry.image}
        alt={entry.alt}
        fill
        className="object-cover"
        style={{
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          filter: hovered ? 'brightness(0.92)' : 'brightness(0.85)'
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
      

      {/* Dark gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
          'linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.3) 50%, rgba(5,5,5,0.1) 100%)'
        }} />
      

      {/* Hover gold tint */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 60%)',
          opacity: hovered ? 1 : 0
        }} />
      

      {/* Combination badge — top left */}
      <div
        className="absolute top-4 left-4 z-10 transition-all duration-400"
        style={{
          opacity: hovered ? 1 : 0.9,
          transform: hovered ? 'translateY(0)' : 'translateY(-3px)'
        }}>
        
        <span
          className="text-[9px] font-bold tracking-[0.26em] uppercase px-3 py-1.5"
          style={{
            background: colors.bg,
            color: colors.text,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${colors.border}`
          }}>
          
          {entry.combination}
        </span>
      </div>

      {/* Mood tag — top right */}
      <div
        className="absolute top-4 right-4 z-10 transition-all duration-400"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(-4px)',
          transition: 'opacity 0.4s ease 0.06s, transform 0.4s ease 0.06s'
        }}>
        
        <span
          className="text-[8px] font-medium tracking-[0.2em] uppercase px-2.5 py-1"
          style={{
            background: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)'
          }}>
          
          {entry.mood}
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <div
          className="transition-all duration-500"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(8px)' }}>
          
          <h3 className="text-white font-semibold text-sm sm:text-base tracking-wide leading-tight mb-2">
            {entry.title}
          </h3>

          {/* Materials list */}
          <div
            className="flex flex-wrap gap-1.5 transition-all duration-400"
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(6px)',
              transition: 'opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s'
            }}>
            
            {entry.materials.map((mat) =>
            <span
              key={mat}
              className="text-[8px] font-medium tracking-[0.18em] uppercase px-2 py-0.5"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(255,255,255,0.12)'
              }}>
              
                {mat}
              </span>
            )}
          </div>

          {/* Gold line */}
          <div
            className="mt-3 h-px bg-[#C9A84C]/60 transition-all duration-500 ease-out"
            style={{ width: hovered ? '40px' : '0px' }} />
          
        </div>
      </div>

      {/* View button */}
      <div
        className="absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-400"
        style={{ opacity: hovered ? 1 : 0 }}>
        
        <button
          className="px-6 py-2.5 text-[10px] font-bold tracking-[0.28em] uppercase"
          style={{
            background: 'rgba(201,168,76,0.9)',
            color: '#1a1a1a',
            backdropFilter: 'blur(8px)'
          }}>
          
          View Combination
        </button>
      </div>

      {/* Corner accents */}
      <span
        className="absolute top-0 left-0 w-8 h-8 border-t border-l transition-all duration-300 pointer-events-none"
        style={{ borderColor: hovered ? 'rgba(201,168,76,0.5)' : 'transparent' }} />
      
      <span
        className="absolute bottom-0 right-0 w-8 h-8 border-b border-r transition-all duration-300 pointer-events-none"
        style={{ borderColor: hovered ? 'rgba(201,168,76,0.5)' : 'transparent' }} />
      
    </div>);

}

export default function MatchBookCollectionSection() {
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

}