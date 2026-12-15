'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';

const projects = [
{
  image: "/assets/images/Al-Falah-Mall-1777906535092.jpg",
  alt: 'Al Falah Central Mall Abu Dhabi – grand modern shopping mall with premium architectural design and luxury retail spaces',
  name: 'Al Falah Central Mall',
  location: 'Abu Dhabi',
  category: 'Commercial',
  slug: 'al-falah-central-mall',
  badge: null
},
{
  image: "/assets/images/Tawam-Hospital-_-Largest-irregular-thyroid-glands-1777906343730.jpg",
  alt: 'Tawam Hospital Al Ain – modern healthcare facility with clean architectural lines and premium medical building design',
  name: 'Tawam Hospital',
  location: 'Al Ain',
  category: 'Healthcare',
  slug: 'tawam-hospital',
  badge: null
},
{
  image: "/assets/images/Donna-Towers-03-1777884084370.jpg",
  alt: 'Donna Towers Dubai Silicon Oasis – sleek high-rise residential tower with glass facade and premium architectural finish',
  name: 'Donna Towers',
  location: 'Dubai Silicon Oasis',
  category: 'Residential',
  slug: 'donna-towers',
  badge: null
},
{
  image: "/assets/images/images__5_-1777994499366.jpg",
  alt: 'City Seasons Hotel Dubai – elegant luxury hotel exterior with premium facade and refined architectural design',
  name: 'City Seasons Hotel',
  location: 'Dubai',
  category: 'Hospitality',
  slug: 'city-seasons-hotel',
  badge: null
},
{
  image: "/assets/images/city-seasons-hotel-al-1778685516681.jpg",
  alt: 'City Seasons Al Ain – luxury hotel with elegant architecture, premium marble interiors and world-class hospitality design',
  name: 'City Seasons Al Ain',
  location: 'Al Ain',
  category: 'Hospitality',
  slug: 'city-seasons-al-ain',
  badge: 'Luxury'
},
{
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_7.08.21_PM-1777994563723.jpeg",
  alt: 'Knowledge International School Al Ain – modern educational campus with clean architectural design and premium building materials',
  name: 'Knowledge International School',
  location: 'Al Ain',
  category: 'Education',
  slug: 'knowledge-international-school',
  badge: null
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14376019d-1778055963030.png",
  alt: 'Emirati Housing Villas at Jabel Hafeet Al Ain – expansive luxury residential villa community of 3000 premium villas with elegant architecture',
  name: 'Emirati Housing Villas – Jabel Hafeet',
  location: 'Al Ain',
  category: 'Residential',
  slug: 'emirati-housing-villas-jebel-hafeet',
  badge: '3,000 Villas'
},
{
  image: "/assets/images/images__9_-1777994743315.jpg",
  alt: 'Bin Ham Sharjah – premium commercial mixed-use development with modern stone and glass facade and luxury architectural detailing',
  name: 'Bin Ham',
  location: 'Sharjah',
  category: 'Commercial',
  slug: 'bin-ham-projects',
  badge: null
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14376019d-1778055963030.png",
  alt: 'Multiple Luxurious Villas across Abu Dhabi, Al Ain, Dubai and Sharjah – premium high-end residential villas with sophisticated exterior design',
  name: 'Multiple Luxurious Villas',
  location: 'Abu Dhabi · Al Ain · Dubai · Sharjah',
  category: 'Residential',
  slug: 'multiple-luxury-villas',
  badge: 'Multi-City'
}];


const categories = ['All', 'Residential', 'Commercial', 'Hospitality', 'Healthcare', 'Education'];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef<HTMLDivElement>(null);

  const filtered = activeCategory === 'All' ?
  projects :
  projects?.filter((p) => p?.category === activeCategory);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    const elements = sectionRef?.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, [filtered]);

  return (
    <section ref={sectionRef} className="py-28 lg:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="animate-on-scroll">
            <div className="flex items-center gap-4 mb-5">
              <div className="gold-rule-solid w-10" />
              <span
                className="text-xs uppercase text-muted-foreground font-medium"
                style={{ letterSpacing: '0.26em' }}>
                Signature Projects
              </span>
            </div>
            <h2
              className="font-serif"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', lineHeight: 1.02, fontWeight: 300, letterSpacing: '-0.015em' }}>
              Landmark Projects
              <br />
              <span className="italic text-gold">Across the UAE.</span>
            </h2>
          </div>
          <p
            className="text-muted-foreground text-sm leading-relaxed max-w-xs animate-on-scroll delay-100"
            style={{ fontWeight: 300, lineHeight: 1.8 }}>
            Premium construction materials supplied to the UAE's most distinguished residential, commercial, and institutional projects.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-14 animate-on-scroll delay-200">
          {categories?.map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 text-xs uppercase font-medium transition-all duration-300 border ${
            activeCategory === cat ?
            'bg-luxury-black text-gold border-luxury-black shadow-md' :
            'bg-transparent text-muted-foreground border-gray-200 hover:border-luxury-black hover:text-luxury-black hover:shadow-sm'}`
            }
            style={{ letterSpacing: '0.16em' }}>
              {cat}
            </button>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {filtered?.map((project, i) =>
          <Link
            key={`${project?.name}-${i}`}
            href={`/our-work/${project?.slug}`}
            className={`group relative overflow-hidden animate-on-scroll cursor-pointer block ${
            i === 0 && filtered?.length >= 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`
            }
            style={{
              transitionDelay: `${i % 4 * 70}ms`,
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              transition: 'box-shadow 0.5s cubic-bezier(0.16,1,0.3,1), transform 0.5s cubic-bezier(0.16,1,0.3,1)'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.14), 0 0 0 1px rgba(201,168,76,0.18)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}>

              {/* Image */}
              <div className={`overflow-hidden relative ${
            i === 0 && filtered?.length >= 4 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`
            }>
                <AppImage
                src={project?.image}
                alt={project?.alt}
                fill={false}
                width={900}
                height={600}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                style={{ transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }} />
              

                {/* Badge */}
                {project?.badge &&
              <div className="absolute top-3 left-3 z-10 bg-gold text-luxury-black text-xs font-semibold px-3 py-1.5 uppercase tracking-wider" style={{ letterSpacing: '0.1em' }}>
                    {project?.badge}
                  </div>
              }

                {/* Category pill */}
                <div className="absolute top-3 right-3 z-10 bg-luxury-black/75 text-white text-xs px-3 py-1.5 uppercase tracking-wider backdrop-blur-sm" style={{ letterSpacing: '0.1em' }}>
                  {project?.category}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <div className="w-10 h-px bg-gold mb-3" />
                    <p className="text-white font-serif text-lg font-light leading-snug">{project?.name}</p>
                    <p className="text-gold/90 text-xs uppercase tracking-widest mt-1.5" style={{ letterSpacing: '0.18em' }}>
                      {project?.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Below-image caption */}
              <div className="pt-4 pb-4 px-1 border-b border-gray-100 bg-white">
                <p className="text-luxury-black text-sm font-medium leading-tight" style={{ fontWeight: 500 }}>
                  {project?.name}
                </p>
                <p className="text-muted-foreground text-xs uppercase tracking-wide mt-1.5" style={{ letterSpacing: '0.14em' }}>
                  {project?.location}
                </p>
                <p className="text-gold text-xs uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ letterSpacing: '0.16em' }}>
                  View Project →
                </p>
              </div>
            </Link>
          )}
        </div>

        {/* View All CTA */}
        <div className="mt-20 text-center animate-on-scroll">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-3 border border-luxury-black text-luxury-black px-12 py-4 text-xs uppercase font-medium hover:bg-luxury-black hover:text-gold transition-all duration-400"
            style={{ letterSpacing: '0.22em', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            View Full Portfolio
            <span className="text-gold">→</span>
          </Link>
        </div>
      </div>
    </section>);

}