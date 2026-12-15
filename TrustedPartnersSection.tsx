'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

// ─── Supplier Data ────────────────────────────────────────────────────────────

interface SupplierProduct {
  name: string;
  image: string;
}

interface Supplier {
  id: number;
  name: string;
  abbr: string;
  country: string;
  countryCode: string;
  flag: string;
  overview: string;
  categories: string[];
  specialties: string[];
  products: SupplierProduct[];
  linkedCategory: string;
  linkedOrigin: string;
  established?: string;
  heroImage?: string;
  website: string;
}

const supplierGroups: {
  id: string;
  region: string;
  tag: string;
  flag: string;
  description: string;
  suppliers: Supplier[];
}[] = [
  {
    id: 'spanish',
    region: 'Spanish Suppliers',
    tag: 'España',
    flag: '🇪🇸',
    description: 'World-renowned ceramic manufacturers from Valencia and Castellón — the global capital of premium porcelain.',
    suppliers: [
      {
        id: 1,
        name: 'AZULEJOS BENADRESA',
        abbr: 'AB',
        country: 'Spain',
        countryCode: 'ES',
        flag: '🇪🇸',
        overview: 'Azulejos Benadresa is a prestigious Spanish ceramic manufacturer based in Castellón, renowned for producing large-format porcelain tiles with exceptional surface quality and innovative designs that set industry benchmarks.',
        categories: ['Porcelain', 'Large Format Slabs'],
        specialties: ['Marble-Look Porcelain', 'Large Format Tiles', 'Polished Surfaces'],
        heroImage: '/assets/images/416-1778073457757.jpg',
        products: [
          { name: 'Mármol Blanco Elite', image: '/assets/images/416-1778073457757.jpg' },
          { name: 'Piedra Natural Gris', image: '/assets/images/416-1778051576657.jpg' },
          { name: 'Travertino Classico', image: '/assets/images/TRAVERTINO_01_C.jpg-1777989983092.webp' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Spanish',
        established: '1978',
        website: 'https://www.azulejosbenadresa.com/en/',
      },
      {
        id: 2,
        name: 'STN',
        abbr: 'STN',
        country: 'Spain',
        countryCode: 'ES',
        flag: '🇪🇸',
        overview: 'STN Cerámica is a globally recognized Spanish brand known for its sophisticated tile collections that blend traditional craftsmanship with modern aesthetics, serving luxury markets worldwide.',
        categories: ['Porcelain', 'Slabs'],
        specialties: ['Luxury Slabs', 'Sophisticated Collections', 'Global Distribution'],
        heroImage: '/assets/images/CT1089BI2328_ICARO120X120_ICARO_SZ4-1777989770357.jpg',
        products: [
          { name: 'Icaro Series', image: '/assets/images/CT1089BI2328_ICARO120X120_ICARO_SZ4-1777989770357.jpg' },
          { name: 'Irham Collection', image: '/assets/images/CT1185BI2667_IRHAM80X160_IRHAM_SZ4-1778051440436.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Spanish',
        established: '1989',
        website: 'https://stnceramica.es/en/company/',
      },
      {
        id: 3,
        name: 'SPAINCER',
        abbr: 'SPC',
        country: 'Spain',
        countryCode: 'ES',
        flag: '🇪🇸',
        overview: 'Spaincer is an innovative Spanish ceramic company focused on sustainable production and premium tile solutions without compromising on aesthetic quality or technical performance.',
        categories: ['Porcelain', 'Technical Tiles'],
        specialties: ['Sustainable Production', 'Technical Porcelain', 'Premium Surfaces'],
        heroImage: '/assets/images/Ambiente-CARIBBEAN-OCEAN-1777990182043.jpg',
        products: [
          { name: 'Caribbean Ocean', image: '/assets/images/Ambiente-CARIBBEAN-OCEAN-1777990182043.jpg' },
          { name: 'Caribbean White', image: '/assets/images/Ambiente-CARIBBEAN-WHITE-1777907067399.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Spanish',
        established: '2001',
        website: 'https://www.spaincer.com/',
      },
      {
        id: 4,
        name: 'VITACER',
        abbr: 'VTC',
        country: 'Spain',
        countryCode: 'ES',
        flag: '🇪🇸',
        overview: 'Vitacer is an innovative Spanish ceramic brand at the forefront of sustainable luxury, combining eco-conscious manufacturing processes with premium aesthetic collections for discerning clients.',
        categories: ['Porcelain', 'Sustainable Luxury'],
        specialties: ['Sustainable Luxury', 'Innovative Collections', 'Eco-Premium'],
        heroImage: '/assets/images/LINCOLN-LIVING-120x280_cover-h-1778074778416.webp',
        products: [
          { name: 'Lincoln Living', image: '/assets/images/LINCOLN-LIVING-120x280_cover-h-1778074778416.webp' },
          { name: 'Genesis Living', image: '/assets/images/GENESIS-Living-Floor-Cocoa-60x120-Wall-Storm-120x280-1-1778074619359.webp' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Spanish',
        established: '1980',
        website: 'https://vitacer.es/products/?lang=en#family=0&format=0&caracteristica=0&soluciontecnica=0&serie=0',
      },
    ],
  },
  {
    id: 'italian',
    region: 'Italian Suppliers',
    tag: 'Italia',
    flag: '🇮🇹',
    description: "Italy's finest ceramic houses — where centuries of artistic tradition meet cutting-edge manufacturing innovation.",
    suppliers: [
      {
        id: 5,
        name: 'GOLD ART',
        abbr: 'GA',
        country: 'Italy',
        countryCode: 'IT',
        flag: '🇮🇹',
        overview: 'Gold Art specializes in luxury decorative porcelain with an emphasis on artistic finishes, metallic accents, and bespoke collections for high-end residential and hospitality projects.',
        categories: ['Porcelain', 'Decorative Tiles'],
        specialties: ['Luxury Decorative', 'Metallic Finishes', 'Bespoke Collections'],
        heroImage: '/assets/images/pisa-gold-large-format-porcelain-tile-lifestyle-2-1777884174854.jpg',
        products: [
          { name: 'Pisa Gold Series', image: '/assets/images/pisa-gold-large-format-porcelain-tile-lifestyle-2-1777884174854.jpg' },
          { name: 'Ambiente Boticelli', image: '/assets/images/Ambiente-BOTICELLI-1778073225930.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Italian',
        established: '1992',
        website: 'https://goldarthome.it/',
      },
      {
        id: 6,
        name: 'ENERGIEKER',
        abbr: 'ENK',
        country: 'Italy',
        countryCode: 'IT',
        flag: '🇮🇹',
        overview: 'Energieker is a forward-thinking Italian ceramic brand specializing in high-performance technical porcelain with superior resistance properties, ideal for both residential and commercial applications.',
        categories: ['Porcelain', 'Technical Tiles'],
        specialties: ['High-Performance Porcelain', 'Technical Solutions', 'Commercial Grade'],
        heroImage: '/assets/images/CT1348BI7520_AURA280X120_AURA_SZ4-1777998778430.jpg',
        products: [
          { name: 'Aura 280×120', image: '/assets/images/CT1348BI7520_AURA280X120_AURA_SZ4-1777998778430.jpg' },
          { name: 'Icaro 260×120', image: '/assets/images/CT1088BI2678_ICARO260X120_ICARO_SZ4-1778051879441.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Italian',
        established: '2003',
        website: 'https://www.energieker.it/en/',
      },
      {
        id: 7,
        name: 'ELIOS',
        abbr: 'ELS',
        country: 'Italy',
        countryCode: 'IT',
        flag: '🇮🇹',
        overview: 'Elios is a prestigious Italian ceramic manufacturer known for its sophisticated collections that capture the essence of Italian design philosophy — elegance, precision, and timeless beauty.',
        categories: ['Porcelain', 'Luxury Tiles'],
        specialties: ['Italian Design', 'Luxury Collections', 'Precision Manufacturing'],
        heroImage: '/assets/images/default_cosmic_amb-1777904481919.jpg',
        products: [
          { name: 'Cosmic Collection', image: '/assets/images/default_cosmic_amb-1777904481919.jpg' },
          { name: 'Pietra Series', image: '/assets/images/default_pietra-1778051549749.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Italian',
        established: '1972',
        website: 'https://eliosceramica.com/',
      },
    ],
  },
  {
    id: 'indian',
    region: 'Indian Suppliers',
    tag: 'India',
    flag: '🇮🇳',
    description: "India's premier ceramic manufacturers delivering world-class quality with competitive excellence for global markets.",
    suppliers: [
      {
        id: 8,
        name: 'LARSON CERAMIC',
        abbr: 'LC',
        country: 'India',
        countryCode: 'IN',
        flag: '🇮🇳',
        overview: 'Larson Ceramic is a leading Indian tile manufacturer celebrated for its cutting-edge digital printing technology and extensive collection of contemporary and classic porcelain designs.',
        categories: ['Porcelain', 'Wall Tiles'],
        specialties: ['Digital Print Porcelain', 'Contemporary Designs', 'Wall & Floor Collections'],
        heroImage: '/assets/images/CONCRETE_OK.jpg-1778072946485.webp',
        products: [
          { name: 'Concrete Series', image: '/assets/images/CONCRETE_OK.jpg-1778072946485.webp' },
          { name: 'Aura Collection', image: '/assets/images/CT1348BI7520_AURA280X120_AURA_SZ4-1777997376668.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Indian',
        established: '1985',
        website: 'https://www.larsonceramic.com/',
      },
      {
        id: 9,
        name: 'BLUE ZONE',
        abbr: 'BZ',
        country: 'India',
        countryCode: 'IN',
        flag: '🇮🇳',
        overview: 'Blue Zone Vitrified is an innovative Indian ceramic company focused on premium vitrified tile solutions, offering a wide range of large-format and designer collections for luxury projects.',
        categories: ['Porcelain', 'Vitrified Tiles'],
        specialties: ['Vitrified Tiles', 'Large Format', 'Designer Collections'],
        heroImage: '/assets/images/best-Indian-Tiles-2-1778052078695.webp',
        products: [
          { name: 'Premium Collection', image: '/assets/images/best-Indian-Tiles-2-1778052078695.webp' },
          { name: 'Designer Series', image: '/assets/images/images__9_-1777994743315.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Indian',
        established: '2001',
        website: 'https://bluezonevitrified.com/uploads/catalogue/Bluezone_1200x1800mm_Product_Catalogue_Feb_23.pdf',
      },
      {
        id: 10,
        name: 'VALENCIA',
        abbr: 'VLC',
        country: 'India',
        countryCode: 'IN',
        flag: '🇮🇳',
        overview: 'Valencia Marble represents the heritage of premium stone and ceramic craftsmanship, offering timeless collections with modern technical excellence for luxury residential and commercial projects.',
        categories: ['Marble', 'Porcelain'],
        specialties: ['Heritage Collections', 'Premium Marble', 'Modern Porcelain'],
        heroImage: '/assets/images/Ambiente-VIDA-1.jpg-1777904461279.webp',
        products: [
          { name: 'Vida Collection', image: '/assets/images/Ambiente-VIDA-1.jpg-1777904461279.webp' },
          { name: 'Adige Bolzano', image: '/assets/images/generated_supergres_adige_bolzano_225x45-1778051985135.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Indian',
        established: '1975',
        website: 'https://www.valenciamarble.com/product_sample.php',
      },
    ],
  },
  {
    id: 'egyptian',
    region: 'Egyptian Suppliers',
    tag: 'Egypt',
    flag: '🇪🇬',
    description: 'A curated selection of premium Egyptian manufacturers bringing regional excellence and craftsmanship to global markets.',
    suppliers: [
      {
        id: 11,
        name: 'GEMMA',
        abbr: 'GEM',
        country: 'Egypt',
        countryCode: 'EG',
        flag: '🇪🇬',
        overview: "Gemma is Egypt's premier luxury porcelain manufacturer, producing world-class tiles with a focus on large-format and premium marble-look collections for high-end residential and commercial projects.",
        categories: ['Porcelain', 'Premium Egyptian'],
        specialties: ['Premium Egyptian Porcelain', 'Large Format', 'Marble-Look'],
        heroImage: '/assets/images/How-to-Create-Bookmatched-Porcelain-Slabs-1778052311392.webp',
        products: [
          { name: 'Bookmatched Slabs', image: '/assets/images/How-to-Create-Bookmatched-Porcelain-Slabs-1778052311392.webp' },
          { name: 'Premium Collection', image: '/assets/images/AGATHOS-Reception_Anthracite-120x280-Furniture-White-120x280-1-1778074721849.jpg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Egyptian',
        established: '1995',
        website: 'https://www.gemma.com.eg/',
      },
      {
        id: 12,
        name: 'ROYAL CERAMIC',
        abbr: 'RC',
        country: 'Egypt',
        countryCode: 'EG',
        flag: '🇪🇬',
        overview: 'Royal Ceramic is a distinguished manufacturer producing high-end porcelain and ceramic tiles for luxury residential, hospitality, and commercial projects across the Middle East and beyond.',
        categories: ['Porcelain', 'Ceramic'],
        specialties: ['Luxury Porcelain', 'Hospitality Grade', 'Large Format Slabs'],
        heroImage: '/assets/images/NP-T3_1._1-1778075951962.webp',
        products: [
          { name: 'NP-T3 Collection', image: '/assets/images/NP-T3_1._1-1778075951962.webp' },
          { name: 'Medley Cream', image: '/assets/images/MEDLEY-Amb-Cream-Negozio-Mood-Verve-Ritual-1-1778075261248.jpeg' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Egyptian',
        established: '2005',
        website: 'https://royalceramic.ae/',
      },
      {
        id: 13,
        name: 'ART CERAMIC',
        abbr: 'ARC',
        country: 'Egypt',
        countryCode: 'EG',
        flag: '🇪🇬',
        overview: 'Art Ceramic Egypt is a creative manufacturer that pushes the boundaries of tile design, producing artistic collections that transform floors and walls into visual masterpieces for discerning clients.',
        categories: ['Porcelain', 'Artistic Tiles'],
        specialties: ['Artistic Designs', 'Creative Collections', 'Statement Tiles'],
        heroImage: '/assets/images/stile-gallery-sm-1778488795201.jpg',
        products: [
          { name: 'White Beauty Bathroom', image: '/assets/images/stile-gallery-sm-1778488795201.jpg' },
          { name: '101 Room Series', image: '/assets/images/101174308_room3-1778075372784.webp' },
        ],
        linkedCategory: 'Porcelain',
        linkedOrigin: 'Egyptian',
        established: '2008',
        website: 'https://artceramic-egypt.com/',
      },
    ],
  },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.1) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Supplier Detail Modal ────────────────────────────────────────────────────

function SupplierModal({
  supplier,
  onClose,
}: {
  supplier: Supplier;
  onClose: () => void;
}) {
  const [activeProduct, setActiveProduct] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  const handleVisitWebsite = () => {
    window.open(supplier.website, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
      style={{
        background: 'rgba(10,8,4,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        opacity: mounted ? 1 : 0,
        transition: 'opacity 0.35s ease',
      }}
      onClick={handleBackdropClick}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto"
        style={{
          background: 'linear-gradient(160deg, #fdfcf9 0%, #f7f4ee 100%)',
          border: '1px solid rgba(201,168,76,0.3)',
          boxShadow: '0 48px 140px rgba(0,0,0,0.55), 0 0 0 1px rgba(201,168,76,0.12)',
          borderRadius: '2px',
          transform: mounted ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.96)',
          transition: 'transform 0.45s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* Top gold accent */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: 'linear-gradient(90deg, transparent, #C9A84C 30%, #F5D98B 50%, #C9A84C 70%, transparent)' }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 flex items-center justify-center transition-all duration-200 hover:scale-110"
          style={{
            background: 'rgba(201,168,76,0.1)',
            border: '1px solid rgba(201,168,76,0.3)',
            color: '#C9A84C',
            borderRadius: '2px',
          }}
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* Hero image strip */}
        {supplier.heroImage && (
          <div className="relative w-full overflow-hidden" style={{ height: '200px' }}>
            <img
              src={supplier.heroImage}
              alt={`${supplier.name} collection`}
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/images/no_image.png'; }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(10,8,4,0.2) 0%, rgba(10,8,4,0.7) 100%)' }}
            />
            {/* Brand overlay on hero */}
            <div className="absolute bottom-5 left-8 flex items-center gap-4">
              <div
                className="w-14 h-14 flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C 0%, #A07830 100%)',
                  boxShadow: '0 4px 20px rgba(201,168,76,0.4)',
                  borderRadius: '2px',
                }}
              >
                <span className="text-white font-bold text-sm tracking-wider">{supplier.abbr}</span>
              </div>
              <div>
                <h2
                  className="font-semibold tracking-[0.08em] uppercase text-white leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', fontFamily: 'Georgia, serif', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
                >
                  {supplier.name}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg">{supplier.flag}</span>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-white/80">{supplier.country}</span>
                  {supplier.established && (
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/50">· Est. {supplier.established}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="p-8 sm:p-10">
          {/* Header (no hero image fallback) */}
          {!supplier.heroImage && (
            <>
              <div className="flex items-start gap-6 mb-8">
                <div
                  className="flex-shrink-0 w-20 h-20 flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #C9A84C 0%, #A07830 100%)',
                    boxShadow: '0 8px 32px rgba(201,168,76,0.3)',
                    borderRadius: '2px',
                  }}
                >
                  <span className="text-white font-bold text-lg tracking-wider">{supplier.abbr}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="text-2xl">{supplier.flag}</span>
                    <span
                      className="text-[10px] font-bold tracking-[0.3em] uppercase px-3 py-1"
                      style={{ border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C', background: 'rgba(201,168,76,0.08)', borderRadius: '2px' }}
                    >
                      {supplier.country}
                    </span>
                    {supplier.established && (
                      <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(42,31,14,0.4)' }}>
                        Est. {supplier.established}
                      </span>
                    )}
                  </div>
                  <h2
                    className="font-semibold tracking-[0.08em] uppercase leading-tight"
                    style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.6rem)', fontFamily: 'Georgia, serif', color: '#1a1208' }}
                  >
                    {supplier.name}
                  </h2>
                </div>
              </div>
              <div className="mb-8 h-px" style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.4), transparent)' }} />
            </>
          )}

          {/* Category tags row */}
          {supplier.heroImage && (
            <div className="flex flex-wrap gap-2 mb-6">
              {supplier.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5"
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.25)', color: '#8B6914', borderRadius: '2px' }}
                >
                  {cat}
                </span>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Info */}
            <div className="space-y-6">
              {/* Overview */}
              <div>
                <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A84C' }}>
                  Company Overview
                </h3>
                <p className="text-sm leading-relaxed font-light" style={{ color: 'rgba(42,31,14,0.7)' }}>
                  {supplier.overview}
                </p>
              </div>

              {/* Categories (if no hero) */}
              {!supplier.heroImage && (
                <div>
                  <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A84C' }}>
                    Product Categories
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {supplier.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] font-medium tracking-[0.15em] uppercase px-3 py-1.5"
                        style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.25)', color: '#8B6914', borderRadius: '2px' }}
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Specialties */}
              <div>
                <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A84C' }}>
                  Specialties
                </h3>
                <ul className="space-y-2">
                  {supplier.specialties.map((spec) => (
                    <li key={spec} className="flex items-center gap-3">
                      <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#C9A84C' }} />
                      <span className="text-sm font-light" style={{ color: 'rgba(42,31,14,0.65)' }}>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visit Website CTA */}
              <a
                href={supplier.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-[11px] font-semibold tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C 0%, #A07830 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 20px rgba(201,168,76,0.3)',
                  borderRadius: '2px',
                  textDecoration: 'none',
                }}
              >
                Visit Official Website
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L10 2M10 2H5M10 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Right: Product Gallery */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#C9A84C' }}>
                Sample Collections
              </h3>

              {supplier.products.length > 0 && (
                <div
                  className="relative w-full overflow-hidden mb-3"
                  style={{ aspectRatio: '4/3', border: '1px solid rgba(201,168,76,0.15)', borderRadius: '2px' }}
                >
                  <img
                    src={supplier.products[activeProduct]?.image}
                    alt={supplier.products[activeProduct]?.name}
                    className="w-full h-full object-cover transition-all duration-500"
                    style={{ transform: 'scale(1.02)' }}
                    onError={(e) => { (e.target as HTMLImageElement).src = '/assets/images/no_image.png'; }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(10,8,4,0.4) 0%, transparent 50%)' }}
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-[10px] font-medium tracking-[0.15em] uppercase text-white/90">
                      {supplier.products[activeProduct]?.name}
                    </span>
                  </div>
                </div>
              )}

              {supplier.products.length > 1 && (
                <div className="flex gap-2">
                  {supplier.products.map((prod, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveProduct(idx)}
                      className="relative flex-1 overflow-hidden transition-all duration-200"
                      style={{
                        aspectRatio: '1',
                        border: activeProduct === idx ? '2px solid #C9A84C' : '1px solid rgba(201,168,76,0.15)',
                        opacity: activeProduct === idx ? 1 : 0.65,
                        borderRadius: '2px',
                      }}
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = '/assets/images/no_image.png'; }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
        />
      </div>
    </div>
  );
}

// ─── Supplier Card ────────────────────────────────────────────────────────────

function SupplierCard({
  supplier,
  index,
  onClick,
}: {
  supplier: Supplier;
  index: number;
  onClick: (supplier: Supplier) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { ref, visible } = useInView(0.05);

  const handleVisitWebsite = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(supplier.website, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.96)',
        transition: `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${index * 0.05}s, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${index * 0.05}s`,
        minWidth: '160px',
      }}
      className="relative flex-shrink-0 w-full"
    >
      <div
        className="relative flex flex-col overflow-hidden cursor-pointer"
        onClick={() => onClick(supplier)}
        style={{
          background: '#ffffff',
          border: hovered ? '1px solid rgba(201,168,76,0.65)' : '1px solid rgba(201,168,76,0.15)',
          boxShadow: hovered
            ? '0 20px 56px rgba(201,168,76,0.2), 0 6px 20px rgba(0,0,0,0.1)'
            : '0 2px 12px rgba(0,0,0,0.06)',
          transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
          transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
          borderRadius: '2px',
        }}
        role="button"
        tabIndex={0}
        aria-label={`View ${supplier.name} details`}
        onKeyDown={(e) => e.key === 'Enter' && onClick(supplier)}
      >
        {/* Top gold accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] z-10"
          style={{
            background: hovered
              ? 'linear-gradient(90deg, transparent, #C9A84C, transparent)'
              : 'transparent',
            transition: 'all 0.4s ease',
          }}
        />

        {/* Product image preview */}
        {supplier.heroImage && (
          <div className="relative overflow-hidden" style={{ height: '110px' }}>
            <img
              src={supplier.heroImage}
              alt={`${supplier.name} collection preview`}
              className="w-full h-full object-cover transition-transform duration-700"
              style={{ transform: hovered ? 'scale(1.1)' : 'scale(1.02)' }}
              onError={(e) => { (e.target as HTMLImageElement).src = '/assets/images/no_image.png'; }}
            />
            <div
              className="absolute inset-0 transition-all duration-400"
              style={{
                background: hovered
                  ? 'linear-gradient(to bottom, rgba(10,8,4,0.1) 0%, rgba(10,8,4,0.55) 100%)'
                  : 'linear-gradient(to bottom, rgba(10,8,4,0.05) 0%, rgba(10,8,4,0.35) 100%)',
              }}
            />
            {/* Flag on image */}
            <div className="absolute top-2 right-2 text-sm" style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.4))' }}>
              {supplier.flag}
            </div>
          </div>
        )}

        {/* Card body */}
        <div className="flex flex-col items-center px-4 pt-4 pb-3">
          {/* Monogram badge */}
          <div
            className="w-10 h-10 flex items-center justify-center mb-3 transition-all duration-400"
            style={{
              background: hovered
                ? 'linear-gradient(135deg, #C9A84C 0%, #A07830 100%)'
                : 'linear-gradient(135deg, #f0ebe0 0%, #e8e0d0 100%)',
              boxShadow: hovered ? '0 4px 16px rgba(201,168,76,0.35)' : 'none',
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              borderRadius: '50%',
            }}
          >
            <span
              className="text-[10px] font-bold tracking-wider transition-all duration-300"
              style={{ color: hovered ? '#ffffff' : '#C9A84C' }}
            >
              {supplier.abbr}
            </span>
          </div>

          {/* Divider */}
          <div
            className="mb-3 transition-all duration-400"
            style={{
              width: hovered ? '2rem' : '1.25rem',
              height: '1px',
              background: hovered
                ? 'linear-gradient(90deg, transparent, #C9A84C, transparent)'
                : 'rgba(201,168,76,0.3)',
            }}
          />

          {/* Name */}
          <p
            className="text-center text-[10px] font-semibold tracking-[0.12em] uppercase leading-snug transition-all duration-300 mb-1"
            style={{ color: hovered ? '#1a1208' : '#4a3f2a' }}
          >
            {supplier.name}
          </p>

          {/* Country tag */}
          <span className="text-[9px] tracking-[0.18em] uppercase font-medium mb-3" style={{ color: 'rgba(201,168,76,0.7)' }}>
            {supplier.country}
          </span>
        </div>

        {/* Visit Website Button */}
        <div className="px-3 pb-4">
          <button
            onClick={handleVisitWebsite}
            className="w-full py-2 text-[9px] font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-1.5 transition-all duration-300"
            style={{
              background: hovered
                ? 'linear-gradient(135deg, #C9A84C 0%, #A07830 100%)'
                : 'rgba(201,168,76,0.08)',
              color: hovered ? '#ffffff' : '#8B6914',
              border: hovered ? '1px solid transparent' : '1px solid rgba(201,168,76,0.3)',
              borderRadius: '2px',
              boxShadow: hovered ? '0 4px 16px rgba(201,168,76,0.3)' : 'none',
            }}
            aria-label={`Visit ${supplier.name} official website`}
          >
            Explore Brand
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <path d="M1 7L7 1M7 1H3M7 1V5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Corner marks */}
        <span
          className="absolute top-2 left-2 w-3 h-3 border-t border-l transition-all duration-300 z-10"
          style={{ borderColor: hovered ? 'rgba(201,168,76,0.5)' : 'transparent' }}
        />
        <span
          className="absolute bottom-2 right-2 w-3 h-3 border-b border-r transition-all duration-300 z-10"
          style={{ borderColor: hovered ? 'rgba(201,168,76,0.5)' : 'transparent' }}
        />
      </div>
    </div>
  );
}

// ─── Group Header ─────────────────────────────────────────────────────────────

function GroupHeader({
  region,
  tag,
  flag,
  description,
  index,
}: {
  region: string;
  tag: string;
  flag: string;
  description: string;
  index: number;
}) {
  const { ref, visible } = useInView(0.15);

  return (
    <div
      ref={ref}
      className="mb-8"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-24px)',
        transition: `opacity 0.7s ease ${index * 0.12}s, transform 0.7s ease ${index * 0.12}s`,
      }}
    >
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-[3px] h-7 rounded-full"
            style={{ background: 'linear-gradient(180deg, #F5D98B 0%, #C9A84C 100%)' }}
          />
          <span className="text-lg mr-1">{flag}</span>
          <h3
            className="text-sm font-semibold tracking-[0.22em] uppercase"
            style={{ color: '#2a1f0e' }}
          >
            {region}
          </h3>
        </div>
        <span
          className="text-[9px] font-bold tracking-[0.28em] uppercase px-3 py-1"
          style={{
            border: '1px solid rgba(201,168,76,0.4)',
            color: '#C9A84C',
            background: 'rgba(201,168,76,0.06)',
            borderRadius: '2px',
          }}
        >
          {tag}
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: 'linear-gradient(90deg, rgba(201,168,76,0.25), transparent)' }}
        />
      </div>
      <p
        className="text-xs font-light leading-relaxed ml-6 max-w-xl"
        style={{ color: 'rgba(42,31,14,0.5)' }}
      >
        {description}
      </p>
    </div>
  );
}

// ─── Supplier Group with Carousel on Mobile ───────────────────────────────────

function SupplierGroupGrid({
  group,
  groupIndex,
  onSupplierClick,
}: {
  group: typeof supplierGroups[0];
  groupIndex: number;
  onSupplierClick: (supplier: Supplier) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    return () => el.removeEventListener('scroll', checkScroll);
  }, [checkScroll]);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -200 : 200, behavior: 'smooth' });
  };

  return (
    <div>
      <GroupHeader
        region={group.region}
        tag={group.tag}
        flag={group.flag}
        description={group.description}
        index={groupIndex}
      />

      {/* Mobile carousel */}
      <div className="relative md:hidden">
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center -ml-1"
            style={{
              background: 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(201,168,76,0.3)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
              borderRadius: '50%',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M8 2L4 6L8 10" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center -mr-1"
            style={{
              background: 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(201,168,76,0.3)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
              borderRadius: '50%',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M4 2L8 6L4 10" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto pb-2 px-1"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {group.suppliers.map((supplier, i) => (
            <div key={supplier.id} style={{ scrollSnapAlign: 'start', width: '160px', flexShrink: 0 }}>
              <SupplierCard
                supplier={supplier}
                index={groupIndex * 6 + i}
                onClick={onSupplierClick}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tablet: 2-3 col grid */}
      <div className="hidden md:grid lg:hidden grid-cols-3 gap-4">
        {group.suppliers.map((supplier, i) => (
          <SupplierCard
            key={supplier.id}
            supplier={supplier}
            index={groupIndex * 6 + i}
            onClick={onSupplierClick}
          />
        ))}
      </div>

      {/* Desktop: 4 col grid */}
      <div className="hidden lg:grid grid-cols-4 gap-5">
        {group.suppliers.map((supplier, i) => (
          <SupplierCard
            key={supplier.id}
            supplier={supplier}
            index={groupIndex * 6 + i}
            onClick={onSupplierClick}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function TrustedPartnersSection() {
  const { ref: headerRef, visible: headerVisible } = useInView(0.1);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const totalSuppliers = supplierGroups.reduce((acc, g) => acc + g.suppliers.length, 0);

  const handleSupplierClick = useCallback((supplier: Supplier) => {
    setSelectedSupplier(supplier);
  }, []);

  const handleModalClose = useCallback(() => {
    setSelectedSupplier(null);
  }, []);

  return (
    <>
      {selectedSupplier && (
        <SupplierModal supplier={selectedSupplier} onClose={handleModalClose} />
      )}
    </>
  );
}
