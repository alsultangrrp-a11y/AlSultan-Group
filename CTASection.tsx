import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function CTASection() {
  return (
    <section className="relative py-36 lg:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/CT1089BI2328_ICARO120X120_ICARO_SZ4-1777989770357.jpg"
          alt="Luxury showroom interior with marble floors and elegant lighting, dim atmospheric environment, deep shadows, architectural grandeur"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/72" />
        {/* Subtle gold radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
      </div>

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.45) 40%, rgba(201,168,76,0.45) 60%, transparent 100%)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div className="animate-on-scroll">
          <div className="flex items-center justify-center gap-5 mb-10">
            <div className="gold-rule w-20" />
            <span
              className="text-gold text-xs uppercase font-medium"
              style={{ letterSpacing: '0.28em' }}>
              Visit Our Showroom
            </span>
            <div className="gold-rule w-20" />
          </div>

          <h2
            className="font-serif text-white mb-8"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 7rem)',
              lineHeight: 0.92,
              fontWeight: 300,
              letterSpacing: '-0.025em',
            }}>
            Experience the
            <br />
            <span className="italic text-gold">Difference.</span>
          </h2>

          <div className="gold-rule w-40 mx-auto my-10" />

          <p
            className="text-white/55 leading-relaxed mb-14 mx-auto"
            style={{ fontSize: '1.05rem', fontWeight: 300, maxWidth: '46ch', lineHeight: 1.85 }}>
            Our showroom in Al Ain – Industrial Area holds the UAE&rsquo;s most
            refined selection of porcelain, marble, and sanitary ware.
            Every surface, every finish — yours to touch and discover.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn-gold inline-flex items-center justify-center gap-3 text-xs uppercase font-semibold px-12 py-4"
              style={{ letterSpacing: '0.2em' }}>
              Book a Visit
            </Link>
            <Link
              href="/products"
              className="btn-outline-gold inline-flex items-center justify-center gap-3 text-xs uppercase font-medium px-12 py-4"
              style={{ letterSpacing: '0.2em' }}>
              Browse Collections
            </Link>
          </div>

          <p
            className="text-white/25 text-xs uppercase mt-12 tracking-wide"
            style={{ letterSpacing: '0.18em' }}>
            Al Ain – Industrial Area, United Arab Emirates
          </p>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px z-10"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.45) 40%, rgba(201,168,76,0.45) 60%, transparent 100%)' }} />
    </section>
  );
}