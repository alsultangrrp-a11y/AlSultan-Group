'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';

// ── HERO COVER SLIDES (minimal — 4 strong visuals) ──────────────────────────
interface HeroSlide {
  src: string;
  alt: string;
}

const heroSlides: HeroSlide[] = [
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_11.53.07_AM-1778563663376.jpeg',
    alt: 'Al Sultan Group luxury showroom interior with premium surface displays',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778141873709.jpeg',
    alt: 'Premium porcelain slab display in Al Sultan showroom',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.33_PM-1778141934482.jpeg',
    alt: 'Luxury tile collection showroom display wall',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.39.19_PM-1778161168415.jpeg',
    alt: 'Architectural showroom space with premium materials on display',
  },
];

// ── GALLERY IMAGES (~25 premium showroom images) ─────────────────────────────
interface GalleryImage {
  src: string;
  alt: string;
  span?: 'wide' | 'tall' | 'normal';
}

const galleryImages: GalleryImage[] = [
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_11.40.54_AM__1_-1778507035839.jpeg',
    alt: 'Premium porcelain tiles displayed in luxury showroom setting',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_6.45.42_PM__1_-1778506865971.jpeg',
    alt: 'Large format porcelain slab architectural display in showroom',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_11.40.54_AM-1778507381856.jpeg',
    alt: 'Marble staircase showroom feature display with premium finish',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM-1778507472190.jpeg',
    alt: 'Luxury bathroom sanitary ware showroom display wall',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778507217534.jpeg',
    alt: 'White luxury slab in premium bathroom setting display',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM__1_-1778507491355.jpeg',
    alt: 'Freestanding bathtub in marble villa bathroom showroom',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM__1_-1778507296236.jpeg',
    alt: 'Showroom display of premium marble and stone surfaces',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-12_at_9.20.30_AM__1_-1778563769710.jpeg',
    alt: 'Curated showroom collection of luxury porcelain tiles',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.10_PM-1778507503836.jpeg',
    alt: 'Premium showroom interior with architectural material displays',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-12_at_9.20.30_AM-1778563759978.jpeg',
    alt: 'Showroom display featuring luxury stone and tile collections',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-12_at_9.23.28_AM-1778563734768.jpeg',
    alt: 'Al Sultan showroom premium surface material display',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM-1778507529831.jpeg',
    alt: 'Luxury showroom interior with premium tile wall display',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM__2_-1778507240599.jpeg',
    alt: 'Showroom architectural display of premium slab surfaces',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.33_PM-1778506924635.jpeg',
    alt: 'Premium tile and stone showroom display in Al Sultan',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.39.19_PM-1778506888081.jpeg',
    alt: 'Showroom display of luxury porcelain and marble collections',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_12.47.21_PM-1778160965892.jpeg',
    alt: 'Al Sultan showroom curated luxury surface display',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.49.53_PM-1778161037702.jpeg',
    alt: 'Premium showroom display of architectural stone materials',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778160712780.jpeg',
    alt: 'Luxury showroom interior with premium tile and slab displays',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_12.47.21_PM-1778164303548.jpeg',
    alt: 'Showroom display featuring premium marble and porcelain',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM-1778164510415.jpeg',
    alt: 'Al Sultan showroom premium architectural surface collection',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778164460824.jpeg',
    alt: 'Luxury showroom display of premium stone and tile surfaces',
    span: 'wide',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.33_PM-1778165395917.jpeg',
    alt: 'Showroom interior with curated premium material displays',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM-1778164477226.jpeg',
    alt: 'Premium showroom display of luxury porcelain slab collection',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-04-30_at_12.47.21_PM-1778165491313.jpeg',
    alt: 'Al Sultan luxury showroom architectural material display',
    span: 'normal',
  },
  {
    src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778164489648.jpeg',
    alt: 'Showroom premium surface display with luxury tile collections',
    span: 'wide',
  },
];

const AUTOPLAY_INTERVAL = 6000;
const TRANSITION_DURATION = 900;

// ── LIGHTBOX MODAL ────────────────────────────────────────────────────────────
interface LightboxProps {
  images: GalleryImage[];
  initialIndex: number;
  onClose: () => void;
}

function LightboxModal({ images, initialIndex, onClose }: LightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const touchStartX = useRef(0);

  useEffect(() => {
    // Trigger open animation
    const t = requestAnimationFrame(() => setIsVisible(true));
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(t);
      document.body.style.overflow = '';
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setIsVisible(false);
    setTimeout(onClose, 380);
  }, [onClose]);

  const goNext = useCallback(() => {
    setActiveIndex(i => (i + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setActiveIndex(i => (i - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleClose, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const currentImage = images[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        background: `rgba(0,0,0,${isVisible ? 0.96 : 0})`,
        transition: 'background 0.38s cubic-bezier(0.16,1,0.3,1)',
        backdropFilter: isVisible ? 'blur(12px)' : 'blur(0px)',
      }}
      onClick={handleClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Image container */}
      <div
        className="relative flex items-center justify-center w-full h-full px-4 sm:px-16"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(16px)',
          transition: 'opacity 0.38s cubic-bezier(0.16,1,0.3,1), transform 0.38s cubic-bezier(0.16,1,0.3,1)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Main image */}
        <div
          className="relative"
          style={{
            maxWidth: 'min(90vw, 1200px)',
            maxHeight: '88vh',
            width: '100%',
            height: '100%',
          }}
        >
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            style={{
              display: 'block',
              maxWidth: '100%',
              maxHeight: '88vh',
              width: 'auto',
              height: 'auto',
              margin: '0 auto',
              objectFit: 'contain',
              imageRendering: 'auto',
              boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
            }}
            draggable={false}
          />
        </div>
      </div>

      {/* Close button */}
      <button
        className="absolute top-5 right-5 z-10 flex items-center justify-center group transition-all duration-300"
        style={{
          width: '44px',
          height: '44px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.14)',
          borderRadius: '1px',
          backdropFilter: 'blur(8px)',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.38s ease 0.1s, background 0.2s',
        }}
        onClick={handleClose}
        aria-label="Close lightbox"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5"
          className="transition-transform duration-300 group-hover:rotate-90">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Prev arrow */}
      {images.length > 1 && (
        <button
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center group transition-all duration-300 hover:scale-105"
          style={{
            width: '48px',
            height: '48px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '1px',
            backdropFilter: 'blur(10px)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.38s ease 0.15s, background 0.2s, transform 0.2s',
          }}
          onClick={e => { e.stopPropagation(); goPrev(); }}
          aria-label="Previous image"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"
            className="transition-transform duration-300 group-hover:-translate-x-0.5">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}

      {/* Next arrow */}
      {images.length > 1 && (
        <button
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center group transition-all duration-300 hover:scale-105"
          style={{
            width: '48px',
            height: '48px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '1px',
            backdropFilter: 'blur(10px)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.38s ease 0.15s, background 0.2s, transform 0.2s',
          }}
          onClick={e => { e.stopPropagation(); goNext(); }}
          aria-label="Next image"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"
            className="transition-transform duration-300 group-hover:translate-x-0.5">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}

      {/* Counter */}
      {images.length > 1 && (
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.38s ease 0.2s',
          }}
        >
          <span
            style={{
              fontSize: '0.55rem',
              letterSpacing: '0.3em',
              fontWeight: 300,
              color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(images.length).padStart(2, '0')}
          </span>
        </div>
      )}

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-3"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.38s ease 0.25s',
            maxWidth: '90vw',
            overflowX: 'auto',
          }}
        >
          {images.map((img, i) => (
            <button
              key={i}
              onClick={e => { e.stopPropagation(); setActiveIndex(i); }}
              style={{
                width: i === activeIndex ? '32px' : '20px',
                height: '3px',
                borderRadius: '2px',
                background: i === activeIndex ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.22)',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                flexShrink: 0,
                transition: 'width 0.3s ease, background 0.3s ease',
              }}
              aria-label={`View image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── GALLERY ITEM ──────────────────────────────────────────────────────────────
function GalleryItem({
  image,
  index,
  aspectRatio,
  onClick,
}: {
  image: GalleryImage;
  index: number;
  aspectRatio: string;
  onClick?: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden group"
      style={{
        aspectRatio,
        background: '#e8e4df',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.99)',
        transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1) ${(index % 10) * 0.045}s, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${(index % 10) * 0.045}s`,
        cursor: onClick ? 'pointer' : 'default',
      }}
      onClick={onClick}
    >
      <AppImage
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.18) 100%)' }}
      />
      {/* Zoom hint icon */}
      {onClick && (
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '1px',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

// ── SHOWROOM GALLERY SECTION ──────────────────────────────────────────────────
function ShowroomGallerySection() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      style={{
        background: '#f7f5f2',
        paddingTop: '2rem',
        paddingBottom: '2.5rem',
      }}
    >
      {/* Section header */}
      <div
        ref={headerRef}
        className="flex flex-col items-center text-center px-6 mb-4"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div className="flex items-center gap-4 mb-2">
          <div style={{ width: '24px', height: '1px', background: 'rgba(0,0,0,0.12)' }} />
          <span
            className="uppercase"
            style={{
              fontSize: '0.5rem',
              letterSpacing: '0.46em',
              fontWeight: 400,
              color: '#9a8060',
            }}
          >
            Showroom Gallery
          </span>
          <div style={{ width: '24px', height: '1px', background: 'rgba(0,0,0,0.12)' }} />
        </div>

        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(1.2rem, 2.2vw, 1.85rem)',
            fontWeight: 300,
            letterSpacing: '-0.02em',
            color: '#1a1a1a',
            lineHeight: 1.15,
            marginBottom: '0.35rem',
          }}
        >
          Explore Our{' '}
          <em style={{ fontStyle: 'italic', color: '#9a8060' }}>Collection</em>
        </h2>

        <p
          style={{
            fontSize: 'clamp(0.7rem, 0.85vw, 0.78rem)',
            fontWeight: 300,
            lineHeight: 1.7,
            color: '#7a7a7a',
            maxWidth: '320px',
          }}
        >
          A curated visual walkthrough of our Al Ain showroom — premium surfaces, architectural materials, and refined design.
        </p>
      </div>

      {/* ── LUXURY COMPACT GALLERY ── */}
      <div
        className="px-3 sm:px-4 lg:px-5"
        style={{ maxWidth: '1100px', margin: '0 auto' }}
      >

        {/* ROW 1 — 3 columns: tall left + 2 stacked center + wide right */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr 1.5fr',
            gridTemplateRows: 'auto auto',
            gap: '3px',
            marginBottom: '3px',
          }}
        >
          {/* Left tall — spans 2 rows */}
          <div style={{ gridRow: 'span 2' }}>
            <GalleryItem image={galleryImages[0]} index={0} aspectRatio="2/3" onClick={() => openLightbox(0)} />
          </div>
          <GalleryItem image={galleryImages[1]} index={1} aspectRatio="4/3" onClick={() => openLightbox(1)} />
          {/* Right wide — spans 2 rows */}
          <div style={{ gridRow: 'span 2' }}>
            <GalleryItem image={galleryImages[2]} index={2} aspectRatio="3/4" onClick={() => openLightbox(2)} />
          </div>
          <GalleryItem image={galleryImages[3]} index={3} aspectRatio="4/3" onClick={() => openLightbox(3)} />
        </div>

        {/* ROW 2 — 4 equal columns, compact landscape */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr',
            gap: '3px',
            marginBottom: '3px',
          }}
        >
          <GalleryItem image={galleryImages[4]} index={4} aspectRatio="5/4" onClick={() => openLightbox(4)} />
          <GalleryItem image={galleryImages[5]} index={5} aspectRatio="5/4" onClick={() => openLightbox(5)} />
          <GalleryItem image={galleryImages[6]} index={6} aspectRatio="5/4" onClick={() => openLightbox(6)} />
          <GalleryItem image={galleryImages[7]} index={7} aspectRatio="5/4" onClick={() => openLightbox(7)} />
        </div>

        {/* ROW 3 — Mirror of row 1: wide left + 2 stacked center + tall right */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1.15fr',
            gridTemplateRows: 'auto auto',
            gap: '3px',
            marginBottom: '3px',
          }}
        >
          {/* Left wide — spans 2 rows */}
          <div style={{ gridRow: 'span 2' }}>
            <GalleryItem image={galleryImages[8]} index={8} aspectRatio="3/4" onClick={() => openLightbox(8)} />
          </div>
          <GalleryItem image={galleryImages[9]} index={9} aspectRatio="4/3" onClick={() => openLightbox(9)} />
          {/* Right tall — spans 2 rows */}
          <div style={{ gridRow: 'span 2' }}>
            <GalleryItem image={galleryImages[10]} index={10} aspectRatio="2/3" onClick={() => openLightbox(10)} />
          </div>
          <GalleryItem image={galleryImages[11]} index={11} aspectRatio="4/3" onClick={() => openLightbox(11)} />
        </div>

        {/* ROW 4 — 5 compact equal columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr 1fr 1.2fr 1fr',
            gap: '3px',
          }}
        >
          <GalleryItem image={galleryImages[12]} index={12} aspectRatio="4/3" onClick={() => openLightbox(12)} />
          <GalleryItem image={galleryImages[13]} index={13} aspectRatio="4/3" onClick={() => openLightbox(13)} />
          <GalleryItem image={galleryImages[14]} index={14} aspectRatio="4/3" onClick={() => openLightbox(14)} />
          <GalleryItem image={galleryImages[15]} index={15} aspectRatio="4/3" onClick={() => openLightbox(15)} />
          <GalleryItem image={galleryImages[16]} index={16} aspectRatio="4/3" onClick={() => openLightbox(16)} />
        </div>
      </div>

      {/* Bottom CTA */}
      <div
        className="flex flex-col items-center mt-6 px-6"
        style={{
          opacity: headerVisible ? 1 : 0,
          transition: 'opacity 1s ease 0.4s',
        }}
      >
        <div className="flex items-center gap-4 mb-3">
          <div style={{ width: '28px', height: '1px', background: 'rgba(0,0,0,0.12)' }} />
          <span
            style={{
              fontSize: '0.5rem',
              letterSpacing: '0.3em',
              fontWeight: 400,
              color: '#9a8060',
              textTransform: 'uppercase',
            }}
          >
            Al Sultan Group · Al Ain, UAE
          </span>
          <div style={{ width: '28px', height: '1px', background: 'rgba(0,0,0,0.12)' }} />
        </div>
        <p
          className="font-serif text-center mb-4"
          style={{
            fontSize: 'clamp(0.85rem, 1.2vw, 0.95rem)',
            fontWeight: 300,
            color: '#1a1a1a',
            letterSpacing: '-0.01em',
          }}
        >
          Experience the showroom in person.
        </p>
        <a
          href="#contact-form"
          className="inline-flex items-center gap-3 transition-all duration-300 hover:opacity-80"
          style={{
            fontSize: '0.56rem',
            letterSpacing: '0.26em',
            fontWeight: 400,
            background: '#1a1a1a',
            color: '#fff',
            padding: '0.75rem 1.7rem',
            borderRadius: '1px',
            textTransform: 'uppercase',
          }}
        >
          Book a Visit
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <LightboxModal
          images={galleryImages}
          initialIndex={lightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function ShowroomVideoSection() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const dragStartX = useRef(0);
  const isDraggingRef = useRef(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goTo = useCallback((index: number, dir: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setPrev(current);
    setCurrent(index);
    setProgressKey(k => k + 1);
    setTimeout(() => {
      setPrev(null);
      setIsAnimating(false);
    }, TRANSITION_DURATION);
  }, [current, isAnimating]);

  const goNext = useCallback(() => {
    goTo((current + 1) % heroSlides.length, 'next');
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length, 'prev');
  }, [current, goTo]);

  const resetAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(goNext, AUTOPLAY_INTERVAL);
  }, [goNext]);

  useEffect(() => {
    autoplayRef.current = setInterval(goNext, AUTOPLAY_INTERVAL);
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current); };
  }, [goNext]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { goNext(); resetAutoplay(); }
      if (e.key === 'ArrowLeft') { goPrev(); resetAutoplay(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev, resetAutoplay]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
      if (dx < 0) { goNext(); resetAutoplay(); }
      else { goPrev(); resetAutoplay(); }
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = false;
    dragStartX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (Math.abs(e.clientX - dragStartX.current) > 8) {
      isDraggingRef.current = true;
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 44) {
      if (dx < 0) { goNext(); resetAutoplay(); }
      else { goPrev(); resetAutoplay(); }
    }
  };

  const total = heroSlides.length;

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════════
          PART 1 — MINIMAL LUXURY HERO COVER
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        ref={sectionRef}
        className="relative overflow-hidden"
        style={{ background: '#080808' }}
      >
        {/* ── MAIN SLIDER VIEWPORT ── */}
        <div
          className="relative w-full select-none"
          style={{
            height: 'clamp(520px, 88vh, 920px)',
            cursor: 'grab',
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* SLIDES */}
          {heroSlides.map((slide, i) => {
            const isActive = i === current;
            const isPrev = i === prev;
            if (!isActive && !isPrev) return null;

            return (
              <div
                key={i}
                className="absolute inset-0"
                style={{
                  zIndex: isActive ? 2 : 1,
                  transform: isActive
                    ? isAnimating
                      ? direction === 'next' ? 'translateX(100%)' : 'translateX(-100%)'
                      : 'translateX(0%)'
                    : isAnimating
                      ? direction === 'next' ? 'translateX(-5%)' : 'translateX(5%)'
                      : 'translateX(0%)',
                  transition: isAnimating
                    ? `transform ${TRANSITION_DURATION}ms cubic-bezier(0.77,0,0.175,1)`
                    : 'none',
                }}
              >
                {/* Image with Ken Burns */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    transform: isActive && !isAnimating ? 'scale(1.04)' : 'scale(1)',
                    transition: `transform ${AUTOPLAY_INTERVAL + 1000}ms cubic-bezier(0.25,0.46,0.45,0.94)`,
                  }}
                >
                  <AppImage
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                </div>

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.72) 100%)',
                    zIndex: 1,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, transparent 60%)',
                    zIndex: 1,
                  }}
                />
              </div>
            );
          })}

          {/* ── TOP BAR ── */}
          <div
            className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 lg:px-16 pt-8 pointer-events-none"
            style={{
              opacity: mounted && isVisible ? 1 : 0,
              transition: 'opacity 1.2s ease 0.4s',
            }}
          >
            <div className="flex items-center gap-3">
              <div style={{ width: '24px', height: '1px', background: 'rgba(255,255,255,0.4)' }} />
              <span
                className="text-white/50 uppercase"
                style={{ fontSize: '0.56rem', letterSpacing: '0.38em', fontWeight: 300 }}
              >
                Al Sultan Group · Showroom
              </span>
            </div>
            <span
              className="text-white/30 font-light hidden sm:block"
              style={{ fontSize: '0.56rem', letterSpacing: '0.22em' }}
            >
              {String(current + 1).padStart(2, '0')}&nbsp;/&nbsp;{String(total).padStart(2, '0')}
            </span>
          </div>

          {/* ── HERO TEXT ── */}
          <div className="absolute inset-0 z-10 flex flex-col justify-end px-6 md:px-12 lg:px-20 pb-20 md:pb-24 pointer-events-none">
            <div
              style={{
                opacity: mounted && isVisible ? 1 : 0,
                transform: mounted && isVisible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 1.1s cubic-bezier(0.16,1,0.3,1) 0.25s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.25s',
              }}
            >
              <h2
                className="font-serif text-white leading-none mb-4"
                style={{
                  fontSize: 'clamp(2.2rem, 5vw, 4.8rem)',
                  fontWeight: 300,
                  letterSpacing: '-0.025em',
                  maxWidth: '620px',
                }}
              >
                Showroom
                <br />
                <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.75)' }}>Experience</em>
              </h2>
              <p
                className="text-white/40"
                style={{
                  fontSize: 'clamp(0.8rem, 1.05vw, 0.92rem)',
                  fontWeight: 300,
                  lineHeight: 1.95,
                  maxWidth: '360px',
                }}
              >
                A curated space where world-class surfaces and architectural vision come together in Al Ain.
              </p>
            </div>

            {/* CTA */}
            <div
              className="mt-8 pointer-events-auto"
              style={{
                opacity: mounted && isVisible ? 1 : 0,
                transition: 'opacity 1s ease 0.55s',
              }}
            >
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 transition-all duration-300 hover:bg-white/10"
                style={{
                  fontSize: '0.58rem',
                  letterSpacing: '0.26em',
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.65)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  padding: '0.85rem 2rem',
                  borderRadius: '1px',
                  textTransform: 'uppercase',
                }}
              >
                Visit Showroom
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── ARROW NAVIGATION ── */}
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center group transition-all duration-300 hover:scale-105"
            style={{
              width: '48px',
              height: '48px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '1px',
              backdropFilter: 'blur(10px)',
            }}
            onClick={(e) => { e.stopPropagation(); goPrev(); resetAutoplay(); }}
            aria-label="Previous slide"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"
              className="transition-transform duration-300 group-hover:-translate-x-0.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center group transition-all duration-300 hover:scale-105"
            style={{
              width: '48px',
              height: '48px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '1px',
              backdropFilter: 'blur(10px)',
            }}
            onClick={(e) => { e.stopPropagation(); goNext(); resetAutoplay(); }}
            aria-label="Next slide"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5"
              className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* ── PAGINATION DOTS ── */}
          <div
            className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
            style={{
              opacity: mounted && isVisible ? 1 : 0,
              transition: 'opacity 1s ease 0.65s',
            }}
          >
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => { goTo(i, i > current ? 'next' : 'prev'); resetAutoplay(); }}
                aria-label={`Go to slide ${i + 1}`}
                className="transition-all duration-500"
                style={{
                  width: i === current ? '26px' : '5px',
                  height: '5px',
                  borderRadius: '3px',
                  background: i === current ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.22)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
          </div>

          {/* ── PROGRESS BAR ── */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20"
            style={{ height: '2px', background: 'rgba(255,255,255,0.05)' }}
          >
            <div
              key={progressKey}
              style={{
                height: '100%',
                background: 'rgba(255,255,255,0.35)',
                animation: `sliderProgress ${AUTOPLAY_INTERVAL}ms linear forwards`,
              }}
            />
          </div>
        </div>

        <style jsx global>{`
          @keyframes sliderProgress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════
          PART 2 — PREMIUM SHOWROOM GALLERY
      ══════════════════════════════════════════════════════════════════════ */}
      <ShowroomGallerySection />
    </>
  );
}
