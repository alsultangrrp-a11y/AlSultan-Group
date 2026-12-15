'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface SanitaryProduct {
  id: number;
  image: string;
  alt: string;
  category: string;
  title: string;
  finish: string;
  environment: string;
  span?: 'wide' | 'tall' | 'normal';
}

const sanitaryProducts: SanitaryProduct[] = [
{
  id: 1,
  image: "https://images.unsplash.com/photo-1700074999121-c0b48142a57e",
  alt: 'Complete luxury master bathroom in a high-end residential villa with freestanding bathtub, double vanity and walk-in shower in white and gold tones',
  category: 'Complete Bathroom Suite',
  title: 'Villa Master Suite',
  finish: 'White Ceramic & Gold',
  environment: 'Luxury Villa',
  span: 'wide'
},
{
  id: 2,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19f4772cc-1772206894195.png",
  alt: 'Ultra-luxury freestanding white ceramic bathtub in a minimalist villa bathroom with Calacatta marble walls and gold faucet fixtures',
  category: 'Freestanding Bathtub',
  title: 'Calacatta Marble Bath',
  finish: 'Glossy White Ceramic',
  environment: 'Luxury Villa',
  span: 'tall'
},
{
  id: 3,
  image: "https://images.unsplash.com/photo-1644916925497-109cbd92087d",
  alt: 'Close-up of a premium brushed gold bathroom faucet on a white Carrara marble countertop with water flowing elegantly',
  category: 'Premium Faucet',
  title: 'Brushed Gold Mixer',
  finish: 'Brushed Gold',
  environment: 'Villa Bathroom',
  span: 'normal'
},
{
  id: 4,
  image: "https://images.unsplash.com/photo-1596182702367-05a5e080a7ac",
  alt: 'Elegant double washbasin vanity unit in a luxury 5-star hotel bathroom with white gloss ceramic basins and brushed gold faucets',
  category: 'Double Washbasin',
  title: 'Hotel Double Vanity',
  finish: 'Gloss White & Gold',
  environment: '5-Star Hotel Suite',
  span: 'normal'
},
{
  id: 5,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f90f5b47-1772102922459.png",
  alt: 'Luxury walk-in rain shower system in a spa-style bathroom with ceiling-mounted rainfall showerhead and body jets on grey stone tiles',
  category: 'Rain Shower System',
  title: 'Spa Rain Shower',
  finish: 'Brushed Nickel',
  environment: 'Spa Bathroom',
  span: 'tall'
},
{
  id: 6,
  image: "https://images.unsplash.com/photo-1722650271137-ada87d79cb70",
  alt: 'Premium wall-mounted matte black toilet in a contemporary European designer bathroom with dark charcoal stone walls and floating vanity',
  category: 'Wall-Hung Toilet',
  title: 'Matte Black WC',
  finish: 'Matte Black',
  environment: 'Designer Hotel Suite',
  span: 'normal'
},
{
  id: 7,
  image: "https://images.unsplash.com/photo-1609441491780-d4ddea843531",
  alt: 'Oval freestanding soaking bathtub in matte white finish in a modern luxury penthouse bathroom with panoramic city view at dusk',
  category: 'Soaking Bathtub',
  title: 'Penthouse Soaker',
  finish: 'Matte White',
  environment: 'Luxury Penthouse',
  span: 'wide'
},
{
  id: 8,
  image: "https://images.unsplash.com/photo-1682662046591-96af486312e5",
  alt: 'Elegant vessel washbasin in white ceramic on a dark walnut floating vanity with brushed chrome mixer tap and LED backlit mirror',
  category: 'Vessel Washbasin',
  title: 'Walnut Vanity Basin',
  finish: 'White Ceramic',
  environment: 'Luxury Apartment',
  span: 'normal'
},
{
  id: 9,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_149d2a5af-1772150513911.png",
  alt: 'Premium enclosed shower cabin with frameless glass panels in a luxury marble bathroom with black matte fixtures and herringbone marble tile floor',
  category: 'Shower Enclosure',
  title: 'Frameless Glass Cabin',
  finish: 'Matte Black Fixtures',
  environment: '5-Star Hotel Suite',
  span: 'normal'
},
{
  id: 10,
  image: "https://images.unsplash.com/photo-1665111507593-1c416f15a089",
  alt: 'Luxury bathroom accessories set in brushed gold finish including towel rail, toilet paper holder and soap dispenser mounted on white marble wall',
  category: 'Accessories Collection',
  title: 'Gold Accessories Set',
  finish: 'Brushed Gold',
  environment: 'Villa Bathroom',
  span: 'normal'
},
{
  id: 11,
  image: "https://images.unsplash.com/photo-1599020583900-598b26a09f14",
  alt: 'Sleek wall-hung white ceramic toilet with concealed cistern in a contemporary minimalist bathroom with white glossy tiles and chrome flush plate',
  category: 'Wall-Hung WC',
  title: 'Minimalist Floating WC',
  finish: 'Gloss White',
  environment: 'Contemporary Apartment',
  span: 'normal'
},
{
  id: 12,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14cedd7dd-1772235966002.png",
  alt: 'Luxury designer showroom display of premium sanitary ware collection with wall-hung toilets and washbasins on display pedestals in a white showroom',
  category: 'Showroom Collection',
  title: 'Designer Showroom',
  finish: 'Multi-Finish Collection',
  environment: 'Premium Showroom',
  span: 'wide'
}];


function ProductTile({ product, index }: {product: SanitaryProduct;index: number;}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 60);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  const isWide = product.span === 'wide';
  const isTall = product.span === 'tall';

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden cursor-pointer group ${
      isWide ? 'col-span-2' : 'col-span-1'} ${
      isTall ? 'row-span-2' : 'row-span-1'}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.98)',
        transition: `opacity 0.65s ease ${index * 0.055}s, transform 0.65s ease ${index * 0.055}s`,
        aspectRatio: isTall ? undefined : isWide ? '2/1' : '1/1',
        minHeight: isTall ? '480px' : isWide ? '280px' : '280px'
      }}>
      
      {/* Image */}
      <Image
        src={product.image}
        alt={product.alt}
        fill
        className="object-cover"
        style={{
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
      

      {/* Base gradient overlay — always visible at bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.15) 45%, transparent 70%)'
        }} />
      

      {/* Hover overlay — soft light wash */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(201,168,76,0.04) 100%)',
          opacity: hovered ? 1 : 0
        }} />
      

      {/* Category badge — top left */}
      <div
        className="absolute top-4 left-4 z-10 transition-all duration-400"
        style={{
          opacity: hovered ? 1 : 0.85,
          transform: hovered ? 'translateY(0)' : 'translateY(-4px)'
        }}>
        
        <span
          className="text-[9px] font-bold tracking-[0.28em] uppercase px-3 py-1.5"
          style={{
            background: 'rgba(10,10,10,0.65)',
            color: '#C9A84C',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(201,168,76,0.25)'
          }}>
          
          {product.category}
        </span>
      </div>

      {/* Environment badge — top right */}
      <div
        className="absolute top-4 right-4 z-10 transition-all duration-400"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(-4px)',
          transition: 'opacity 0.4s ease 0.05s, transform 0.4s ease 0.05s'
        }}>
        
        <span
          className="text-[9px] font-medium tracking-[0.2em] uppercase px-3 py-1.5"
          style={{
            background: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.15)'
          }}>
          
          {product.environment}
        </span>
      </div>

      {/* Bottom info panel */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
        <div
          className="transition-all duration-500"
          style={{
            transform: hovered ? 'translateY(0)' : 'translateY(6px)'
          }}>
          
          <h3 className="text-white font-semibold text-sm sm:text-base tracking-wide leading-tight mb-1">
            {product.title}
          </h3>
          <div
            className="flex items-center gap-2 transition-all duration-400"
            style={{
              opacity: hovered ? 1 : 0.6,
              transform: hovered ? 'translateY(0)' : 'translateY(4px)',
              transition: 'opacity 0.4s ease 0.08s, transform 0.4s ease 0.08s'
            }}>
            
            <div className="h-px w-5 bg-[#C9A84C]" />
            <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9A84C]">
              {product.finish}
            </span>
          </div>
        </div>
      </div>

      {/* Corner accent lines on hover */}
      <span
        className="absolute top-0 left-0 w-8 h-8 border-t border-l transition-all duration-300 pointer-events-none"
        style={{ borderColor: hovered ? 'rgba(201,168,76,0.6)' : 'transparent' }} />
      
      <span
        className="absolute bottom-0 right-0 w-8 h-8 border-b border-r transition-all duration-300 pointer-events-none"
        style={{ borderColor: hovered ? 'rgba(201,168,76,0.6)' : 'transparent' }} />
      
    </div>);

}

export default function SanitaryWareSuppliersSection() {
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

  return (
    <section
      className="py-24 px-4 sm:px-8 lg:px-16 border-t border-white/5"
      style={{ backgroundColor: '#f8f6f2' }}>
      
      {/* Section Header */}
      <div
        ref={headerRef}
        className="max-w-5xl mx-auto text-center mb-16"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease'
        }}>
        
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span
            className="text-xs font-semibold tracking-[0.32em] uppercase"
            style={{ color: '#C9A84C' }}>
            
            Premium Collection
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mb-5"
          style={{ color: '#1a1a1a' }}>
          
          Sanitary Ware &{' '}
          <span className="font-semibold" style={{ color: '#C9A84C' }}>
            Bathroom Fixtures
          </span>
        </h2>

        <p
          className="text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          style={{ color: '#6b6b6b' }}>
          
          A curated showcase of ultra-premium sanitary ware — from freestanding bathtubs and rain shower systems to designer washbasins and gold-finish accessories, presented in world-class bathroom environments.
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <div className="h-px w-20 bg-[#C9A84C]/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/50" />
          <div className="h-px w-20 bg-[#C9A84C]/30" />
        </div>
      </div>

      {/* Bento Grid */}
      <div
        className="max-w-7xl mx-auto"
        style={{
          opacity: headerVisible ? 1 : 0,
          transition: 'opacity 0.6s ease 0.3s'
        }}>
        
        {/* Row 1: wide + tall + normal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          {/* Wide tile spanning 2 cols */}
          <div className="lg:col-span-2">
            <ProductTile product={sanitaryProducts[0]} index={0} />
          </div>
          {/* Tall tile — row-span handled via min-height */}
          <div className="row-span-2">
            <ProductTile product={sanitaryProducts[1]} index={1} />
          </div>
        </div>

        {/* Row 2: two normal tiles beside the tall */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          <ProductTile product={sanitaryProducts[2]} index={2} />
          <ProductTile product={sanitaryProducts[3]} index={3} />
          {/* Tall tile */}
          <div className="hidden lg:block row-span-2">
            <ProductTile product={sanitaryProducts[4]} index={4} />
          </div>
        </div>

        {/* Row 3: three normal tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          <ProductTile product={sanitaryProducts[5]} index={5} />
          <ProductTile product={sanitaryProducts[6]} index={6} />
          <ProductTile product={sanitaryProducts[4]} index={7} />
        </div>

        {/* Row 4: three normal tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
          <ProductTile product={sanitaryProducts[7]} index={8} />
          <ProductTile product={sanitaryProducts[8]} index={9} />
          <ProductTile product={sanitaryProducts[9]} index={10} />
        </div>

        {/* Row 5: wide + normal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="lg:col-span-2">
            <ProductTile product={sanitaryProducts[11]} index={11} />
          </div>
          <ProductTile product={sanitaryProducts[10]} index={12} />
        </div>
      </div>

      {/* Partners strip */}
      <div
        className="max-w-5xl mx-auto mt-20"
        style={{
          opacity: headerVisible ? 1 : 0,
          transition: 'opacity 0.7s ease 0.6s'
        }}>
        
        <div className="flex items-center gap-6 mb-8">
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.2 }} />
          <span
            className="text-xs tracking-[0.28em] uppercase font-medium"
            style={{ color: '#9a9a9a' }}>
            
            Our Sanitary Ware Partners
          </span>
          <div className="h-px flex-1" style={{ backgroundColor: '#C9A84C', opacity: 0.2 }} />
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
          {['KERAVIT', 'GROHE', 'SAUDI CERAMICS', 'GOCCE', 'STRATOZ', 'SCHMIDT', 'EDGE', 'TAGUS'].map(
            (brand, i) =>
            <div
              key={brand}
              className="flex items-center justify-center py-3 px-2 border text-center"
              style={{
                borderColor: 'rgba(201,168,76,0.15)',
                backgroundColor: 'rgba(255,255,255,0.6)',
                animationDelay: `${i * 0.05}s`
              }}>
              
                <span
                className="text-[9px] font-bold tracking-[0.22em] uppercase leading-tight"
                style={{ color: '#5a5a5a' }}>
                
                  {brand}
                </span>
              </div>

          )}
        </div>
      </div>
    </section>);

}