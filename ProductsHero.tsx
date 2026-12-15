'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function ProductsHero() {
  return (
    <section className="relative h-[60vh] min-h-[480px] flex flex-col justify-end overflow-hidden mt-0">
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/CONCRETE_OK.jpg-1778072946485.webp"
          alt="Stunning luxury interior showroom with premium building materials — marble floors, porcelain walls, and architectural lighting creating a high-end atmosphere"
          fill
          priority
          sizes="100vw"
          className="object-cover" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-16 pt-24 w-full">
        <div className="flex items-center gap-4 mb-6 animate-on-scroll">
          <div className="gold-rule-solid w-8" />
          <span
            className="text-gold text-xs uppercase tracking-luxury"
            style={{ letterSpacing: '0.25em' }}>

            Al Sultan Group
          </span>
        </div>
        <h1
          className="font-serif text-white animate-on-scroll delay-100"
          style={{
            fontSize: 'clamp(3rem, 7vw, 7rem)',
            lineHeight: 0.9,
            fontWeight: 300,
            letterSpacing: '-0.02em'
          }}>

          Our
          <br />
          <span className="italic text-gold">Collections.</span>
        </h1>
      </div>
    </section>);

}