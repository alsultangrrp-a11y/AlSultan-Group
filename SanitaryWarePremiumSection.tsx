'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

/* ─────────────────────────────────────────────
   Section B — Modern Bathroom Concepts
───────────────────────────────────────────── */
interface ConceptScene {
  id: number;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  tags: string[];
}

const bathroomConcepts: ConceptScene[] = [
{
  id: 1,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ef45deda-1767823720095.png",
  alt: 'Complete luxury master bathroom with freestanding bathtub, double vanity and walk-in shower in white and gold tones',
  title: 'The Grand Master Suite',
  subtitle: 'Freestanding bath · Double vanity · Rain shower',
  tags: ['Luxury Villa', 'White & Gold', 'Marble Walls']
},
{
  id: 2,
  image: "https://images.unsplash.com/photo-1734748556825-9ded272b1221",
  alt: 'Minimalist spa bathroom with dark stone walls, freestanding tub and floor-to-ceiling windows overlooking a garden',
  title: 'The Spa Sanctuary',
  subtitle: 'Dark stone · Freestanding tub · Natural light',
  tags: ['Spa Hotel', 'Dark Stone', 'Minimalist']
},
{
  id: 3,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_173ba752e-1772102975860.png",
  alt: 'Contemporary penthouse bathroom with panoramic city view, floating vanity and frameless glass shower enclosure',
  title: 'The Penthouse Retreat',
  subtitle: 'City view · Frameless glass · Floating vanity',
  tags: ['Penthouse', 'Contemporary', 'City View']
},
{
  id: 4,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19f4772cc-1772206894195.png",
  alt: 'Elegant hotel bathroom with warm marble walls, gold fixtures and a deep soaking bathtub with ambient candlelight',
  title: 'The Hotel Elegance',
  subtitle: 'Warm marble · Gold fixtures · Soaking tub',
  tags: ['5-Star Hotel', 'Warm Marble', 'Gold Finish']
},
{
  id: 5,
  image: "https://images.unsplash.com/photo-1722764373818-f4edfa7213a1",
  alt: 'Modern bathroom with concrete walls, matte black fixtures and a walk-in shower with industrial design aesthetic',
  title: 'The Urban Industrial',
  subtitle: 'Concrete · Matte black · Walk-in shower',
  tags: ['Urban Loft', 'Matte Black', 'Industrial']
},
{
  id: 6,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12728753c-1772794396660.png",
  alt: 'Serene Japanese-inspired bathroom with natural wood elements, stone basin and soft ambient lighting',
  title: 'The Zen Retreat',
  subtitle: 'Natural wood · Stone basin · Soft lighting',
  tags: ['Zen Style', 'Natural Wood', 'Serene']
}];


/* ─────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────── */
function ConceptCard({ scene, index }: {scene: ConceptScene;index: number;}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 100);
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
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden cursor-pointer group aspect-[3/4]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`
      }}>
      
      <Image
        src={scene.image}
        alt={scene.alt}
        fill
        className="object-cover"
        style={{
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
      

      {/* Gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
          'linear-gradient(to top, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.3) 50%, rgba(5,5,5,0.05) 100%)'
        }} />
      

      {/* Hover tint */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: 'rgba(201,168,76,0.06)',
          opacity: hovered ? 1 : 0
        }} />
      

      {/* Tags */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-1.5 z-10">
        {scene.tags.map((tag) =>
        <span
          key={tag}
          className="text-[8px] font-bold tracking-[0.22em] uppercase px-2.5 py-1"
          style={{
            background: 'rgba(10,10,10,0.6)',
            color: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.12)'
          }}>
          
            {tag}
          </span>
        )}
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <div
          className="transition-all duration-500"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(8px)' }}>
          
          <h3 className="text-white font-semibold text-base tracking-wide leading-tight mb-1.5">
            {scene.title}
          </h3>
          <p
            className="text-[11px] font-light tracking-[0.15em] uppercase transition-all duration-400"
            style={{
              color: '#C9A84C',
              opacity: hovered ? 1 : 0.7
            }}>
            
            {scene.subtitle}
          </p>
          {/* Animated line */}
          <div
            className="mt-3 h-px bg-[#C9A84C]/60 transition-all duration-500 ease-out"
            style={{ width: hovered ? '48px' : '0px' }} />
          
        </div>
      </div>

      {/* View button */}
      <div
        className="absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-400"
        style={{ opacity: hovered ? 1 : 0 }}>
        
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
    </div>);

}

/* ─────────────────────────────────────────────
   Main Export
───────────────────────────────────────────── */
export default function SanitaryWarePremiumSection() {
  const [headerBVisible, setHeaderBVisible] = useState(false);
  const headerBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obsB = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {setHeaderBVisible(true);obsB.disconnect();}
      },
      { threshold: 0.15 }
    );
    if (headerBRef.current) obsB.observe(headerBRef.current);
    return () => obsB.disconnect();
  }, []);

  return null;
}