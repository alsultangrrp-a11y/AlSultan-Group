'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

// ─── Types ────────────────────────────────────────────────────────────────────

type MainCategory = 'All' | 'Porcelain' | 'Parquet' | 'Sanitary Ware' | 'Marble & Granite' | 'Countertops';
type PorcelainOrigin = 'All Origins' | 'Spanish' | 'Italian' | 'Indian Premium' | 'Egyptian' | 'German' | 'Chinese';
type SizeFilter = 'All Sizes' | '60×60' | '60×120' | '120×120' | '180×180' | '25×75' | '30×90' | '30×120' | '15×120' | '20×120' | '120×300' | '120×280';

interface Product {
  id: string;
  mainCategory: MainCategory;
  subCategory: string;
  origin?: PorcelainOrigin;
  sizes?: string[];
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  finish: string;
  application: string;
  isExclusive?: boolean;
  isWide?: boolean;
}

// ─── Porcelain Suppliers ──────────────────────────────────────────────────────

const PORCELAIN_SUPPLIERS = [
'AZULEJOS BENADRESA,S.A (AB)', 'LARSON CERAMIC', 'GEMMA الجوهرة', 'GOLD ART CERAMICA',
'STN', 'BLUE ZONE', 'VALENCIA', 'ART CERAMIC', 'FICC', 'VENICE CERAMICS',
'ELIOS NEW TILES', 'ECO', 'VITACER', 'ENERGIKER'];


const SANITARY_SUPPLIERS = [
'KERAVIT', 'GROHE', 'SAUDI CERAMICS', 'GOCCE', 'STRATOZ', 'SCHMIDT', 'EDGE', 'TAGUS'];


// ─── Product Data ─────────────────────────────────────────────────────────────

const ALL_PRODUCTS: Product[] = [

// ══════════════════════════════════════════════════════════════════
// SECTION 1: PORCELAIN — SPANISH
// ══════════════════════════════════════════════════════════════════
{
  id: 'sp-1',
  mainCategory: 'Porcelain',
  subCategory: 'Spanish Porcelain',
  origin: 'Spanish',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Mármol Blanco Elite',
  subtitle: 'Spanish Porcelain',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cc8880d2-1778048194636.png",
  alt: 'Spanish white marble-look porcelain tile in a bright luxury villa living room with floor-to-ceiling windows and natural daylight',
  finish: 'Polished',
  application: 'Luxury Villa',
  isWide: true
},
{
  id: 'sp-2',
  mainCategory: 'Porcelain',
  subCategory: 'Spanish Porcelain',
  origin: 'Spanish',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Piedra Natural Gris',
  subtitle: 'Spanish Porcelain',
  image: "/assets/images/416-1778073457757.jpg",
  alt: 'Spanish natural stone-look grey porcelain tile in a warm residential interior with earthy tones and textured surface',
  finish: 'Textured Matte',
  application: 'Residential Interior'
},
{
  id: 'sp-3',
  mainCategory: 'Porcelain',
  subCategory: 'Spanish Porcelain',
  origin: 'Spanish',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Hormigón Industrial',
  subtitle: 'Spanish Porcelain',
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_6.43.13_PM__4_-1778073286442.jpeg",
  alt: 'Spanish concrete-look grey porcelain tile in a sleek modern kitchen with island and pendant lighting',
  finish: 'Matte',
  application: 'Modern Kitchen'
},
{
  id: 'sp-4',
  mainCategory: 'Porcelain',
  subCategory: 'Spanish Porcelain',
  origin: 'Spanish',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Travertino Cálido',
  subtitle: 'Spanish Porcelain',
  image: "/assets/images/Ambiente-BOTICELLI-1778073225930.jpg",
  alt: 'Spanish travertine-look warm beige porcelain tile in a Mediterranean-style villa bathroom with natural light',
  finish: 'Honed',
  application: 'Villa Bathroom'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 1: PORCELAIN — ITALIAN
// ══════════════════════════════════════════════════════════════════
{
  id: 'it-1',
  mainCategory: 'Porcelain',
  subCategory: 'Italian Porcelain',
  origin: 'Italian',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Statuario Bianco',
  subtitle: 'Italian Porcelain',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bac70a60-1764743838515.png",
  alt: 'Italian Statuario marble-look porcelain tile in a grand luxury hotel lobby with dramatic white veining and polished finish',
  finish: 'Polished',
  application: 'Hotel Lobby',
  isWide: true
},
{
  id: 'it-2',
  mainCategory: 'Porcelain',
  subCategory: 'Italian Porcelain',
  origin: 'Italian',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Calacatta Oro',
  subtitle: 'Italian Porcelain',
  image: "/assets/images/stile-gallery-sm-1778488795201.jpg",
  alt: 'Calacatta gold veined Italian porcelain tile in a luxury bathroom with warm ambient lighting and gold fixtures',
  finish: 'Glossy',
  application: 'Luxury Bathroom'
},
{
  id: 'it-3',
  mainCategory: 'Porcelain',
  subCategory: 'Italian Porcelain',
  origin: 'Italian',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Grigio Cemento',
  subtitle: 'Italian Porcelain',
  image: "/assets/images/MEDLEY-Amb-Cream-Negozio-Mood-Verve-Ritual-1-1778075261248.jpeg",
  alt: 'Italian grey concrete-look porcelain tile in a modern minimalist commercial space with clean lines and industrial aesthetic',
  finish: 'Matte',
  application: 'Commercial Space'
},
{
  id: 'it-4',
  mainCategory: 'Porcelain',
  subCategory: 'Italian Porcelain',
  origin: 'Italian',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Nero Assoluto',
  subtitle: 'Italian Porcelain',
  image: "/assets/images/GENESIS-Living-Floor-Cocoa-60x120-Wall-Storm-120x280-1-1778074619359.webp",
  alt: 'Italian matte black porcelain tile in a dramatic luxury penthouse bathroom with dark stone aesthetic and gold accents',
  finish: 'Matte',
  application: 'Penthouse Suite'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 1: PORCELAIN — INDIAN PREMIUM (EXCLUSIVE)
// ══════════════════════════════════════════════════════════════════
{
  id: 'in-1',
  mainCategory: 'Porcelain',
  subCategory: 'Indian Premium Porcelain',
  origin: 'Indian Premium',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Ivory Marble Supreme',
  subtitle: 'Indian Premium · Exclusive',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19d88c62a-1777132759011.png",
  alt: 'Indian premium ivory marble-look porcelain tile in a bright luxury showroom with high-gloss finish and architectural lighting',
  finish: 'High Gloss',
  application: 'Luxury Showroom',
  isExclusive: true,
  isWide: true
},
{
  id: 'in-2',
  mainCategory: 'Porcelain',
  subCategory: 'Indian Premium Porcelain',
  origin: 'Indian Premium',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Slate Anthracite Pro',
  subtitle: 'Indian Premium · Exclusive',
  image: "/assets/images/AGATHOS-Reception_Anthracite-120x280-Furniture-White-120x280-1-1778074721849.jpg",
  alt: 'Indian premium dark anthracite slate-look porcelain tile in a contemporary corporate office with dramatic lighting',
  finish: 'Matte',
  application: 'Corporate Office',
  isExclusive: true
},
{
  id: 'in-3',
  mainCategory: 'Porcelain',
  subCategory: 'Indian Premium Porcelain',
  origin: 'Indian Premium',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Beige Travertino Royal',
  subtitle: 'Indian Premium · Exclusive',
  image: "/assets/images/CT1348BI7523_AURA280X120_AURA_SZ4-1778051933836.jpg",
  alt: 'Indian premium beige travertine-look porcelain tile in a warm residential living room with natural stone aesthetic',
  finish: 'Textured',
  application: 'Residential Villa',
  isExclusive: true
},
{
  id: 'in-4',
  mainCategory: 'Porcelain',
  subCategory: 'Indian Premium Porcelain',
  origin: 'Indian Premium',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Onyx Black Diamond',
  subtitle: 'Indian Premium · Exclusive',
  image: "/assets/images/LINCOLN-LIVING-120x280_cover-h-1778074778416.webp",
  alt: 'Indian premium black onyx-look porcelain tile in a dramatic luxury penthouse with gold accents and city views',
  finish: 'Polished',
  application: 'Penthouse',
  isExclusive: true
},

// ══════════════════════════════════════════════════════════════════
// SECTION 1: PORCELAIN — EGYPTIAN
// ══════════════════════════════════════════════════════════════════
{
  id: 'eg-1',
  mainCategory: 'Porcelain',
  subCategory: 'Egyptian Porcelain',
  origin: 'Egyptian',
  sizes: ['25×75', '30×90', '30×120'],
  title: 'Desert Sand Warm',
  subtitle: 'Egyptian Porcelain',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c159ab09-1778048184412.png",
  alt: 'Egyptian desert sand porcelain tile in a warm Mediterranean residential interior with natural earthy tones and matte finish',
  finish: 'Matte',
  application: 'Residential Interior',
  isWide: true
},
{
  id: 'eg-2',
  mainCategory: 'Porcelain',
  subCategory: 'Egyptian Porcelain',
  origin: 'Egyptian',
  sizes: ['25×75', '30×90', '30×120'],
  title: 'Terracotta Warm',
  subtitle: 'Egyptian Porcelain',
  image: "/assets/images/426-1778052022027.jpg",
  alt: 'Egyptian warm terracotta-toned porcelain tile in a cozy residential space with Mediterranean-inspired decor',
  finish: 'Textured',
  application: 'Mediterranean Villa'
},
{
  id: 'eg-3',
  mainCategory: 'Porcelain',
  subCategory: 'Egyptian Porcelain',
  origin: 'Egyptian',
  sizes: ['25×75', '30×90', '30×120'],
  title: 'Bianco Puro',
  subtitle: 'Egyptian Porcelain',
  image: "/assets/images/best-Indian-Tiles-2-1778052078695.webp",
  alt: 'Egyptian pure white porcelain tile in a bright modern apartment with clean minimalist design and natural light',
  finish: 'Glossy',
  application: 'Modern Apartment'
},
{
  id: 'eg-4',
  mainCategory: 'Porcelain',
  subCategory: 'Egyptian Porcelain',
  origin: 'Egyptian',
  sizes: ['25×75', '30×90', '30×120'],
  title: 'Grigio Chiaro',
  subtitle: 'Egyptian Porcelain',
  image: "/assets/images/MEDLEY-Amb-Cream-Negozio-Mood-Verve-Ritual-1-1778075261248.jpeg",
  alt: 'Egyptian light grey porcelain tile in a contemporary commercial space with clean lines and polished finish',
  finish: 'Polished',
  application: 'Commercial Space'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 1: PORCELAIN SLABS
// ══════════════════════════════════════════════════════════════════
{
  id: 'de-1',
  mainCategory: 'Porcelain',
  subCategory: 'German Porcelain',
  origin: 'German',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Steingrau Anthrazit',
  subtitle: 'German Porcelain',
  image: "/assets/images/CONCRETE_OK.jpg-1778072946485.webp",
  alt: 'German anthracite stone-look porcelain tile in a modern industrial interior with precise finish',
  finish: 'Matte',
  application: 'Commercial & Residential'
},
{
  id: 'de-2',
  mainCategory: 'Porcelain',
  subCategory: 'German Porcelain',
  origin: 'German',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Weiss Marmor Premium',
  subtitle: 'German Porcelain',
  image: "/assets/images/download__17_-1778488579453.jpg",
  alt: 'German white marble-look premium porcelain tile with subtle veining in a luxury bathroom setting',
  finish: 'Polished',
  application: 'Luxury Bathrooms'
},
{
  id: 'de-3',
  mainCategory: 'Porcelain',
  subCategory: 'German Porcelain',
  origin: 'German',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Beton Grau Industrial',
  subtitle: 'German Porcelain',
  image: "/assets/images/CEMENTO-NUOVO-IVORY-120x120-1-1778165971228.webp",
  alt: 'German concrete-look grey porcelain tile in a contemporary open-plan space with industrial aesthetic',
  finish: 'Matte',
  application: 'Open-Plan Spaces'
},
{
  id: 'de-4',
  mainCategory: 'Porcelain',
  subCategory: 'German Porcelain',
  origin: 'German',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Elfenbein Travertin',
  subtitle: 'German Porcelain',
  image: "/assets/images/LINCOLN-LIVING-120x280_cover-h-1778074778416.webp",
  alt: 'German ivory travertine-look porcelain tile in a warm residential living room with natural light',
  finish: 'Glossy',
  application: 'Residential Flooring'
},
{
  id: 'cn-1',
  mainCategory: 'Porcelain',
  subCategory: 'Chinese Porcelain',
  origin: 'Chinese',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Jade White Marble',
  subtitle: 'Chinese Porcelain',
  image: "/assets/images/stile-gallery-sm-1778488795201.jpg",
  alt: 'Chinese jade white marble-look porcelain tile in a bright luxury bathroom with elegant finish',
  finish: 'Polished',
  application: 'Luxury Bathrooms'
},
{
  id: 'cn-2',
  mainCategory: 'Porcelain',
  subCategory: 'Chinese Porcelain',
  origin: 'Chinese',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Golden Dragon Stone',
  subtitle: 'Chinese Porcelain',
  image: "/assets/images/DUBAI-GOLD-1778166014325.webp",
  alt: 'Chinese golden stone-look porcelain tile with warm tones in a premium hotel lobby setting',
  finish: 'Polished',
  application: 'Hotel Lobbies'
},
{
  id: 'cn-3',
  mainCategory: 'Porcelain',
  subCategory: 'Chinese Porcelain',
  origin: 'Chinese',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Ink Black Slate',
  subtitle: 'Chinese Porcelain',
  image: "/assets/images/AGATHOS-Reception_Anthracite-120x280-Furniture-White-120x280-1-1778074721849.jpg",
  alt: 'Chinese ink black slate-look porcelain tile in a sophisticated reception area with dramatic contrast',
  finish: 'Matte',
  application: 'Reception Areas'
},
{
  id: 'cn-4',
  mainCategory: 'Porcelain',
  subCategory: 'Chinese Porcelain',
  origin: 'Chinese',
  sizes: ['60×60', '60×120', '120×120', '180×180'],
  title: 'Pearl Cream Elegance',
  subtitle: 'Chinese Porcelain',
  image: "/assets/images/GENESIS-Living-Floor-Cocoa-60x120-Wall-Storm-120x280-1-1778074619359.webp",
  alt: 'Chinese pearl cream porcelain tile in a warm contemporary living space with refined elegance',
  finish: 'Glossy',
  application: 'Living Spaces'
},
{
  id: 'sl-1',
  mainCategory: 'Porcelain',
  subCategory: 'Porcelain Slabs',
  origin: 'Slabs',
  sizes: ['120×300', '120×280'],
  title: 'Calacatta Feature Wall',
  subtitle: 'Porcelain Slab · 120×300 cm',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e481eb37-1776941036416.png",
  alt: 'Large format Calacatta porcelain slab as a dramatic floor-to-ceiling feature wall in a luxury penthouse living room',
  finish: 'Polished',
  application: 'Feature Walls',
  isWide: true
},
{
  id: 'sl-2',
  mainCategory: 'Porcelain',
  subCategory: 'Porcelain Slabs',
  origin: 'Slabs',
  sizes: ['120×300', '120×280'],
  title: 'Statuario Grand Floor',
  subtitle: 'Porcelain Slab · 120×280 cm',
  image: "/assets/images/101174308_room3-1778075372784.webp",
  alt: 'Seamless large format Statuario porcelain slab flooring in a bright luxury open-plan living area with warm natural light',
  finish: 'Matte',
  application: 'Luxury Flooring'
},
{
  id: 'sl-3',
  mainCategory: 'Porcelain',
  subCategory: 'Porcelain Slabs',
  origin: 'Slabs',
  sizes: ['120×300', '120×280'],
  title: 'Grey Stone Spa',
  subtitle: 'Porcelain Slab · 120×300 cm',
  image: "/assets/images/stile-gallery-sm-1778052300570.jpg",
  alt: 'Floor-to-ceiling grey stone porcelain slab in a premium hotel spa bathroom with seamless installation and soft lighting',
  finish: 'Glossy',
  application: 'Bathrooms'
},
{
  id: 'sl-4',
  mainCategory: 'Porcelain',
  subCategory: 'Porcelain Slabs',
  origin: 'Slabs',
  sizes: ['120×300', '120×280'],
  title: 'White Marble Countertop',
  subtitle: 'Porcelain Slab · 120×280 cm',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14fac8c01-1772134652281.png",
  alt: 'Ultra-thin white marble-look porcelain slab as a kitchen countertop with waterfall edge in a modern luxury kitchen',
  finish: 'Polished',
  application: 'Kitchen Countertops'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 2: PARQUET — SPANISH
// ══════════════════════════════════════════════════════════════════
{
  id: 'pq-sp-1',
  mainCategory: 'Parquet',
  subCategory: 'Spanish Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Roble Español Natural',
  subtitle: 'Spanish Parquet',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_160fac489-1772104050808.png",
  alt: 'Spanish natural oak herringbone parquet flooring in a modern luxury villa living room with floor-to-ceiling windows and natural daylight',
  finish: 'Natural Oak',
  application: 'Luxury Villa',
  isWide: true
},
{
  id: 'pq-sp-2',
  mainCategory: 'Parquet',
  subCategory: 'Spanish Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Nogal Ahumado',
  subtitle: 'Spanish Parquet',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ad859d54-1772104252918.png",
  alt: 'Spanish smoked walnut wide plank parquet flooring in a warm residential dining room with golden hour light',
  finish: 'Smoked Walnut',
  application: 'Dining Room'
},
{
  id: 'pq-sp-3',
  mainCategory: 'Parquet',
  subCategory: 'Spanish Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Fresno Blanqueado',
  subtitle: 'Spanish Parquet',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e13b397d-1764793776835.png",
  alt: 'Spanish bleached ash parquet flooring in a contemporary open-plan apartment with Scandinavian-inspired interior design',
  finish: 'Bleached Ash',
  application: 'Contemporary Apartment'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 2: PARQUET — ITALIAN
// ══════════════════════════════════════════════════════════════════
{
  id: 'pq-it-1',
  mainCategory: 'Parquet',
  subCategory: 'Italian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Rovere Chevron',
  subtitle: 'Italian Parquet',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f8cf77e5-1772202680315.png",
  alt: 'Italian oak chevron parquet flooring in a high-end penthouse suite with panoramic city skyline views at dusk',
  finish: 'Deep Walnut',
  application: 'Penthouse Suite',
  isWide: true
},
{
  id: 'pq-it-2',
  mainCategory: 'Parquet',
  subCategory: 'Italian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Noce Italiano',
  subtitle: 'Italian Parquet',
  image: "/assets/images/Abea-miel-20x120-living-sanstapis-600x600-1778052381432.jpg",
  alt: 'Italian walnut parquet flooring in a grand villa entrance foyer with chandelier and marble staircase',
  finish: 'Dark Walnut',
  application: 'Villa Entrance'
},
{
  id: 'pq-it-3',
  mainCategory: 'Parquet',
  subCategory: 'Italian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Rovere Grigio',
  subtitle: 'Italian Parquet',
  image: "/assets/images/download__6_-1778052357223.jpg",
  alt: 'Italian grey oak wide plank parquet flooring in a contemporary master bedroom with soft ambient lighting',
  finish: 'Grey Oak',
  application: 'Master Bedroom'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 2: PARQUET — INDIAN
// ══════════════════════════════════════════════════════════════════
{
  id: 'pq-in-1',
  mainCategory: 'Parquet',
  subCategory: 'Indian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Teak Herringbone',
  subtitle: 'Indian Parquet',
  image: "https://images.unsplash.com/photo-1548268364-3acee266b695",
  alt: 'Indian teak herringbone parquet flooring in a warm luxury villa living room with rich brown tones and natural light',
  finish: 'Natural Teak',
  application: 'Luxury Villa',
  isWide: true
},
{
  id: 'pq-in-2',
  mainCategory: 'Parquet',
  subCategory: 'Indian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Mahogany Straight',
  subtitle: 'Indian Parquet',
  image: "/assets/images/download__3_-1778052422346.jpg",
  alt: 'Indian mahogany straight-lay parquet flooring in a classic hotel corridor with warm amber lighting',
  finish: 'Rich Mahogany',
  application: 'Hotel Corridor'
},
{
  id: 'pq-in-3',
  mainCategory: 'Parquet',
  subCategory: 'Indian Parquet',
  sizes: ['15×120', '20×120', '30×120', '60×120'],
  title: 'Bamboo Blonde',
  subtitle: 'Indian Parquet',
  image: "/assets/images/download-1778052445258.jpg",
  alt: 'Indian blonde bamboo parquet flooring in a bright modern office space with minimalist Scandinavian design',
  finish: 'Blonde Bamboo',
  application: 'Corporate Office'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 3: SANITARY WARE
// ══════════════════════════════════════════════════════════════════
{
  id: 'sw-wh-1',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Wall-Hung Toilets',
  title: 'Rimless Wall-Hung WC',
  subtitle: 'Hidden Tank System',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cf3a06e7-1777413046406.png",
  alt: 'Premium rimless wall-hung toilet with hidden cistern in a minimalist white bathroom with clean lines and soft lighting',
  finish: 'Gloss White',
  application: 'Luxury Bathroom',
  isWide: true
},
{
  id: 'sw-wh-2',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Wall-Hung Toilets',
  title: 'Matte Black Wall-Hung',
  subtitle: 'Hidden Tank System',
  image: "https://images.unsplash.com/photo-1642755623043-3418c53d6c82",
  alt: 'Premium wall-mounted matte black toilet in a contemporary European designer bathroom with dark charcoal stone walls',
  finish: 'Matte Black',
  application: 'Designer Suite'
},
{
  id: 'sw-fm-1',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Floor-Mounted Toilets',
  title: 'Classic Floor WC',
  subtitle: 'Floor-Mounted',
  image: "/assets/images/NP-T3_1._1-1778075951962.webp",
  alt: 'Classic white floor-mounted toilet in a bright residential bathroom with marble floor tiles and natural light',
  finish: 'Gloss White',
  application: 'Residential Bathroom'
},
{
  id: 'sw-sh-1',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Showers & Shower Systems',
  title: 'Rain Shower System',
  subtitle: 'Ceiling-Mounted',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f90f5b47-1772102922459.png",
  alt: 'Luxury walk-in rain shower system in a spa-style bathroom with ceiling-mounted rainfall showerhead and body jets',
  finish: 'Brushed Nickel',
  application: 'Spa Bathroom',
  isWide: true
},
{
  id: 'sw-sh-2',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Showers & Shower Systems',
  title: 'Frameless Glass Shower',
  subtitle: 'Walk-In Enclosure',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_178ebd28b-1772151060070.png",
  alt: 'Frameless glass walk-in shower enclosure in a modern luxury bathroom with marble walls and gold hardware',
  finish: 'Chrome & Glass',
  application: 'Luxury Villa'
},
{
  id: 'sw-wb-1',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Washbasins',
  title: 'Vessel Basin Marble',
  subtitle: 'Counter-Top Basin',
  image: "https://images.unsplash.com/photo-1731643781809-03d8b7fc3120",
  alt: 'Luxury white vessel washbasin on a dark walnut vanity countertop with brushed gold faucet in a premium bathroom',
  finish: 'White Ceramic',
  application: 'Premium Bathroom'
},
{
  id: 'sw-wb-2',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Washbasins',
  title: 'Double Undermount Basin',
  subtitle: 'Built-In Double Sink',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16558a5ba-1772071814145.png",
  alt: 'Double undermount washbasin in a luxury master bathroom vanity with marble countertop and gold faucets',
  finish: 'White Ceramic',
  application: 'Master Bathroom'
},
{
  id: 'sw-fx-1',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Faucets & Mixers',
  title: 'Gold Waterfall Mixer',
  subtitle: 'Basin Faucet',
  image: "https://images.unsplash.com/photo-1644916925497-109cbd92087d",
  alt: 'Close-up of a premium brushed gold waterfall bathroom faucet on a white Carrara marble countertop with water flowing elegantly',
  finish: 'Brushed Gold',
  application: 'Luxury Bathroom'
},
{
  id: 'sw-fx-2',
  mainCategory: 'Sanitary Ware',
  subCategory: 'Faucets & Mixers',
  title: 'Chrome Thermostatic',
  subtitle: 'Shower Mixer',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e5538ca7-1772377409896.png",
  alt: 'Premium chrome thermostatic shower mixer with multiple outlets in a modern spa bathroom with stone walls',
  finish: 'Polished Chrome',
  application: 'Spa Shower'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 4: MARBLE & GRANITE STAIRS
// ══════════════════════════════════════════════════════════════════
{
  id: 'mg-1',
  mainCategory: 'Marble & Granite',
  subCategory: 'Luxury Marble Stairs',
  title: 'Grand Curved Staircase',
  subtitle: 'White Carrara Marble',
  image: "https://images.unsplash.com/photo-1716745101629-79116b810566",
  alt: 'Grand curved white Carrara marble staircase in a palatial luxury villa entrance hall with gold railings and chandelier',
  finish: 'Honed',
  application: 'Luxury Villa',
  isWide: true
},
{
  id: 'mg-2',
  mainCategory: 'Marble & Granite',
  subCategory: 'Luxury Marble Stairs',
  title: 'Floating Marble Steps',
  subtitle: 'Statuario White',
  image: "/assets/images/Italian-Gzay-Marble-Suitable-for-Decorating-High-end-Hotel-Apartment-Walls-and-Steps-Anti-slip-Durable-Waterproof__1_-1778050822077.jpg",
  alt: 'Modern floating white Statuario marble staircase in a contemporary luxury penthouse with open riser design and glass balustrade',
  finish: 'Polished',
  application: 'Penthouse'
},
{
  id: 'mg-3',
  mainCategory: 'Marble & Granite',
  subCategory: 'Granite Stairs',
  title: 'Nero Granite Steps',
  subtitle: 'Absolute Black Granite',
  image: "/assets/images/download__7_-1778050719618.jpg",
  alt: 'Dramatic absolute black granite staircase in a modern luxury residence with steel balustrade and dramatic lighting',
  finish: 'Polished',
  application: 'Modern Residence'
},
{
  id: 'mg-4',
  mainCategory: 'Marble & Granite',
  subCategory: 'Granite Stairs',
  title: 'Grey Granite Classic',
  subtitle: 'Silver Grey Granite',
  image: "/assets/images/download__10_-1778050702935.jpg",
  alt: 'Classic silver grey granite staircase in a commercial building lobby with warm ambient lighting and marble walls',
  finish: 'Flamed',
  application: 'Commercial Lobby'
},
{
  id: 'mg-5',
  mainCategory: 'Marble & Granite',
  subCategory: 'Luxury Marble Stairs',
  title: 'Spiral Onyx Staircase',
  subtitle: 'Amber Onyx Marble',
  image: "/assets/images/download__9_-1778050797214.jpg",
  alt: 'Spectacular spiral amber onyx marble staircase in a luxury hotel lobby with backlit steps and dramatic golden glow',
  finish: 'Polished',
  application: 'Hotel Lobby'
},
{
  id: 'mg-6',
  mainCategory: 'Marble & Granite',
  subCategory: 'Luxury Marble Stairs',
  title: 'Emperador Dark Steps',
  subtitle: 'Classic Style',
  image: "/assets/images/e250c1e013d1383519737d470c8f76c6-1778050834152.jpg",
  alt: 'Classic dark Emperador marble staircase in a traditional luxury villa with ornate gold railings and warm lighting',
  finish: 'Honed',
  application: 'Classic Villa'
},

// ══════════════════════════════════════════════════════════════════
// SECTION 5: COUNTERTOPS
// ══════════════════════════════════════════════════════════════════
{
  id: 'ct-k-1',
  mainCategory: 'Countertops',
  subCategory: 'Kitchen Countertops',
  title: 'Calacatta Gold Island',
  subtitle: 'Marble Kitchen Countertop',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_112929d6a-1771889060088.png",
  alt: 'Thick Calacatta Gold marble waterfall kitchen island countertop in a luxury penthouse kitchen with warm ambient lighting',
  finish: 'Polished Marble',
  application: 'Penthouse Kitchen',
  isWide: true
},
{
  id: 'ct-k-2',
  mainCategory: 'Countertops',
  subCategory: 'Kitchen Countertops',
  title: 'Black Granite Kitchen',
  subtitle: 'Granite Kitchen Countertop',
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_6.43.13_PM__1_-1778076070625.jpeg",
  alt: 'Sleek absolute black granite kitchen countertop in a modern luxury kitchen with white cabinetry and stainless appliances',
  finish: 'Polished Granite',
  application: 'Modern Kitchen'
},
{
  id: 'ct-k-3',
  mainCategory: 'Countertops',
  subCategory: 'Kitchen Countertops',
  title: 'Porcelain Slab Kitchen',
  subtitle: 'Porcelain Slab Countertop',
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_6.43.14_PM__3_-1778052752806.jpeg",
  alt: 'Large format white porcelain slab kitchen countertop with seamless waterfall edge in a contemporary luxury kitchen',
  finish: 'Matte Porcelain',
  application: 'Contemporary Kitchen'
},
{
  id: 'ct-b-1',
  mainCategory: 'Countertops',
  subCategory: 'Bathroom Vanity Tops',
  title: 'Arabescato Vanity',
  subtitle: 'Marble Bathroom Vanity',
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_6.43.10_PM__3_-1778052843011.jpeg",
  alt: 'Luxury Arabescato marble bathroom vanity countertop with double undermount sinks and brushed gold faucets in a premium bathroom',
  finish: 'Honed Marble',
  application: 'Master Bathroom',
  isWide: true
},
{
  id: 'ct-b-2',
  mainCategory: 'Countertops',
  subCategory: 'Bathroom Vanity Tops',
  title: 'Bardiglio Grey Vanity',
  subtitle: 'Granite Bathroom Vanity',
  image: "/assets/images/WhatsApp_Image_2026-04-27_at_6.43.10_PM__3_-1778052843011.jpeg",
  alt: 'Luxury bathroom vanity countertop in grey Bardiglio granite with single undermount sink and chrome faucet',
  finish: 'Honed Granite',
  application: 'Luxury Bathroom'
},
{
  id: 'ct-b-3',
  mainCategory: 'Countertops',
  subCategory: 'Bathroom Vanity Tops',
  title: 'White Slab Vanity',
  subtitle: 'Porcelain Slab Vanity',
  image: "/assets/images/c76d8b1776a24b613973d8221d5447b9-1778052910861.jpg",
  alt: 'Sleek white porcelain slab bathroom vanity top with vessel basin and matte black faucet in a modern spa bathroom',
  finish: 'Polished Porcelain',
  application: 'Spa Bathroom'
}];


// ─── Section Config (ordered) ─────────────────────────────────────────────────

const SECTION_ORDER: MainCategory[] = ['Porcelain', 'Parquet', 'Sanitary Ware', 'Marble & Granite', 'Countertops'];

const PORCELAIN_SUBSECTIONS = [
'Spanish Porcelain',
'Italian Porcelain',
'Indian Premium Porcelain',
'Egyptian Porcelain',
'Porcelain Slabs'];


const PARQUET_SUBSECTIONS = ['Spanish Parquet', 'Italian Parquet', 'Indian Parquet'];

const SANITARY_SUBSECTIONS = [
'Wall-Hung Toilets',
'Floor-Mounted Toilets',
'Showers & Shower Systems',
'Washbasins',
'Faucets & Mixers'];


const MARBLE_SUBSECTIONS = ['Luxury Marble Stairs', 'Granite Stairs'];

const COUNTERTOP_SUBSECTIONS = ['Kitchen Countertops', 'Bathroom Vanity Tops'];

// ─── Filter Types ─────────────────────────────────────────────────────────────

const MAIN_CATEGORIES: MainCategory[] = ['All', ...SECTION_ORDER];
const ORIGINS: PorcelainOrigin[] = ['All Origins', 'Spanish', 'Italian', 'Indian Premium', 'Egyptian', 'German', 'Chinese'];
const SIZES: SizeFilter[] = ['All Sizes', '60×60', '60×120', '120×120', '180×180', '25×75', '30×90', '30×120', '15×120', '20×120', '120×300', '120×280'];

// ─── Quick View Modal ─────────────────────────────────────────────────────────

function QuickViewModal({ product, onClose }: {product: Product;onClose: () => void;}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {if (e.key === 'Escape') onClose();};
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative z-10 bg-white max-w-3xl w-full overflow-hidden shadow-2xl"
        style={{ animation: 'modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1)' }}
        onClick={(e) => e.stopPropagation()}>
        
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[400px] overflow-hidden">
            <Image src={product.image} alt={product.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            {product.isExclusive &&
            <div className="absolute top-4 left-4 bg-[#C9A84C] text-black text-[9px] font-bold uppercase px-3 py-1.5 tracking-[0.2em]">
                Exclusive Collection
              </div>
            }
          </div>
          <div className="p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-[#C9A84C]" />
                <span className="text-[10px] uppercase text-[#C9A84C] font-medium tracking-[0.2em]">
                  {product.mainCategory}{product.origin ? ` · ${product.origin}` : ''}
                </span>
              </div>
              <h3 className="text-2xl font-light mb-1" style={{ fontFamily: 'Georgia, serif' }}>{product.title}</h3>
              <p className="text-gray-400 text-sm mb-6">{product.subtitle}</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <span className="text-xs uppercase text-gray-400 tracking-[0.12em]">Finish</span>
                  <span className="text-xs font-medium text-gray-700">{product.finish}</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <span className="text-xs uppercase text-gray-400 tracking-[0.12em]">Application</span>
                  <span className="text-xs font-medium text-gray-700">{product.application}</span>
                </div>
                {product.sizes && product.sizes.length > 0 &&
                <div className="flex items-start justify-between border-b border-gray-100 pb-2">
                    <span className="text-xs uppercase text-gray-400 tracking-[0.12em]">Sizes</span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {product.sizes.map((s) =>
                    <span key={s} className="text-[10px] border border-[#C9A84C]/40 text-[#C9A84C] px-2 py-0.5">{s} cm</span>
                    )}
                    </div>
                  </div>
                }
              </div>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white text-xs uppercase px-6 py-3 hover:bg-[#C9A84C] transition-colors duration-300 tracking-[0.16em]">
              
              Request Sample
            </a>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-black/20 hover:bg-black/40 text-white transition-colors duration-200"
          aria-label="Close">
          
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>);

}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product, index, onQuickView }: {product: Product;index: number;onQuickView: (p: Product) => void;}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index % 4 * 80);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden cursor-pointer group ${product.isWide ? 'col-span-2' : 'col-span-1'}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${index % 4 * 0.08}s, transform 0.6s ease ${index % 4 * 0.08}s`,
        aspectRatio: product.isWide ? '16/7' : '4/3'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onQuickView(product)}>
      
      <Image
        src={product.image}
        alt={product.alt}
        fill
        className="object-cover"
        style={{
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94)'
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
      
      {/* Base gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.08) 55%, transparent 80%)' }} />
      
      {/* Hover overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{ background: 'rgba(0,0,0,0.15)', opacity: hovered ? 1 : 0 }} />
      
      {/* Exclusive badge */}
      {product.isExclusive &&
      <div className="absolute top-4 left-4 z-10 bg-[#C9A84C] text-black text-[9px] font-bold uppercase px-3 py-1 tracking-[0.2em]">
          Exclusive
        </div>
      }
      {/* Origin/Category badge */}
      {!product.isExclusive &&
      <div
        className="absolute top-4 left-4 z-10 transition-all duration-300"
        style={{ opacity: hovered ? 1 : 0.8, transform: hovered ? 'translateY(0)' : 'translateY(-3px)' }}>
        
          <span
          className="text-[9px] font-bold tracking-[0.22em] uppercase px-3 py-1.5"
          style={{
            background: 'rgba(10,10,10,0.65)',
            color: '#C9A84C',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(201,168,76,0.3)'
          }}>
          
            {product.origin ?? product.subCategory}
          </span>
        </div>
      }
      {/* Quick View */}
      <div
        className="absolute top-4 right-4 z-10 transition-all duration-300"
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(-6px)' }}>
        
        <button
          onClick={(e) => {e.stopPropagation();onQuickView(product);}}
          className="text-[9px] font-medium tracking-[0.18em] uppercase px-3 py-1.5 hover:bg-white/20 transition-colors duration-200"
          style={{
            background: 'rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
          
          Quick View
        </button>
      </div>
      {/* Size badges */}
      {product.sizes && product.sizes.length > 0 &&
      <div
        className="absolute bottom-16 left-4 z-10 flex flex-wrap gap-1 transition-all duration-400"
        style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(6px)' }}>
        
          {product.sizes.map((s) =>
        <span
          key={s}
          className="text-[9px] border border-[#C9A84C]/60 text-[#C9A84C] px-2 py-0.5"
          style={{ background: 'rgba(10,10,10,0.5)', backdropFilter: 'blur(4px)' }}>
          
              {s} cm
            </span>
        )}
        </div>
      }
      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <p className="text-white/55 text-[10px] uppercase tracking-[0.18em] mb-1">{product.application}</p>
        <div
          className="flex items-center gap-2 mt-1.5 transition-all duration-400"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(4px)' }}>
          
          <div className="w-4 h-px bg-[#C9A84C]" />
          <span className="text-[9px] uppercase tracking-[0.22em] font-semibold bg-gradient-to-r from-[#F5D98B] via-[#E8C060] to-[#C9A84C] bg-clip-text text-transparent drop-shadow-[0_1px_8px_rgba(201,168,76,0.5)]">{product.finish}</span>
        </div>
      </div>
    </div>);

}

// ─── Supplier Strip ───────────────────────────────────────────────────────────

function SupplierStrip({ suppliers, label }: {suppliers: string[];label: string;}) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const scrollToPartners = () => {
    const el = document.getElementById('trusted-partners-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return null;
}

// ─── Section Header ───────────────────────────────────────────────────────────

function SectionHeader({ number, title, subtitle, dark = false }: {number: string;title: string;subtitle: string;dark?: boolean;}) {
  return null;
}

// ─── Sub-Section Header ───────────────────────────────────────────────────────

function SubSectionHeader({ title, tag, isExclusive = false, dark = false }: {title: string;tag?: string;isExclusive?: boolean;dark?: boolean;}) {
  return null;
}

// ─── Product Grid ─────────────────────────────────────────────────────────────

function ProductGrid({ products, onQuickView, dark = false }: {products: Product[];onQuickView: (p: Product) => void;dark?: boolean;}) {
  return null;
}

// ─── Sticky Filter Bar ────────────────────────────────────────────────────────

function FilterBar({
  activeCategory,
  activeOrigin,
  activeSize,
  onCategory,
  onOrigin,
  onSize,
  resultCount








}: {activeCategory: MainCategory;activeOrigin: PorcelainOrigin;activeSize: SizeFilter;onCategory: (c: MainCategory) => void;onOrigin: (o: PorcelainOrigin) => void;onSize: (s: SizeFilter) => void;resultCount: number;}) {
  const showOrigin = activeCategory === 'All' || activeCategory === 'Porcelain';
  const showSize = activeCategory === 'All' || activeCategory === 'Porcelain';

  return (
    <div className="sticky top-0 z-50 bg-white/97 border-b border-gray-100" style={{ backdropFilter: 'blur(16px)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="py-4 space-y-3">
          {/* Row 1: Main categories */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[9px] uppercase text-gray-400 font-medium mr-2 tracking-[0.2em]">Category</span>
            {MAIN_CATEGORIES.map((cat) =>
            <button
              key={cat}
              onClick={() => onCategory(cat)}
              className="text-[10px] uppercase px-3 py-1.5 transition-all duration-200 font-medium tracking-[0.12em]"
              style={{
                background: activeCategory === cat ? '#0A0A0A' : 'transparent',
                color: activeCategory === cat ? '#C9A84C' : '#6B7280',
                border: activeCategory === cat ? '1px solid #0A0A0A' : '1px solid #E5E7EB'
              }}>
              
                {cat}
              </button>
            )}
            <span className="ml-auto text-[10px] text-gray-400 tracking-[0.1em]">
              {resultCount} {resultCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          {/* Row 2: Origin + Size */}
          {(showOrigin || showSize) &&
          <div className="flex items-center gap-6 flex-wrap border-t border-gray-50 pt-3">
              {showOrigin &&
            <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[9px] uppercase text-gray-400 font-medium mr-1 tracking-[0.2em]">Origin</span>
                  {ORIGINS.map((o) =>
              <button
                key={o}
                onClick={() => onOrigin(o)}
                className="text-[10px] uppercase px-2.5 py-1 transition-all duration-200 tracking-[0.1em]"
                style={{
                  background: activeOrigin === o ? '#C9A84C' : 'transparent',
                  color: activeOrigin === o ? '#0A0A0A' : '#9CA3AF',
                  border: activeOrigin === o ? '1px solid #C9A84C' : '1px solid #F3F4F6',
                  fontWeight: activeOrigin === o ? 600 : 400
                }}>
                
                      {o}
                    </button>
              )}
                </div>
            }
              {showSize &&
            <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[9px] uppercase text-gray-400 font-medium mr-1 tracking-[0.2em]">Size</span>
                  {SIZES.map((s) =>
              <button
                key={s}
                onClick={() => onSize(s)}
                className="text-[10px] px-2.5 py-1 transition-all duration-200 tracking-[0.08em]"
                style={{
                  background: activeSize === s ? '#C9A84C' : 'transparent',
                  color: activeSize === s ? '#0A0A0A' : '#9CA3AF',
                  border: activeSize === s ? '1px solid #C9A84C' : '1px solid #F3F4F6',
                  fontWeight: activeSize === s ? 600 : 400
                }}>
                
                      {s}
                    </button>
              )}
                </div>
            }
            </div>
          }
        </div>
      </div>
    </div>);

}

// ─── Filtered View ────────────────────────────────────────────────────────────

function FilteredView({ products, onQuickView }: {products: Product[];onQuickView: (p: Product) => void;}) {
  return (
    <section className="py-16 bg-[#FAFAF9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {products.length === 0 ?
        <div className="py-24 text-center">
            <p className="text-gray-400 text-sm tracking-[0.1em]">No products match the selected filters.</p>
          </div> :

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {products.map((p, i) =>
          <ProductCard key={p.id} product={p} index={i} onQuickView={onQuickView} />
          )}
          </div>
        }
      </div>
    </section>);

}

// ─── Full Catalog View ────────────────────────────────────────────────────────

function FullCatalogView({ onQuickView }: {onQuickView: (p: Product) => void;}) {
  const getProducts = (sub: string) => ALL_PRODUCTS.filter((p) => p.subCategory === sub);

  return (
    <>
      {/* ── SECTION 1: PORCELAIN ── */}
      <SectionHeader number="01" title="Porcelain" subtitle="Premium tiles & large-format slabs — Spanish · Italian · Indian Premium · Egyptian" />

      {PORCELAIN_SUBSECTIONS.map((sub) => {
        const prods = getProducts(sub);
        const isSlabs = sub === 'Porcelain Slabs';
        const isIndian = sub === 'Indian Premium Porcelain';
        const sizeTag = isSlabs ? '120×300 · 120×280 cm' : sub === 'Egyptian Porcelain' ? '25×75 · 30×90 · 30×120 cm' : '60×60 · 60×120 · 120×120 · 180×180 cm';
        const sectionId = sub.toLowerCase().replace(/\s+/g, '-');
        return (
          <div key={sub} id={sectionId}>
            <SubSectionHeader
              title={sub}
              tag={sizeTag}
              isExclusive={isIndian}
              dark={isSlabs} />
            
            <ProductGrid products={prods} onQuickView={onQuickView} dark={isSlabs} />
          </div>);

      })}

      {/* ── SECTION 2: PARQUET ── */}
      <SectionHeader number="02" title="Parquet" subtitle="Premium engineered wood flooring — Spanish · Italian · Indian" />

      {PARQUET_SUBSECTIONS.map((sub) => {
        const prods = getProducts(sub);
        const sectionId = sub.toLowerCase().replace(/\s+/g, '-');
        return (
          <div key={sub} id={sectionId}>
            <SubSectionHeader title={sub} tag="15×120 · 20×120 · 30×120 · 60×120 cm" />
            <ProductGrid products={prods} onQuickView={onQuickView} />
          </div>);

      })}

      <SupplierStrip suppliers={PORCELAIN_SUPPLIERS} label="Porcelain Suppliers & Partners" />

      {/* ── SECTION 3: SANITARY WARE ── */}
      <SectionHeader number="03" title="Sanitary Ware" subtitle="Complete bathroom solutions — Toilets · Showers · Basins · Faucets" dark />

      {SANITARY_SUBSECTIONS.map((sub) => {
        const prods = getProducts(sub);
        const sectionId = sub.toLowerCase().replace(/\s+/g, '-');
        return (
          <div key={sub} id={sectionId}>
            <SubSectionHeader title={sub} dark />
            <ProductGrid products={prods} onQuickView={onQuickView} dark />
          </div>);

      })}

      <SupplierStrip suppliers={SANITARY_SUPPLIERS} label="Sanitary Ware Suppliers & Partners" />

      {/* ── SECTION 4: MARBLE & GRANITE STAIRS ── */}
      <SectionHeader number="04" title="Marble & Granite Stairs" subtitle="Luxury staircases — Modern · Classic · Floating · Curved" />

      {MARBLE_SUBSECTIONS.map((sub) => {
        const prods = getProducts(sub);
        const sectionId = sub.toLowerCase().replace(/\s+/g, '-');
        return (
          <div key={sub} id={sectionId}>
            <SubSectionHeader title={sub} />
            <ProductGrid products={prods} onQuickView={onQuickView} />
          </div>);

      })}

      {/* ── SECTION 5: COUNTERTOPS ── */}
      <SectionHeader number="05" title="Countertops" subtitle="Kitchen & bathroom surfaces — Marble · Granite · Porcelain Slabs" dark />

      {COUNTERTOP_SUBSECTIONS.map((sub) => {
        const prods = getProducts(sub);
        const sectionId = sub.toLowerCase().replace(/\s+/g, '-');
        return (
          <div key={sub} id={sectionId}>
            <SubSectionHeader title={sub} dark />
            <ProductGrid products={prods} onQuickView={onQuickView} dark />
          </div>);

      })}
    </>);

}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ProductCatalogFilter() {
  const [activeCategory, setActiveCategory] = useState<MainCategory>('All');
  const [activeOrigin, setActiveOrigin] = useState<PorcelainOrigin>('All Origins');
  const [activeSize, setActiveSize] = useState<SizeFilter>('All Sizes');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const section = searchParams.get('section');
    const category = searchParams.get('category') as MainCategory | null;
    const origin = searchParams.get('origin') as PorcelainOrigin | null;

    if (category && ['Porcelain', 'Parquet', 'Sanitary Ware', 'Marble & Granite', 'Countertops'].includes(category)) {
      setActiveCategory(category);
    }
    if (origin && ['Spanish', 'Italian', 'Indian Premium', 'Egyptian'].includes(origin)) {
      setActiveOrigin(origin);
    }

    if (!section) return;
    // Small delay to allow page to render fully
    const timer = setTimeout(() => {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const applyFilter = useCallback((fn: () => void) => {
    setIsTransitioning(true);
    setTimeout(() => {fn();setIsTransitioning(false);}, 200);
  }, []);

  const handleCategory = (c: MainCategory) => {
    if (c === activeCategory) return;
    applyFilter(() => {setActiveCategory(c);setActiveOrigin('All Origins');setActiveSize('All Sizes');});
  };
  const handleOrigin = (o: PorcelainOrigin) => {if (o !== activeOrigin) applyFilter(() => setActiveOrigin(o));};
  const handleSize = (s: SizeFilter) => {if (s !== activeSize) applyFilter(() => setActiveSize(s));};

  const isFiltered = activeCategory !== 'All' || activeOrigin !== 'All Origins' || activeSize !== 'All Sizes';

  const filteredProducts = ALL_PRODUCTS.filter((p) => {
    if (activeCategory !== 'All' && p.mainCategory !== activeCategory) return false;
    if (activeOrigin !== 'All Origins' && p.origin !== activeOrigin) return false;
    if (activeSize !== 'All Sizes' && (!p.sizes || !p.sizes.includes(activeSize))) return false;
    return true;
  });

  return (
    <>
      <FilterBar
        activeCategory={activeCategory}
        activeOrigin={activeOrigin}
        activeSize={activeSize}
        onCategory={handleCategory}
        onOrigin={handleOrigin}
        onSize={handleSize}
        resultCount={isFiltered ? filteredProducts.length : ALL_PRODUCTS.length} />
      

      <div
        style={{
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'translateY(8px)' : 'translateY(0)',
          transition: 'opacity 0.2s ease, transform 0.2s ease'
        }}>
        
        {isFiltered ?
        <FilteredView products={filteredProducts} onQuickView={setQuickViewProduct} /> :

        <FullCatalogView onQuickView={setQuickViewProduct} />
        }
      </div>

      {quickViewProduct &&
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      }

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>);

}