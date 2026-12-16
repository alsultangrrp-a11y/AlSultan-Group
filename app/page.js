export default function Home() {
  return (
    <main>
      <h1>Al Sultan Group</h1>
      <p>Welcome to our website</p>
    </main>
  );
}

'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturedProducts from './components/FeaturedProducts';
import PortfolioSection from './components/PortfolioSection';
import WhyChooseUs from './components/WhyChooseUs';
import CTASection from './components/CTASection';
import ScrollAnimationInit from './components/ScrollAnimationInit';
import Link from 'next/link';
import KeyNumbersSection from './components/KeyNumbersSection';

export default function HomepagePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturedProducts />
        <PortfolioSection />
        <WhyChooseUs />
        <KeyNumbersSection />

        {/* Quick Links Bar */}
        <section className="py-20 lg:py-28 bg-luxury-cream border-t border-gold/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-16">
            <div className="flex items-center gap-4 mb-12 animate-on-scroll">
              <div className="gold-rule-solid w-10" />
              <span className="text-xs uppercase text-muted-foreground font-medium" style={{ letterSpacing: '0.26em' }}>
                Explore More
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { label: 'About Us', href: '/about', desc: 'Our story & values' },
                { label: 'Collections', href: '/products', desc: 'Porcelain, marble & more' },
                { label: 'Our Projects', href: '/our-work', desc: 'UAE portfolio' },
                { label: 'Why Choose Us', href: '/why-us', desc: 'The Al Sultan standard' },
              ].map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="quick-link-card group flex flex-col gap-3 p-7 border border-gold/12 bg-white animate-on-scroll"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="gold-rule-solid w-6 group-hover:w-12 transition-all duration-400" />
                  <p
                    className="font-serif text-foreground group-hover:text-gold transition-colors duration-400"
                    style={{ fontSize: '1.15rem', fontWeight: 400, letterSpacing: '-0.01em' }}
                  >
                    {item.label}
                  </p>
                  <p className="text-muted-foreground text-xs uppercase tracking-wide" style={{ letterSpacing: '0.12em' }}>
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
      <ScrollAnimationInit />
    </>
  );
}
