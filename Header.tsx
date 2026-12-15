'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';


const navLinks = [
  { label: 'Home', href: '/homepage' },
  { label: 'About', href: '/about' },
  { label: 'Collections', href: '/products' },
  { label: 'Projects', href: '/our-work' },
  { label: 'Why Us', href: '/why-us' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'nav-scrolled py-4' : 'py-7 bg-transparent'
        }`}>
        <div className="beam-border-h" />
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-3 group">
            <AppLogo
              size={34}
              className="transition-opacity duration-300 group-hover:opacity-75"
            />
            <span
              className="font-serif text-xl text-white uppercase"
              style={{ letterSpacing: '0.18em', fontWeight: 300 }}>
              Al Sultan Group
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className={`text-xs uppercase font-medium transition-all duration-300 relative group ${
                  pathname === link?.href
                    ? 'text-gold' :'text-white/65 hover:text-white'
                }`}
                style={{ letterSpacing: '0.18em' }}>
                {link?.label}
                {/* Underline accent */}
                <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                  pathname === link?.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}

            {/* Social Icons */}
            <div className="flex items-center gap-3.5">
              <a
                href="https://www.instagram.com/alsultangroup.ae?igsh=aWFpZXlqOXRsenhm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group flex items-center justify-center w-9 h-9 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_16px_rgba(212,175,55,0.5)] hover:bg-gold/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/alsultangroup.ae?mibextid=wwXIfr&rdid=7Y5vPVQ65poHrwIu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CRhkNeQrJ%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="group flex items-center justify-center w-9 h-9 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_16px_rgba(212,175,55,0.5)] hover:bg-gold/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@al.sultan.group?_t=ZS-8yXifKJZ3TU&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="group flex items-center justify-center w-9 h-9 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_16px_rgba(212,175,55,0.5)] hover:bg-gold/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>

            <Link
              href="/contact"
              className="btn-gold text-xs uppercase font-semibold px-6 py-2.5"
              style={{ letterSpacing: '0.18em' }}>
              Enquire
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 z-50 relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-white transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-luxury-black/97 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}>
        <div className="flex flex-col items-center gap-8">
          {navLinks?.map((link, i) => (
            <Link
              key={link?.href}
              href={link?.href}
              className={`font-serif text-3xl tracking-wide transition-colors duration-300 ${
                pathname === link?.href ? 'text-gold' : 'text-white hover:text-gold'
              }`}
              style={{ transitionDelay: `${i * 60}ms`, fontWeight: 300 }}>
              {link?.label}
            </Link>
          ))}
          <div className="gold-rule w-28 my-4" />
          <Link
            href="/contact"
            className="btn-gold text-xs uppercase font-semibold px-10 py-3.5"
            style={{ letterSpacing: '0.2em' }}>
            Enquire Now
          </Link>
          {/* Mobile Social Icons */}
          <div className="flex items-center gap-5 mt-2">
            <a
              href="https://www.instagram.com/alsultangroup.ae?igsh=aWFpZXlqOXRsenhm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_18px_rgba(212,175,55,0.5)] hover:bg-gold/10">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/alsultangroup.ae?mibextid=wwXIfr&rdid=7Y5vPVQ65poHrwIu&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CRhkNeQrJ%2F%3Fmibextid%3DwwXIfr#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_18px_rgba(212,175,55,0.5)] hover:bg-gold/10">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@al.sultan.group?_t=ZS-8yXifKJZ3TU&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/40 text-white/75 transition-all duration-300 hover:border-gold hover:text-gold hover:scale-110 hover:shadow-[0_0_18px_rgba(212,175,55,0.5)] hover:bg-gold/10">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}