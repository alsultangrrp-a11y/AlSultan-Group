'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Supplier {
  name: string;
  abbr?: string;
  url: string;
}

interface PorcelainCategory {
  id: string;
  flag: string;
  origin: string;
  label: string;
  tagline: string;
  description: string;
  subtitle?: string;
  sizes: string[];
  suppliers: Supplier[];
  heroImage: string;
  heroAlt: string;
}

const porcelainCategories: PorcelainCategory[] = [
  {
    id: 'spanish',
    flag: '🇪🇸',
    origin: 'Spain',
    label: 'Spanish Porcelain',
    tagline: 'Premium European Elegance',
    description: 'Precision-engineered for performance and beauty — the choice of architects who demand perfection in every square metre.',
    sizes: ['60×60', '60×120', '120×120', '180×180'],
    suppliers: [
      { name: 'AZULEJOS BENADRESA', abbr: 'AB', url: 'https://www.azulejosbenadresa.com/en/' },
      { name: 'STN', url: 'https://stnceramica.es/en/company/' },
      { name: 'SPAINCER', url: 'https://www.spaincer.com/' },
      { name: 'VITACER', url: 'https://vitacer.es/products/?lang=en' },
    ],
    heroImage: '/assets/images/CT1348BI7523_AURA280X120_AURA_SZ4-1778051933836.jpg',
    heroAlt: 'Spanish large format porcelain tile in a bright luxury living room with warm golden tones and polished finish',
  },
  {
    id: 'italian',
    flag: '🇮🇹',
    origin: 'Italy',
    label: 'Italian Porcelain',
    tagline: 'Ultra-Luxury Sophistication',
    description: 'Ultra-luxury porcelain embodying the tradition of la dolce vita — exquisite marble effects and contemporary designs by renowned Italian manufacturers.',
    sizes: ['60×60', '60×120', '120×120', '180×180'],
    suppliers: [
      { name: 'GOLD ART CERAMICA', url: 'https://goldarthome.it/' },
      { name: 'ENERGIEKER', url: 'https://www.energieker.it/en/' },
      { name: 'ELIOS', url: 'https://eliosceramica.com/' },
      { name: 'RONDINE', url: 'https://www.ceramicarondine.it/en/' },
      { name: 'TONINO LAMBORGHINI', url: 'https://www.lafabbrica.it/en/tonino-lamborghini/' },
    ],
    heroImage: '/assets/images/GENESIS-Living-Floor-Cocoa-60x120-Wall-Storm-120x280-1-1778074619359.webp',
    heroAlt: 'Italian large format porcelain tile in a sophisticated hotel lobby with dramatic grey marble veining and ultra-luxury polished finish',
  },
  {
    id: 'indian',
    flag: '🇮🇳',
    origin: 'India',
    label: 'Premium Indian Porcelain',
    tagline: 'Italian Technology · Indian Craftsmanship',
    description: 'High-quality porcelain meeting the exact aesthetic and technical benchmarks of luxury at scale — manufactured with Italian technology.',
    sizes: ['60×60', '60×120', '120×120', '180×180'],
    suppliers: [
      { name: 'LARSON CERAMIC', url: 'https://www.larsonceramic.com/' },
      { name: 'BLUE ZONE', url: 'https://bluezonevitrified.com/' },
      { name: 'VALENCIA', url: 'https://www.valenciamarble.com/' },
      { name: 'VIA ROMA', url: 'https://www.viaromaceramiche.it/' },
    ],
    heroImage: '/assets/images/best-Indian-Tiles-2-1778052078695.webp',
    heroAlt: 'Premium Indian porcelain tile in a bright luxury showroom with sophisticated marble effect and high-gloss finish',
  },
  {
    id: 'egyptian',
    flag: '🇪🇬',
    origin: 'Egypt',
    label: 'Egyptian Porcelain',
    tagline: 'Reliable Quality · Distinctive Character',
    description: 'Reliable and cost-effective porcelain for residential and commercial use — earthy tones, textured finishes, and natural aesthetics.',
    sizes: ['60×60', '60×120', '120×120', '180×180'],
    suppliers: [
      { name: 'GEMMA', url: 'https://www.gemma.com.eg/' },
      { name: 'ROYAL CERAMIC', url: 'https://royalceramica.com/ar/' },
      { name: 'ART CERAMIC', url: 'https://artceramic-egypt.com/' },
    ],
    heroImage: '/assets/images/MEDLEY-Amb-Cream-Negozio-Mood-Verve-Ritual-1-1778075261248.jpeg',
    heroAlt: 'Egyptian porcelain tile with warm terracotta and beige tones in a Mediterranean-inspired residential interior with matte natural finish',
  },
];

function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <a
      href={supplier.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col items-center justify-center gap-1 border border-gray-200 bg-white px-2 py-3 text-center hover:border-[#C9A84C]/60 hover:shadow-md transition-all duration-300"
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {supplier.abbr && (
        <span className="text-[9px] font-bold text-[#C9A84C] border border-[#C9A84C]/40 px-1.5 py-0.5" style={{ letterSpacing: '0.14em' }}>
          {supplier.abbr}
        </span>
      )}
      <span className="text-center text-gray-800 font-bold group-hover:text-[#C9A84C] transition-colors duration-300" style={{ fontSize: '0.65rem', letterSpacing: '0.1em', lineHeight: 1.3 }}>
        {supplier.name}
      </span>
      <span className="flex items-center gap-1 text-[9px] text-gray-400 group-hover:text-[#C9A84C] transition-colors duration-300 font-medium" style={{ letterSpacing: '0.06em' }}>
        Visit
        <svg className="w-2 h-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 10 10" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M1.5 8.5l7-7M8.5 8.5V1.5H1.5" />
        </svg>
      </span>
    </a>
  );
}

function CategoryBlock({ category, index }: { category: PorcelainCategory; index: number }) {
  const isEven = index % 2 === 0;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ opacity: 0, transform: 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
      className="border border-gray-100 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-400"
    >
      {/* Header bar */}
      <div className="bg-[#1a1a1a] px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg">{category.flag}</span>
          <div>
            <h3 className="text-white font-serif" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', fontWeight: 300, letterSpacing: '0.02em' }}>
              {category.label}
            </h3>
            <p className="text-[#C9A84C] text-[10px] font-semibold mt-0.5" style={{ letterSpacing: '0.18em' }}>
              {category.tagline}
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 flex-wrap justify-end">
          {category.sizes.map((size) => (
            <span key={size} className="border border-[#C9A84C]/50 text-[#C9A84C] text-[9px] font-semibold px-2 py-0.5" style={{ letterSpacing: '0.1em' }}>
              {size}
            </span>
          ))}
        </div>
      </div>

      <div className={`grid lg:grid-cols-2 ${isEven ? '' : 'lg:grid-flow-dense'}`}>
        {/* Image */}
        <div className={`relative overflow-hidden group ${isEven ? '' : 'lg:col-start-2'}`} style={{ minHeight: '240px', maxHeight: '280px' }}>
          <AppImage
            src={category.heroImage}
            alt={category.heroAlt}
            fill={false}
            width={700}
            height={400}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ minHeight: '240px', maxHeight: '280px' }}
          />
        </div>

        {/* Content */}
        <div className={`flex flex-col justify-between p-5 lg:p-6 bg-white ${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
          <div>
            {category.subtitle && (
              <div className="mb-3 border-l-2 border-[#C9A84C] pl-3 py-0.5">
                <p className="text-gray-700 italic font-medium" style={{ fontSize: '0.8125rem', lineHeight: 1.55 }}>
                  {category.subtitle}
                </p>
              </div>
            )}
            <p className="text-gray-600 leading-relaxed mb-4" style={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.65 }}>
              {category.description}
            </p>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[9px] uppercase text-gray-500 font-bold" style={{ letterSpacing: '0.2em' }}>Available Sizes</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {category.sizes.map((size) => (
                  <span key={size} className="inline-flex items-center gap-1 border border-[#C9A84C]/50 bg-[#C9A84C]/5 text-[#C9A84C] px-2.5 py-1 text-[10px] font-semibold" style={{ letterSpacing: '0.1em' }}>
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[9px] uppercase text-gray-500 font-bold" style={{ letterSpacing: '0.2em' }}>Official Suppliers</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
              {category.suppliers.map((supplier) => (
                <SupplierCard key={supplier.name} supplier={supplier} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sizes */}
      <div className="sm:hidden bg-[#1a1a1a]/5 px-5 py-2.5 flex flex-wrap gap-1.5">
        {category.sizes.map((size) => (
          <span key={size} className="inline-flex items-center gap-1 border border-[#C9A84C]/50 bg-[#C9A84C]/5 text-[#C9A84C] px-2.5 py-1 text-[10px] font-semibold" style={{ letterSpacing: '0.1em' }}>
            {size}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Fade-in wrapper ──
function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transitionDelay = `${delay}ms`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} style={{ opacity: 0, transform: 'translateY(20px)', transition: `opacity 0.65s ease, transform 0.65s ease` }}>
      {children}
    </div>
  );
}

// ── Premium Slab Card ──
interface SlabProduct {
  src: string;
  alt: string;
  name: string;
  size: string;
  category: string;
  finish: string;
}

const slabProducts: SlabProduct[] = [
  {
    src: '/assets/images/AGATHOS-Reception_Anthracite-120x280-Furniture-White-120x280-1-1778074721849.jpg',
    alt: 'Agathos Anthracite large format porcelain slab 120×300 in a luxury reception area',
    name: 'Agathos Anthracite',
    size: '120×300',
    category: 'Feature Walls',
    finish: 'Polished',
  },
  {
    src: '/assets/images/stile-gallery-sm-1778488795201.jpg',
    alt: 'White Beauty large format porcelain slab 120×280 in a premium bathroom setting',
    name: 'White Beauty',
    size: '120×280',
    category: 'Bathrooms',
    finish: 'Glossy',
  },
  {
    src: '/assets/images/download__17_-1778488579453.jpg',
    alt: 'Eclipse large format porcelain slab in a contemporary architectural interior with dramatic dark tones',
    name: 'Eclipse',
    size: '120×300',
    category: 'Feature Walls',
    finish: 'Satin',
  },
];

function SlabCard({ slab, index }: { slab: SlabProduct; index: number }) {
  return (
    <FadeIn delay={index * 100}>
      <div className="group relative overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1">
        <div className="relative overflow-hidden" style={{ height: '240px' }}>
          <AppImage
            src={slab.src}
            alt={slab.alt}
            fill={false}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/25 text-white text-[9px] font-bold px-2.5 py-1 tracking-widest uppercase">
              {slab.category}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className="inline-block bg-[#C9A84C] text-white text-[9px] font-bold px-2.5 py-1 tracking-widest uppercase">
              {slab.finish}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="w-5 h-0.5 bg-[#C9A84C] mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-white font-serif mb-1.5" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', fontWeight: 300, letterSpacing: '0.02em' }}>
              {slab.name}
            </h3>
            <div className="flex items-center justify-between">
              <p className="text-white/60 text-[10px] uppercase font-semibold tracking-widest">{slab.category}</p>
              <span className="border border-[#C9A84C] text-[#C9A84C] text-[10px] font-bold px-2.5 py-0.5" style={{ letterSpacing: '0.12em' }}>
                {slab.size}
              </span>
            </div>
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#C9A84C] scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom" />
        </div>
      </div>
    </FadeIn>
  );
}

export default function PorcelainSection() {
  return (
    <section className="pt-12 pb-10 lg:pt-16 lg:pb-14 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* ── Section Header ── */}
        <FadeIn>
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-[#C9A84C]" />
              <span className="text-[10px] uppercase text-gray-500 font-bold" style={{ letterSpacing: '0.22em' }}>
                Porcelain Collections
              </span>
            </div>
            <h2 className="font-serif text-gray-900" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.6rem)', lineHeight: 1.05, fontWeight: 300 }}>
              Porcelain Tiles
              <span className="italic text-[#C9A84C] ml-3">By Origin</span>
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl" style={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.65 }}>
              Four distinct origins. Each collection curated for quality, finish, and design excellence — from European precision to premium Asian craftsmanship.
            </p>
          </div>
        </FadeIn>

        {/* ── Porcelain Categories ── */}
        <div className="space-y-4 lg:space-y-5">
          {porcelainCategories.map((category, i) => (
            <CategoryBlock key={category.id} category={category} index={i} />
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="my-10 lg:my-14 flex items-center gap-5">
          <div className="flex-1 h-px bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/20" />
          </div>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* ══ PORCELAIN SLABS ══ */}
        <div>

          {/* ── Slabs Section Header ── */}
          <FadeIn>
            <div className="mb-8 lg:mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="text-[10px] uppercase text-[#C9A84C] font-bold tracking-[0.28em]">
                  Large Format · Premium Collection
                </span>
              </div>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
                <div className="max-w-xl">
                  <h2 className="font-serif text-gray-900 mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', lineHeight: 1.05, fontWeight: 300 }}>
                    Porcelain Slabs
                    <span className="italic text-[#C9A84C] ml-3">Architectural Showcase</span>
                  </h2>
                  <p className="text-gray-600 leading-relaxed" style={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.7 }}>
                    Large-format porcelain slabs engineered for feature walls, luxury flooring, bathrooms, and bespoke countertops. Seamless surfaces that redefine architectural interiors with uncompromising precision.
                  </p>
                </div>
                <div className="flex flex-col gap-2 lg:items-end flex-shrink-0">
                  <span className="text-[9px] uppercase text-gray-400 font-bold tracking-[0.22em]">Available Formats</span>
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {['120×300', '120×280'].map((size) => (
                      <span key={size} className="inline-flex items-center gap-1.5 border border-[#C9A84C]/60 text-[#C9A84C] px-3 py-1.5 text-[10px] font-bold" style={{ letterSpacing: '0.12em' }}>
                        <span className="w-1 h-1 rounded-full bg-[#C9A84C] flex-shrink-0" />
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6 h-px bg-gradient-to-r from-[#C9A84C]/60 via-[#C9A84C]/20 to-transparent" />
            </div>
          </FadeIn>

          {/* ── Premium Slab Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {slabProducts.map((slab, idx) => (
              <SlabCard key={idx} slab={slab} index={idx} />
            ))}
          </div>

          {/* ══ BOOKMATCH COLLECTION ══ */}
          <FadeIn delay={100}>
            <div className="mt-10 lg:mt-14">
              {/* Bookmatch header label */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="text-[10px] uppercase text-[#C9A84C] font-bold tracking-[0.28em]">
                  Signature Feature
                </span>
              </div>

              {/* Bookmatch hero block */}
              <div className="relative overflow-hidden bg-[#111] group" style={{ minHeight: '380px' }}>
                <div className="absolute inset-0 overflow-hidden">
                  <AppImage
                    src="/assets/images/How-to-Create-Bookmatched-Porcelain-Slabs-1778052311392.webp"
                    alt="Bookmatched porcelain slabs showcasing perfect symmetrical veining in a luxury architectural interior"
                    fill={false}
                    width={1400}
                    height={700}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    style={{ minHeight: '380px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col justify-center h-full px-8 py-10 lg:px-14 lg:py-12 max-w-2xl">
                  <div className="inline-flex items-center gap-3 mb-5">
                    <span className="bg-[#C9A84C] text-white text-[9px] font-bold px-3 py-1.5 tracking-[0.22em] uppercase">
                      Bookmatch Collection
                    </span>
                    <div className="w-10 h-px bg-[#C9A84C]/60" />
                  </div>

                  <h2 className="font-serif text-white mb-4" style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.01em' }}>
                    Luxury Symmetry
                    <br />
                    <span className="italic text-[#C9A84C]">in Natural Stone Design</span>
                  </h2>

                  <p className="text-white/70 leading-relaxed mb-6 max-w-md" style={{ fontSize: '0.875rem', lineHeight: 1.75 }}>
                    Bookmatched porcelain slabs mirror nature's most dramatic veining patterns with perfect bilateral symmetry. Each pair is precision-cut and matched to create a seamless, architectural statement — ideal for feature walls, grand lobbies, and bespoke luxury interiors.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Perfect Symmetry', 'Luxury Veining', 'Premium Stone Aesthetics', 'Architectural Scale'].map((tag) => (
                      <span key={tag} className="border border-white/30 text-white/80 text-[9px] font-semibold px-3 py-1.5 tracking-widest uppercase backdrop-blur-sm bg-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#C9A84C] opacity-60" />
              </div>

              {/* Bookmatch detail strip */}
              <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-200 bg-white divide-y md:divide-y-0 md:divide-x divide-gray-200 mt-0">
                {[
                  { icon: '◈', title: 'Mirror-Matched Pairs', desc: 'Each slab is precision-cut from the same block to achieve perfect bilateral symmetry.' },
                  { icon: '◇', title: 'Dramatic Veining', desc: 'Showcases the full natural beauty of stone with continuous, flowing vein patterns.' },
                  { icon: '◉', title: 'Architectural Impact', desc: 'Transforms any surface into a bespoke art installation of unrivalled luxury.' },
                ].map((item) => (
                  <div key={item.title} className="px-6 py-5 group hover:bg-[#fafaf9] transition-colors duration-300">
                    <div className="text-[#C9A84C] text-lg mb-2.5 font-light">{item.icon}</div>
                    <h4 className="text-gray-900 font-semibold mb-1.5" style={{ fontSize: '0.8125rem', letterSpacing: '0.04em' }}>
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* ── Bottom CTA strip ── */}
          <FadeIn delay={80}>
            <div className="mt-8 border border-gray-200 bg-white px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-gray-900 font-serif mb-0.5" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', fontWeight: 300 }}>
                  Explore the Full Slab Catalog
                </p>
                <p className="text-gray-500 text-xs">
                  Visit our showroom to experience the full range of large-format porcelain slabs in person.
                </p>
              </div>
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="text-[10px] uppercase text-[#C9A84C] font-bold tracking-[0.2em]">
                  Al Sultan Group Showroom
                </span>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
