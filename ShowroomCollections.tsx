'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ShowroomCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  accentColor: string;
  tag: string;
  gallery: GalleryImage[];
}

const categories: ShowroomCategory[] = [
  // ── PORCELAIN ──
  {
    id: 'spanish-porcelain',
    title: 'Spanish Porcelain',
    subtitle: 'Iberian Mastery',
    tag: 'porcelain',
    description: 'Precision-engineered large-format tiles from Spain\'s finest manufacturers. Renowned for technical excellence, bold textures, and architectural versatility.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778141873709.jpeg',
    coverAlt: 'Spanish large-format porcelain tile in luxury living space with gold accents',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-04-30_at_12.47.21_PM-1778164303548.jpeg', alt: 'Pisa Gold large-format Spanish porcelain tile in elegant living room', caption: 'Pisa Gold — 120×280cm' },
      { src: '/assets/images/PR7316BI5779_8433019268031_RAPSODY_GREY_PULIDO_SZ2-1778166396981.jpg', alt: 'Aura Spanish porcelain slab in contemporary interior', caption: 'Aura Series — 280×120cm' },
      { src: '/assets/images/PR7431BI5879_8433019269168_FLEUR_HALIMA_BLANC_SZ2-1778166403333.jpg', alt: 'Aura porcelain tile close-up texture detail', caption: 'Aura — Surface Detail' },
      { src: '/assets/images/PR7964BI7508_8433019296355_PIETRA_ANTICA_NERO_PULIDO_SZ2-1778166417535.jpg', alt: 'Spanish porcelain tile installed in luxury bathroom', caption: 'Aura — Bathroom Application' },
      { src: '/assets/images/PR7181BI2970_8433019257677_ANIKSA_PULIDO_SZ2-1778166431401.jpg', alt: 'Spanish porcelain slab wall cladding in hotel lobby', caption: 'Aura — Wall Cladding' },
      { src: '/assets/images/PR5915BI2430_8433019235675_RAVENA_PULIDO_SZ2-1778166438482.jpg', alt: 'Premium Spanish porcelain floor tile in open-plan space', caption: 'Aura — Floor Application' },
    ],
  },
  {
    id: 'italian-porcelain',
    title: 'Italian Porcelain',
    subtitle: 'La Dolce Pietra',
    tag: 'porcelain',
    description: 'Where art meets engineering. Italian porcelain collections embody centuries of design heritage — marble-look, concrete-look, and avant-garde surfaces.',
    coverImage: '/assets/images/WhatsApp_Image_2026-04-30_at_12.47.21_PM-1778165491313.jpeg',
    coverAlt: 'Italian marble-look porcelain tile in high-end hotel corridor with dramatic lighting',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.33_PM-1778141934482.jpeg', alt: 'Tiffany marble-look Italian porcelain tile in luxury bathroom', caption: 'Tiffany Marble Look' },
      { src: '/assets/images/AGATINA-BLUE-1778166020919.jpg', alt: 'Icaro Italian porcelain 120x120 in contemporary space', caption: 'Icaro — 120×120cm' },
      { src: '/assets/images/CEMENTO-NUOVO-IVORY-120x120-1-1778165971228.webp', alt: 'Icaro large-format Italian porcelain slab', caption: 'Icaro — 260×120cm' },
      { src: '/assets/images/ECLIPSE-120x280_0001_Livello-4-1778165981292.webp', alt: 'Italian porcelain tile installed in premium villa', caption: 'Icaro — Villa Application' },
      { src: '/assets/images/EMPERADOR-120x280_0000_Livello-5_1-1778166002573.webp', alt: 'Irham Italian porcelain 80x160 in elegant interior', caption: 'Irham — 80×160cm' },
      { src: '/assets/images/DUBAI-GOLD-1778166014325.webp', alt: 'Italian grey marble-look porcelain in hotel staircase', caption: 'Grey Marble Look — Staircase' },
    ],
  },
  {
    id: 'indian-porcelain',
    title: 'Indian Premium Porcelain',
    subtitle: 'Crafted Excellence',
    tag: 'porcelain',
    description: 'India\'s finest porcelain manufacturers deliver world-class quality at exceptional value. Bold patterns, rich textures, and diverse formats for every application.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_6.45.42_PM-1778165191749.jpeg',
    coverAlt: 'Premium Indian porcelain tiles displayed in modern showroom setting',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_6.45.42_PM-1778165191749.jpeg', alt: 'Premium Indian porcelain tile collection display', caption: 'Premium Collection' },
      { src: '/assets/images/shopping__1_-1778167658218.webp', alt: 'Indian porcelain tile in luxury residential interior', caption: 'Residential Application' },
      { src: '/assets/images/size-1180x1180-venice-terrazzo-onyx-perini.-batch-2-1778167056526.jpg', alt: 'Indian premium porcelain floor in contemporary villa', caption: 'Contemporary Villa' },
      { src: '/assets/images/3vLTBW5S7tQjiGb7UZNqKa5BptEZUdnFfVOsoeBE-1778167062908.jpg', alt: 'Indian porcelain tile showroom display with various finishes', caption: 'Showroom Display' },
      { src: '/assets/images/images__10_-1778167075594.jpg', alt: 'Indian porcelain tile in commercial space', caption: 'Commercial Application' },
      { src: '/assets/images/glossy-ceramic-glazed-tile-for-flooring-grey-2225515510-1vai3si5-1778167086011.jpg', alt: 'Indian premium porcelain in hotel lobby', caption: 'Hotel Lobby' },
    ],
  },
  {
    id: 'egyptian-porcelain',
    title: 'Egyptian Porcelain',
    subtitle: 'Desert Elegance',
    tag: 'porcelain',
    description: 'Inspired by ancient grandeur, Egyptian porcelain collections blend warm earth tones with modern precision — ideal for residential and hospitality projects.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_6.45.42_PM__1_-1778165167009.jpeg',
    coverAlt: 'Egyptian porcelain tile in warm-toned luxury interior with desert-inspired palette',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_6.45.42_PM__1_-1778165167009.jpeg', alt: 'Egyptian porcelain tile in warm luxury interior', caption: 'Desert Warm Collection' },
      { src: '/assets/images/download__15_-1778167092567.jpg', alt: 'Egyptian porcelain floor tile in residential space', caption: 'Residential Floor' },
      { src: '/assets/images/download__14_-1778167924528.webp', alt: 'Egyptian porcelain wall tile in bathroom', caption: 'Bathroom Wall' },
      { src: '/assets/images/download__13_-1778167931836.webp', alt: 'Egyptian porcelain tile close-up texture', caption: 'Surface Texture' },
      { src: '/assets/images/download__12_-1778167939709.webp', alt: 'Egyptian porcelain in commercial hospitality space', caption: 'Hospitality Application' },
      { src: '/assets/images/download__11_-1778167947410.webp', alt: 'Egyptian porcelain tile in elegant corridor', caption: 'Corridor Application' },
    ],
  },
  {
    id: 'porcelain-slabs',
    title: 'Porcelain Slabs',
    subtitle: 'Monolithic Grandeur',
    tag: 'porcelain',
    description: 'Ultra-large format porcelain slabs for countertops, feature walls, and statement floors. Seamless surfaces that redefine architectural scale.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778164397088.jpeg',
    coverAlt: 'Bookmatched porcelain slab feature wall in luxury penthouse interior',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778164397088.jpeg', alt: 'Bookmatched porcelain slab wall in luxury interior', caption: 'Bookmatched Slabs' },
      { src: '/assets/images/PR8356BI12790_8433019317401_THOLOS_PULIDO_SZ2-1778168302660.jpg', alt: 'Concrete-look porcelain slab in minimalist space', caption: 'Concrete Look Slab' },
      { src: '/assets/images/PR7645BI6448_8433019281207_SAPHIRE_JADE_PULIDO_SZ2-1778168309234.jpg', alt: 'Large format concrete porcelain slab floor', caption: 'Large Format Floor' },
      { src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778161015233.jpeg', alt: 'Lincoln living porcelain slab in contemporary living room', caption: 'Lincoln Living — 120×280cm' },
      { src: '/assets/images/PR6943BI2838_8433019249016_TESSINO_BRONZE_NATURAL_SZ2-1778168326422.jpg', alt: 'Genesis porcelain slab floor and wall combination', caption: 'Genesis — Floor & Wall' },
      { src: '/assets/images/PR7843BI7424_8433019296812_CAMELOT_SILKY_SZ2-1778168316506.jpg', alt: 'White beauty porcelain slab in luxury bathroom', caption: 'White Beauty — Bathroom' },
    ],
  },
  // ── FLOORING ──
  {
    id: 'parquet-flooring',
    title: 'Parquet Flooring',
    subtitle: 'Timeless Warmth',
    tag: 'flooring',
    description: 'Premium engineered wood and solid parquet in herringbone, chevron, and straight-lay patterns. Natural warmth meets architectural precision.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.39.19_PM-1778161168415.jpeg',
    coverAlt: 'Chevron walnut parquet flooring in luxury penthouse living room',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/download__18_-1778168664770.webp', alt: 'Herringbone light oak parquet in luxury villa', caption: 'Herringbone Light Oak' },
      { src: '/assets/images/download__17_-1778168670236.webp', alt: 'Chevron ash parquet in premium showroom display', caption: 'Chevron Ash — Showroom' },
      { src: '/assets/images/download__19_-1778168676102.webp', alt: 'Straight-lay oak parquet in executive office', caption: 'Straight Oak — Office' },
      { src: '/assets/images/shopping__3_-1778168681366.webp', alt: 'Herringbone walnut parquet in master bedroom', caption: 'Herringbone Walnut — Bedroom' },
      { src: '/assets/images/PR8187BI11236_8433019311645_KUMI_NATURAL_SZ2-1778168703306.jpg', alt: 'Bleached oak parquet in open-plan dining area', caption: 'Bleached Oak — Dining' },
      { src: '/assets/images/download__15_-1778168693930.webp', alt: 'Smoked oak parquet in grand entrance foyer', caption: 'Smoked Oak — Foyer' },
    ],
  },
  // ── STONE & MARBLE ──
  {
    id: 'marble-granite',
    title: 'Marble & Granite',
    subtitle: 'Natural Splendour',
    tag: 'stone',
    description: 'Rare natural stone sourced from the world\'s finest quarries. Calacatta, Statuario, Emperador, and exotic granites for countertops, floors, and feature walls.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778164446855.jpeg',
    coverAlt: 'Calacatta Gold marble kitchen countertop in ultra-luxury villa kitchen',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.49.53_PM-1778161037702.jpeg', alt: 'Statuario marble grand staircase in five-star hotel lobby', caption: 'Statuario — Hotel Lobby' },
      { src: '/assets/images/WhatsApp_Image_2026-04-30_at_11.40.54_AM-1778507381856.jpeg', alt: 'Nero marble floating staircase in penthouse', caption: 'Nero — Floating Staircase' },
      { src: '/assets/images/WhatsApp_Image_2026-05-12_at_9.20.30_AM-1778563759978.jpeg', alt: 'Carrara marble curved staircase in luxury villa', caption: 'Carrara — Curved Staircase' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778168930253.jpeg', alt: 'Verde Guatemala marble reception counter in corporate lobby', caption: 'Verde Guatemala — Reception' },
      { src: '/assets/images/marble_spa_vanity_arabescato_white.png', alt: 'Arabescato white marble spa vanity in luxury resort', caption: 'Arabescato — Spa Vanity' },
      { src: '/assets/images/marble_texture_closeup_botticino_beige.png', alt: 'Botticino beige marble texture close-up detail', caption: 'Botticino Beige — Detail' },
    ],
  },
  // ── COUNTERTOPS ──
  {
    id: 'kitchen-countertops',
    title: 'Kitchen Countertops',
    subtitle: 'Culinary Luxury',
    tag: 'countertops',
    description: 'Precision-cut stone surfaces for gourmet kitchens. Waterfall islands, book-matched slabs, and bespoke profiles in Calacatta, Quartz, and premium granite.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778164446855.jpeg',
    coverAlt: 'Calacatta Gold marble kitchen island countertop in ultra-luxury villa',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778164446855.jpeg', alt: 'Calacatta Gold marble kitchen countertop waterfall island', caption: 'Calacatta Gold — Waterfall Island' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.40_PM-1778164567547.jpeg', alt: 'Silver grey marble outdoor kitchen countertop Dubai villa', caption: 'Silver Grey — Outdoor Kitchen' },
      { src: '/assets/images/marble_grand_staircase_emperador_dark.png', alt: 'Emperador dark marble kitchen counter and staircase', caption: 'Emperador Dark — Kitchen' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778168930253.jpeg', alt: 'Verde Guatemala marble reception and kitchen counter', caption: 'Verde Guatemala — Counter' },
      { src: '/assets/images/c76d8b1776a24b613973d8221d5447b9-1778168973237.jpg', alt: 'Gold faucet on marble kitchen countertop close-up detail', caption: 'Gold Faucet — Detail' },
      { src: '/assets/images/marble_texture_closeup_botticino_beige.png', alt: 'Botticino beige marble kitchen surface texture', caption: 'Botticino Beige — Surface' },
    ],
  },
  {
    id: 'bathroom-countertops',
    title: 'Bathroom Countertops',
    subtitle: 'Vanity Perfection',
    tag: 'countertops',
    description: 'Elegant vanity surfaces and bathroom countertops crafted from premium stone. Integrated basins, double vanities, and spa-inspired surfaces for master bathrooms.',
    coverImage: '/assets/images/marble_bathroom_vanity_bardiglio_grey.png',
    coverAlt: 'Bardiglio grey marble bathroom vanity countertop in luxury master bathroom',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/marble_bathroom_vanity_bardiglio_grey.png', alt: 'Bardiglio grey marble bathroom vanity countertop', caption: 'Bardiglio Grey — Vanity' },
      { src: '/assets/images/marble_spa_vanity_arabescato_white.png', alt: 'Arabescato white marble spa vanity in luxury resort', caption: 'Arabescato — Spa Vanity' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.10_PM-1778169052792.jpeg', alt: 'Gold accessories on marble bathroom countertop', caption: 'Gold Marble — Accessories' },
      { src: '/assets/images/sanitary_double_washbasin_gold.png', alt: 'Double washbasin with gold faucets on marble counter', caption: 'Double Basin — Gold Counter' },
      { src: '/assets/images/c76d8b1776a24b613973d8221d5447b9-1778168973237.jpg', alt: 'Gold faucet on marble bathroom countertop close-up', caption: 'Gold Faucet — Marble' },
      { src: '/assets/images/marble_texture_closeup_botticino_beige.png', alt: 'Marble texture for bathroom countertop surface', caption: 'Surface Texture Detail' },
    ],
  },
  {
    id: 'marble-countertops',
    title: 'Marble Countertops',
    subtitle: 'Timeless Stone',
    tag: 'countertops',
    description: 'The pinnacle of natural stone surfaces. Rare marble varieties including Calacatta, Statuario, Carrara, and Onyx — each slab a unique work of art.',
    coverImage: '/assets/images/marble_spiral_staircase_onyx_amber.png',
    coverAlt: 'Onyx amber marble countertop and spiral staircase in luxury penthouse',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/marble_spiral_staircase_onyx_amber.png', alt: 'Onyx amber marble countertop and staircase detail', caption: 'Onyx Amber — Statement' },
      { src: '/assets/images/marble_showroom_staircase_rosso_levanto.png', alt: 'Rosso Levanto marble showroom counter and staircase', caption: 'Rosso Levanto — Showroom' },
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.49.53_PM-1778164545332.jpeg', alt: 'Statuario marble hotel lobby counter and staircase', caption: 'Statuario — Hotel Lobby' },
      { src: '/assets/images/WhatsApp_Image_2026-05-12_at_9.20.30_AM-1778563759978.jpeg', alt: 'Carrara marble curved staircase and counter in villa', caption: 'Carrara — Villa Counter' },
      { src: '/assets/images/WhatsApp_Image_2026-04-30_at_11.40.54_AM-1778507381856.jpeg', alt: 'Nero marble floating staircase and countertop penthouse', caption: 'Nero — Penthouse' },
      { src: '/assets/images/marble_grand_staircase_emperador_dark.png', alt: 'Emperador dark marble grand counter and staircase', caption: 'Emperador Dark — Grand' },
    ],
  },
  {
    id: 'quartz-countertops',
    title: 'Quartz Countertops',
    subtitle: 'Engineered Perfection',
    tag: 'countertops',
    description: 'Premium engineered quartz surfaces combining natural stone beauty with superior durability. Non-porous, scratch-resistant, and available in unlimited colour options.',
    coverImage: '/assets/images/PR8356BI12790_8433019317401_THOLOS_PULIDO_SZ2-1778168302660.jpg',
    coverAlt: 'Premium engineered quartz countertop surface in contemporary kitchen',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/PR8356BI12790_8433019317401_THOLOS_PULIDO_SZ2-1778168302660.jpg', alt: 'Engineered quartz countertop in contemporary kitchen', caption: 'Concrete Quartz — Kitchen' },
      { src: '/assets/images/PR7645BI6448_8433019281207_SAPHIRE_JADE_PULIDO_SZ2-1778168309234.jpg', alt: 'Quartz surface large format in minimalist interior', caption: 'Quartz — Minimalist' },
      { src: '/assets/images/PR7843BI7424_8433019296812_CAMELOT_SILKY_SZ2-1778168316506.jpg', alt: 'White quartz countertop in luxury bathroom', caption: 'White Quartz — Bathroom' },
      { src: '/assets/images/PR6943BI2838_8433019249016_TESSINO_BRONZE_NATURAL_SZ2-1778168326422.jpg', alt: 'Quartz surface floor and wall combination', caption: 'Quartz — Floor & Wall' },
      { src: '/assets/images/PR7845BI7437_8433019296836_DORSTONE_BONE_SZ2-1778168361972.jpg', alt: 'Lincoln quartz surface in luxury living space', caption: 'Lincoln — Living Space' },
      { src: '/assets/images/PR7849BI7486_8433019298083_MAJESTIC_PEARL_SILKY_SZ2-1778168419151.jpg', alt: 'Anthracite quartz reception counter and furniture', caption: 'Anthracite — Reception' },
    ],
  },
  {
    id: 'luxury-stone-surfaces',
    title: 'Luxury Stone Surfaces',
    subtitle: 'Rare & Exclusive',
    tag: 'countertops',
    description: 'The most exclusive natural stone surfaces in the world. Rare quartzite, exotic onyx, semi-precious stone panels, and one-of-a-kind geological masterpieces.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.40_PM-1778169304125.jpeg',
    coverAlt: 'Rare luxury stone surface collection in premium showroom display',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.40_PM-1778169304125.jpeg', alt: 'Rare luxury marble and stone collection display', caption: 'Rare Stone Collection' },
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.49.53_PM-1778164545332.jpeg', alt: 'Luxury stone surface in five-star hotel lobby', caption: 'Hotel Lobby — Statement' },
      { src: '/assets/images/WhatsApp_Image_2026-04-27_at_6.43.10_PM__3_-1778169387539.jpeg', alt: 'Curved marble stairs with luxury stone accents', caption: 'Curved Marble — Luxury' },
      { src: '/assets/images/marble_showroom_staircase_rosso_levanto.png', alt: 'Rosso Levanto rare stone showroom display', caption: 'Rosso Levanto — Rare' },
      { src: '/assets/images/marble_spa_vanity_arabescato_white.png', alt: 'Arabescato rare stone spa vanity surface', caption: 'Arabescato — Spa' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM__1_-1778168930253.jpeg', alt: 'Verde Guatemala rare stone reception counter', caption: 'Verde Guatemala — Rare' },
    ],
  },
  // ── SANITARY WARE ──
  {
    id: 'luxury-sanitary-ware',
    title: 'Luxury Sanitary Ware',
    subtitle: 'Refined Comfort',
    tag: 'sanitary',
    description: 'World-leading bathroom collections featuring wall-hung toilets, smart toilets, designer wash basins, premium showers, and exquisite faucets and mixers.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.10_PM-1778160857210.jpeg',
    coverAlt: 'Luxury master bathroom with premium sanitary ware, freestanding bath and marble surfaces',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/sanitary_toilet_wallhung_minimalist.png', alt: 'Wall-hung toilet in minimalist white luxury bathroom', caption: 'Wall-Hung WC — Minimalist' },
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM-1778169126991.jpeg', alt: 'Smart matte black toilet in premium hotel bathroom', caption: 'Smart Toilet — Matte Black' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.28.39_PM-1778169041061.jpeg', alt: 'Designer vessel basin on walnut vanity unit', caption: 'Vessel Basin — Walnut' },
      { src: '/assets/images/sanitary_double_washbasin_gold.png', alt: 'Double washbasin with gold faucets in luxury bathroom', caption: 'Double Basin — Gold' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778169030376.jpeg', alt: 'Premium shower cabin with marble walls and gold fixtures', caption: 'Shower Cabin — Marble' },
      { src: '/assets/images/c76d8b1776a24b613973d8221d5447b9-1778168973237.jpg', alt: 'Luxury gold faucet and mixer close-up detail', caption: 'Gold Faucet & Mixer' },
    ],
  },
  {
    id: 'modern-bathroom-concepts',
    title: 'Modern Bathroom Concepts',
    subtitle: 'Complete Environments',
    tag: 'sanitary',
    description: 'Complete luxury bathroom environments showcasing premium sanitary ware in elegant architectural settings. Contemporary interior inspiration for discerning clients.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778164489648.jpeg',
    coverAlt: 'Complete luxury master bathroom environment with premium sanitary ware and marble surfaces',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778164489648.jpeg', alt: 'Complete luxury master bathroom villa environment', caption: 'Master Suite — Villa' },
      { src: '/assets/images/og_1766055186_product-category-image-basin-1778169204904.webp', alt: 'Freestanding bathtub in marble-clad luxury villa bathroom', caption: 'Freestanding Bath — Marble' },
      { src: '/assets/images/og_1768801186_Center_Image-1778169241731.webp', alt: 'Luxury bathtub with city view in penthouse bathroom', caption: 'Penthouse Bath — City View' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM__1_-1778169065683.jpeg', alt: 'Complete spa shower system with rain head and body jets', caption: 'Spa Shower System' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.09_PM-1778164460824.jpeg', alt: 'Premium sanitary ware showroom display environment', caption: 'Showroom Display' },
      { src: '/assets/images/WhatsApp_Image_2026-05-07_at_5.27.10_PM-1778169052792.jpeg', alt: 'Luxury gold accessories in complete bathroom environment', caption: 'Gold Accessories — Complete' },
    ],
  },
  // ── MATCH BOOK ──
  {
    id: 'match-book-collection',
    title: 'Match Book Collection',
    subtitle: 'Coordinated Design',
    tag: 'matchbook',
    description: 'An editorial luxury catalog of coordinated design inspirations. Discover perfectly matched material combinations — porcelain with countertops, marble with sanitary ware, parquet with interior styling.',
    coverImage: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778164397088.jpeg',
    coverAlt: 'Bookmatched porcelain and stone material combination in luxury interior editorial',
    accentColor: '#C9A84C',
    gallery: [
      { src: '/assets/images/WhatsApp_Image_2026-05-02_at_10.13.39_AM-1778164397088.jpeg', alt: 'Bookmatched porcelain slab with coordinated stone surfaces', caption: 'Porcelain + Countertops' },
      { src: '/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM__1_-1778164510415.jpeg', alt: 'Coordinated marble and sanitary ware luxury bathroom', caption: 'Marble + Sanitary Ware' },
      { src: '/assets/images/download__18_-1778169611328.jpg', alt: 'Chevron parquet with coordinated interior styling', caption: 'Parquet + Interior Styling' },
      { src: '/assets/images/PR7849BI7486_8433019298083_MAJESTIC_PEARL_SILKY_SZ2-1778168419151.jpg', alt: 'Matching textures and finishes in luxury reception', caption: 'Matching Textures & Finishes' },
      { src: '/assets/images/PR7845BI7437_8433019296836_DORSTONE_BONE_SZ2-1778168361972.jpg', alt: 'Coordinated porcelain and parquet in luxury living space', caption: 'Porcelain + Parquet' },
      { src: '/assets/images/download__17_-1778169576160.jpg', alt: 'Editorial luxury material combination catalog', caption: 'Editorial Catalog' },
      { src: '/assets/images/download__20_-1778169587204.jpg', alt: 'Complete room material coordination luxury interior', caption: 'Complete Room Coordination' },
      { src: '/assets/images/PR6943BI2838_8433019249016_TESSINO_BRONZE_NATURAL_SZ2-1778168326422.jpg', alt: 'Genesis floor and wall coordinated material combination', caption: 'Floor + Wall Harmony' },
    ],
  },
];

// ── GALLERY MODAL ──
interface GalleryModalProps {
  category: ShowroomCategory;
  onClose: () => void;
}

function GalleryModal({ category, onClose }: GalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (lightboxOpen) setLightboxOpen(false);
      else onClose();
    }
    if (lightboxOpen) {
      if (e.key === 'ArrowRight') setLightboxIndex(i => (i + 1) % category.gallery.length);
      if (e.key === 'ArrowLeft') setLightboxIndex(i => (i - 1 + category.gallery.length) % category.gallery.length);
    }
  }, [lightboxOpen, onClose, category.gallery.length]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      style={{ background: 'rgba(8,8,8,0.92)', backdropFilter: 'blur(12px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        ref={modalRef}
        className="relative w-full md:max-w-6xl md:mx-6 bg-white overflow-hidden flex flex-col"
        style={{
          maxHeight: '92vh',
          borderRadius: '4px 4px 0 0',
          animation: 'slideUpModal 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between px-8 py-6 shrink-0"
          style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}
        >
          <div className="flex items-center gap-5">
            <div style={{ width: '2px', height: '40px', background: '#C9A84C' }} />
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-1" style={{ letterSpacing: '0.22em' }}>
                {category.subtitle}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900" style={{ fontWeight: 300, letterSpacing: '-0.01em' }}>
                {category.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 hover:bg-stone-100"
            aria-label="Close gallery"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Description */}
          <div className="px-8 py-6" style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
            <p className="text-stone-500 max-w-2xl" style={{ fontSize: '0.9375rem', fontWeight: 300, lineHeight: 1.8 }}>
              {category.description}
            </p>
          </div>

          {/* Featured Image */}
          <div className="px-8 pt-6">
            <div
              className="relative w-full overflow-hidden cursor-pointer group"
              style={{ aspectRatio: '16/7', borderRadius: '2px' }}
              onClick={() => openLightbox(activeIndex)}
            >
              <AppImage
                src={category.gallery[activeIndex]?.src}
                alt={category.gallery[activeIndex]?.alt}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                priority
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.25)' }}
              >
                <div
                  className="flex items-center gap-3 text-white text-xs uppercase tracking-widest px-5 py-3"
                  style={{ background: 'rgba(201,168,76,0.85)', letterSpacing: '0.2em' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  View Full Size
                </div>
              </div>
              {category.gallery[activeIndex]?.caption && (
                <div
                  className="absolute bottom-0 left-0 right-0 px-5 py-3"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)' }}
                >
                  <p className="text-white text-xs uppercase tracking-widest" style={{ letterSpacing: '0.18em' }}>
                    {category.gallery[activeIndex].caption}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="px-8 py-6">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {category.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="relative overflow-hidden group/thumb"
                  style={{
                    aspectRatio: '1/1',
                    borderRadius: '2px',
                    outline: activeIndex === i ? '2px solid #C9A84C' : '2px solid transparent',
                    outlineOffset: '2px',
                    transition: 'outline 0.2s ease',
                  }}
                  aria-label={img.caption || `Image ${i + 1}`}
                >
                  <AppImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 33vw, 15vw"
                    className="object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                  />
                  {activeIndex === i && (
                    <div className="absolute inset-0" style={{ background: 'rgba(201,168,76,0.15)' }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.96)', zIndex: 60 }}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <button
            className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors p-3"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i - 1 + category.gallery.length) % category.gallery.length); }}
            aria-label="Previous image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div
            className="relative w-full max-w-5xl mx-16 md:mx-24"
            style={{ aspectRatio: '16/10' }}
            onClick={(e) => e.stopPropagation()}
          >
            <AppImage
              src={category.gallery[lightboxIndex]?.src}
              alt={category.gallery[lightboxIndex]?.alt}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
          <button
            className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors p-3"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i + 1) % category.gallery.length); }}
            aria-label="Next image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          {category.gallery[lightboxIndex]?.caption && (
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-white/60 text-xs uppercase tracking-widest" style={{ letterSpacing: '0.2em' }}>
                {category.gallery[lightboxIndex].caption}
              </p>
            </div>
          )}
          <div className="absolute bottom-6 right-6 text-white/40 text-xs">
            {lightboxIndex + 1} / {category.gallery.length}
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slideUpModal {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ── FULL GALLERY BROWSER ──
interface FullGalleryBrowserProps {
  initialFilter?: string;
  onClose: () => void;
}

function FullGalleryBrowser({ initialFilter = 'all', onClose }: FullGalleryBrowserProps) {
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [selectedCategory, setSelectedCategory] = useState<ShowroomCategory | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => setIsVisible(true), 50);
    return () => {
      document.body.style.overflow = '';
      clearTimeout(t);
    };
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' && !selectedCategory) onClose();
  }, [onClose, selectedCategory]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const filters = [
    { id: 'all', label: 'All Collections' },
    { id: 'porcelain', label: 'Porcelain' },
    { id: 'flooring', label: 'Flooring' },
    { id: 'stone', label: 'Stone & Marble' },
    { id: 'countertops', label: 'Countertops' },
    { id: 'sanitary', label: 'Sanitary Ware' },
    { id: 'matchbook', label: 'Match Book' },
  ];

  const filteredCategories = activeFilter === 'all'
    ? categories
    : categories.filter(c => c.tag === activeFilter);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{
        background: '#0A0A0A',
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 md:px-12 py-5 shrink-0"
        style={{ borderBottom: '1px solid rgba(201,168,76,0.15)' }}
      >
        <div className="flex items-center gap-4">
          <div style={{ width: '24px', height: '1px', background: '#C9A84C' }} />
          <span className="text-white/50 text-xs uppercase" style={{ letterSpacing: '0.28em' }}>
            Al Sultan Group
          </span>
          <span className="text-white/20 text-xs">/</span>
          <span className="font-serif text-white text-sm" style={{ fontWeight: 300 }}>
            All Collections
          </span>
        </div>
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 text-xs uppercase"
          style={{ letterSpacing: '0.18em' }}
          aria-label="Close gallery browser"
        >
          <span className="hidden md:inline">Close</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Filter Bar */}
      <div
        className="px-6 md:px-12 py-4 shrink-0 overflow-x-auto"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-2 min-w-max">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className="text-xs uppercase px-4 py-2 transition-all duration-200 whitespace-nowrap"
              style={{
                letterSpacing: '0.18em',
                borderRadius: '2px',
                background: activeFilter === f.id ? '#C9A84C' : 'transparent',
                color: activeFilter === f.id ? '#fff' : 'rgba(255,255,255,0.4)',
                border: activeFilter === f.id ? '1px solid #C9A84C' : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Collections Grid */}
      <div className="flex-1 overflow-y-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCategories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="relative overflow-hidden group text-left"
              style={{
                aspectRatio: '4/5',
                borderRadius: '3px',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${0.05 + i * 0.04}s, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${0.05 + i * 0.04}s`,
              }}
              aria-label={`Open ${cat.title} gallery`}
            >
              <AppImage
                src={cat.coverImage}
                alt={cat.coverAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 55%, rgba(0,0,0,0.05) 100%)',
                }}
              />
              {/* Gold top line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ background: '#C9A84C' }}
              />
              {/* Tag badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="text-white/60 text-xs uppercase px-2 py-1"
                  style={{
                    letterSpacing: '0.16em',
                    fontSize: '0.6rem',
                    background: 'rgba(0,0,0,0.45)',
                    borderRadius: '2px',
                  }}
                >
                  {cat.tag === 'matchbook' ? 'Match Book' : cat.tag}
                </span>
              </div>
              {/* Text */}
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="text-white/50 text-xs uppercase mb-1" style={{ letterSpacing: '0.18em', fontSize: '0.65rem' }}>
                  {cat.subtitle}
                </span>
                <span className="font-serif text-white text-lg" style={{ fontWeight: 300, lineHeight: 1.2 }}>
                  {cat.title}
                </span>
                <div
                  className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400"
                  style={{ color: '#C9A84C' }}
                >
                  <span className="text-xs uppercase" style={{ letterSpacing: '0.16em', fontSize: '0.65rem' }}>View Gallery</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Nested Gallery Modal */}
      {selectedCategory && (
        <GalleryModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
}

// ── MAIN SHOWROOM COLLECTIONS COMPONENT ──
export default function ShowroomCollections() {
  const [selectedCategory, setSelectedCategory] = useState<ShowroomCategory | null>(null);
  const [galleryBrowserOpen, setGalleryBrowserOpen] = useState(false);
  const [galleryBrowserFilter, setGalleryBrowserFilter] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setIsVisible(true); },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const filters = [
    { id: 'all', label: 'All Collections' },
    { id: 'porcelain', label: 'Porcelain' },
    { id: 'flooring', label: 'Flooring' },
    { id: 'stone', label: 'Stone & Marble' },
    { id: 'countertops', label: 'Countertops' },
    { id: 'sanitary', label: 'Sanitary Ware' },
    { id: 'matchbook', label: 'Match Book' },
  ];

  const filteredCategories = activeFilter === 'all'
    ? categories
    : categories.filter(c => c.tag === activeFilter);

  const openBrowser = (filter = 'all') => {
    setGalleryBrowserFilter(filter);
    setGalleryBrowserOpen(true);
  };

  return (
    <section
      id="showroom-collections"
      ref={sectionRef}
      className="overflow-hidden"
      style={{ background: '#F8F6F2' }}
    >
      {/* ── GALLERY MODAL ── */}
      {selectedCategory && (
        <GalleryModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}

      {/* ── FULL GALLERY BROWSER ── */}
      {galleryBrowserOpen && (
        <FullGalleryBrowser
          initialFilter={galleryBrowserFilter}
          onClose={() => setGalleryBrowserOpen(false)}
        />
      )}
    </section>
  );
}
