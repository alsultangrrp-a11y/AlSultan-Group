import React from 'react';
import Link from 'next/link';

export default function ProductsCTA() {
  return (
    <section className="py-24 bg-luxury-black">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center animate-on-scroll">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="gold-rule w-12" />
          <span
            className="text-gold text-xs uppercase tracking-luxury"
            style={{ letterSpacing: '0.25em' }}
          >
            Ready to Begin?
          </span>
          <div className="gold-rule w-12" />
        </div>
        <h2
          className="font-serif text-white mb-6"
          style={{
            fontSize: 'clamp(2rem, 4vw, 4rem)',
            fontWeight: 300,
            lineHeight: 1.05,
          }}
        >
          Bring Your Vision
          <br />
          <span className="italic text-gold">to Life.</span>
        </h2>
        <div className="gold-rule w-24 mx-auto my-8" />
        <p
          className="text-white/50 leading-relaxed mb-12 mx-auto"
          style={{ fontSize: '1rem', fontWeight: 300, maxWidth: '44ch' }}
        >
          Visit our showroom in Al Ain – Industrial Area to experience the
          full range in person. Our specialists are ready to assist.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 bg-gold text-luxury-black text-xs uppercase tracking-luxury font-semibold px-10 py-4 hover:bg-gold-light transition-all duration-300"
          style={{ letterSpacing: '0.18em' }}
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}