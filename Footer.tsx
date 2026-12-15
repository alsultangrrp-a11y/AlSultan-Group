import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-luxury-black border-t border-gold/15 pt-24 pb-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Top gold rule */}
        <div className="gold-rule mb-16 opacity-30" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 lg:gap-16 mb-20">

          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <AppLogo size={32} onClick={() => {}} />
              <span
                className="font-serif text-lg text-white uppercase"
                style={{ letterSpacing: '0.18em', fontWeight: 300 }}>
                Al Sultan Group
              </span>
            </div>
            <p className="text-xs text-white/28 leading-relaxed max-w-xs" style={{ lineHeight: 1.9 }}>
              The UAE&rsquo;s premier supplier of luxury porcelain, marble, and sanitary solutions. Sourced from Spain, Italy, India, and Egypt. Delivered with precision.
            </p>
            <div className="gold-rule w-28 opacity-50" />
            <div className="space-y-2.5">
              <p className="text-xs text-white/35 tracking-wide">Al Ain – Industrial Area, UAE</p>
              <p className="text-xs text-white/35 tracking-wide">info@alsultangroup.ae</p>
              <p className="text-xs text-white/35 tracking-wide">Sat – Thu: 9:00 AM – 7:00 PM</p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 pt-2">
              <p className="text-xs text-gold/70 uppercase tracking-widest mr-1" style={{ letterSpacing: '0.22em' }}>Follow</p>
              <a
                href="https://www.instagram.com/alsultangroup.ae?igsh=aWFpZXlqOXRsenhm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Sultan Group on Instagram"
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/35 text-white/70 hover:text-gold hover:border-gold hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] hover:bg-gold/10 transition-all duration-300 hover:scale-110"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/alsultangroup.ae?mibextid=wwXIfr&rdid=7Y5vPVQ65poHrwIu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CRhkNeQrJ%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Sultan Group on Facebook"
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/35 text-white/70 hover:text-gold hover:border-gold hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] hover:bg-gold/10 transition-all duration-300 hover:scale-110"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.tiktok.com/@al.sultan.group?_t=ZS-8yXifKJZ3TU&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Al Sultan Group on TikTok"
                className="group flex items-center justify-center w-10 h-10 rounded-full border border-white/35 text-white/70 hover:text-gold hover:border-gold hover:shadow-[0_0_18px_rgba(212,175,55,0.45)] hover:bg-gold/10 transition-all duration-300 hover:scale-110"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-5">
            <p className="text-xs text-gold/55 uppercase font-medium mb-1" style={{ letterSpacing: '0.22em' }}>Navigate</p>
            {[
              { label: 'Home', href: '/homepage' },
              { label: 'About Us', href: '/about' },
              { label: 'Collections', href: '/products' },
              { label: 'Projects', href: '/our-work' },
              { label: 'Why Us', href: '/why-us' },
              { label: 'Contact', href: '/contact' },
            ]?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="text-xs text-white/35 hover:text-gold transition-colors duration-300 uppercase tracking-wide"
                style={{ letterSpacing: '0.14em' }}>
                {link?.label}
              </Link>
            ))}
          </div>

          {/* Collections */}
          <div className="flex flex-col gap-5">
            <p className="text-xs text-gold/55 uppercase font-medium mb-1" style={{ letterSpacing: '0.22em' }}>Collections</p>
            {[
              'Spanish Porcelain',
              'Italian Porcelain',
              'Marble & Staircases',
              'Sanitary Ware',
              'Indian Porcelain',
              'Egyptian Porcelain',
            ]?.map((item) => (
              <Link
                key={item}
                href="/products"
                className="text-xs text-white/35 hover:text-gold transition-colors duration-300 tracking-wide"
                style={{ letterSpacing: '0.06em' }}>
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div className="gold-rule mb-10 opacity-20" />

      </div>
    </footer>
  );
}