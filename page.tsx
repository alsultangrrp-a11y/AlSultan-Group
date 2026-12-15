'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollAnimationInit from '../homepage/components/ScrollAnimationInit';
import AppImage from '@/components/ui/AppImage';
import Link from 'next/link';

const milestones = [
{
  year: '2005',
  icon: 'foundation',
  title: 'Company Foundation',
  desc: 'Al Sultan Group was established in the UAE, beginning its journey in supplying premium building materials and architectural surfaces.'
},
{
  year: '2006',
  icon: 'partnership',
  title: 'Egyptian Porcelain Agency',
  desc: 'The company secured its first porcelain agency partnership specializing in Egyptian porcelain products for the UAE market.'
},
{
  year: '2007',
  icon: 'agency',
  title: 'Chinese Sanitary Ware Agency',
  desc: 'Expanded operations through a sanitary ware agency partnership with leading manufacturers from China.'
},
{
  year: '2009',
  icon: 'marble',
  title: 'Spanish Porcelain Agency',
  desc: 'Established partnerships with premium Spanish porcelain suppliers, bringing European quality materials to the UAE.'
},
{
  year: '2010',
  icon: 'marble',
  title: 'Italian Porcelain Agency',
  desc: 'Expanded into luxury Italian porcelain collections with partnerships from renowned Italian manufacturers.'
},
{
  year: '2014',
  icon: 'achievement',
  title: 'Abu Dhabi Commercial Bank License',
  desc: 'Officially obtained Abu Dhabi Commercial Bank licensing and strengthened financial and commercial operations within the UAE.',
  highlight: true
},
{
  year: '2018',
  icon: 'expansion',
  title: 'Exclusive Premium Indian Porcelain Agency',
  desc: 'Secured an exclusive agency for premium Indian porcelain manufactured with Italian technology and Italian-quality production standards.'
}];



const values = [
{ title: 'Integrity', desc: 'Every product we supply meets the standard we would demand for our own homes. No compromise, ever.' },
{ title: 'Craftsmanship', desc: 'We partner only with manufacturers who share our obsession with precision, finish, and longevity.' },
{ title: 'Service', desc: 'From first consultation to final delivery, our team is present at every step of your project.' },
{ title: 'Legacy', desc: 'We build relationships that outlast projects. Our clients return because trust, once earned, endures.' }];


const team = [
{ name: 'Sultan Al Mansoori', role: 'Founder & Chairman', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ff763eb9-1763299281816.png", alt: 'Professional portrait of a distinguished UAE businessman in formal attire, confident expression, neutral background' },
{ name: 'Ahmed Al Sultan', role: 'Managing Director', image: "https://img.rocket.new/generatedImages/rocket_gen_img_15fd2ba0d-1771900593994.png", alt: 'Professional portrait of a young UAE executive in business attire, modern office setting' },
{ name: 'Fatima Al Rashidi', role: 'Head of Design & Procurement', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bc29a716-1763294114717.png", alt: 'Professional portrait of a UAE businesswoman in elegant attire, confident and approachable expression' }];


export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-end bg-luxury-black overflow-hidden">
          <div className="absolute inset-0">
            <AppImage
              src="/assets/images/Ambiente-CARIBBEAN-WHITE-1778505472556.jpg"
              alt="Modern luxury showroom interior showcasing premium porcelain tiles, marble surfaces, and elegant architectural finishes with bright soft lighting"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-50" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-24 pt-48 w-full">
            <div className="animate-on-scroll">
              <div className="flex items-center gap-4 mb-6">
                <div className="gold-rule-solid w-8" />
                <span className="text-xs uppercase text-gold/70 tracking-luxury font-medium" style={{ letterSpacing: '0.22em' }}>
                  Our Story
                </span>
              </div>
              <h1
                className="font-serif text-white"
                style={{ fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 0.92, fontWeight: 300, letterSpacing: '-0.02em' }}>
                
                Built on
                <br />
                <span className="italic text-gold">Excellence.</span>
              </h1>
              <div className="gold-rule w-48 mt-8" />
            </div>
          </div>
        </section>

        {/* Brand Story */}
        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 animate-on-scroll">
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden">
                    <AppImage
                      src="/assets/images/WhatsApp_Image_2026-04-29_at_6.41.32_PM-1777991187310.jpeg"
                      alt="Al Sultan Group showroom interior with premium porcelain tiles displayed in elegant setting, natural light, luxury atmosphere"
                      fill={false}
                      width={900}
                      height={1125}
                      className="w-full h-full object-cover" />
                    
                  </div>
                  <div className="absolute -bottom-5 -right-5 w-36 h-36 border border-gold/30 pointer-events-none" />
                  <div className="absolute -top-5 -left-5 w-24 h-24 border border-gold/15 pointer-events-none" />
                  {/* Floating stat */}
                  <div className="absolute bottom-8 -left-6 bg-luxury-black px-6 py-5 border border-gold/20">
                    <p className="font-serif text-gold" style={{ fontSize: '2.5rem', fontWeight: 300, lineHeight: 1 }}>+20</p>
                    <p className="text-white/50 text-xs uppercase tracking-wide mt-1" style={{ letterSpacing: '0.15em' }}>Years of Excellence</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 animate-on-scroll delay-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="gold-rule-solid w-8" />
                  <span className="text-xs uppercase text-muted-foreground tracking-luxury font-medium" style={{ letterSpacing: '0.22em' }}>
                    Who We Are
                  </span>
                </div>
                <h2
                  className="font-serif mb-8"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.05, fontWeight: 300, letterSpacing: '-0.01em' }}>
                  
                  A Legacy Built on
                  <br />
                  <span className="italic text-gold">Precision & Trust.</span>
                </h2>
                <div className="space-y-5">
                  <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1rem', fontWeight: 300, maxWidth: '52ch' }}>
                    Al Sultan Group was founded in Al Ain with a singular vision: to bring the world's finest building materials to the UAE's most discerning projects. From our base in the Industrial Area, we have grown into the region's most trusted name in premium surfaces.
                  </p>
                  <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1rem', fontWeight: 300, maxWidth: '52ch' }}>
                    We source directly from manufacturers in Spain, Italy, India, and Egypt — ensuring authenticity, quality, and competitive pricing that no intermediary can match. Every product in our showroom has been personally selected by our team.
                  </p>
                  <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1rem', fontWeight: 300, maxWidth: '52ch' }}>
                    Over 500 projects later, our commitment remains unchanged: to supply surfaces that define spaces, and to serve clients who refuse to settle for anything less than extraordinary.
                  </p>
                </div>
                <div className="gold-rule w-48 my-10" />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                  {[
                  { value: '5000+', label: 'Projects' },
                  { value: '20+', label: 'Years' },
                  { value: '7', label: 'Emirates' },
                  { value: '6', label: 'Countries Sourced' }]?.
                  map((stat, i) =>
                  <div key={i}>
                      <div className="gold-rule-solid w-6 mb-3" />
                      <p className="font-serif text-foreground" style={{ fontSize: '2rem', fontWeight: 300, lineHeight: 1 }}>{stat?.value}</p>
                      <p className="text-muted-foreground text-xs uppercase tracking-wide mt-1" style={{ letterSpacing: '0.12em' }}>{stat?.label}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 lg:py-32 bg-luxury-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
              <div className="animate-on-scroll">
                <div className="flex items-center gap-4 mb-4">
                  <div className="gold-rule-solid w-8" />
                  <span className="text-xs uppercase text-gold/60 tracking-luxury font-medium" style={{ letterSpacing: '0.22em' }}>
                    Our Foundation
                  </span>
                </div>
                <h2
                  className="font-serif text-white"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.05, fontWeight: 300 }}>
                  
                  The Values That
                  <br />
                  <span className="italic text-gold">Define Us.</span>
                </h2>
              </div>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
              {values?.map((value, i) =>
              <div
                key={i}
                className="bg-luxury-black p-10 group hover:bg-white/5 transition-colors duration-500 animate-on-scroll"
                style={{ transitionDelay: `${i * 80}ms` }}>
                
                  <div className="gold-rule-solid w-8 mb-6 group-hover:w-16 transition-all duration-500" />
                  <h3 className="font-serif text-white mb-4 group-hover:text-gold transition-colors duration-300" style={{ fontSize: '1.5rem', fontWeight: 400 }}>
                    {value?.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-300" style={{ fontSize: '0.9rem', fontWeight: 300 }}>
                    {value?.desc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Timeline — Premium Corporate Journey */}
        <section className="py-28 lg:py-40 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">

            {/* Section Header */}
            <div className="mb-20 lg:mb-28 animate-on-scroll">
              <div className="flex items-center gap-4 mb-5">
                <div className="gold-rule-solid w-8" />
                <span className="text-xs uppercase tracking-luxury font-semibold" style={{ letterSpacing: '0.26em', color: '#b8a06a' }}>
                  Our Corporate Journey
                </span>
              </div>
              <h2
                className="font-serif"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', lineHeight: 1.05, fontWeight: 300, color: '#1a1a1a' }}>
                Two Decades of
                <br />
                <span className="italic text-gold">Growth &amp; Excellence.</span>
              </h2>
              <p className="mt-6 max-w-2xl" style={{ fontSize: '1rem', fontWeight: 300, lineHeight: 1.9, color: '#6b6b6b' }}>
                From a single vision in 2005 to becoming one of the UAE's most trusted names in premium building materials — every milestone reflects our commitment to quality, global partnerships, and lasting excellence.
              </p>
            </div>

            {/* ── DESKTOP: Horizontal Timeline ── */}
            <div className="hidden lg:block">
              {/* Horizontal connector line */}
              <div className="relative mb-0">
                <div className="absolute top-[2.75rem] left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, #b8a06a 8%, #b8a06a 92%, transparent)' }} />

                {/* Year markers row */}
                <div className="grid grid-cols-7 gap-0">
                  {milestones?.map((m, i) =>
                  <div key={i} className="flex flex-col items-center animate-on-scroll" style={{ transitionDelay: `${i * 90}ms` }}>
                      {/* Dot on line */}
                      <div className="relative z-10 mb-0" style={{ marginTop: '1.75rem' }}>
                        <div
                        className={`rounded-full border-2 flex items-center justify-center transition-all duration-500 ${m?.highlight ? 'w-10 h-10 bg-gold border-gold shadow-lg' : 'w-6 h-6 bg-white border-gold/70 hover:bg-gold/20 hover:border-gold'}`}
                        style={{ boxShadow: m?.highlight ? '0 0 0 6px rgba(184,160,106,0.15)' : undefined }}>
                          {m?.highlight && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Cards row — alternating above/below */}
              <div className="grid grid-cols-7 gap-3 mt-0">
                {milestones?.map((m, i) => {
                  const isAbove = i % 2 === 0;
                  return (
                    <div
                      key={i}
                      className="flex flex-col animate-on-scroll"
                      style={{ transitionDelay: `${i * 90 + 150}ms` }}>
                      {/* Card above line */}
                      {isAbove ?
                      <div
                        className={`group relative p-5 border transition-all duration-400 cursor-default mb-6 ${m?.highlight ? 'border-gold/60 bg-gradient-to-b from-[#fdf8f0] to-white shadow-xl' : 'border-stone-200 bg-white hover:border-gold/50 hover:shadow-md'}`}
                        style={{ order: 1 }}>
                          {m?.highlight &&
                        <>
                              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/70" />
                              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/70" />
                            </>
                        }
                          <div className="font-serif text-gold mb-2 group-hover:scale-105 transition-transform duration-300 origin-left" style={{ fontSize: '1.9rem', fontWeight: 300, lineHeight: 1 }}>{m?.year}</div>
                          <div className="w-6 h-px bg-gold/60 mb-3" />
                          <h3 className="font-serif mb-2" style={{ fontSize: '0.82rem', fontWeight: 500, lineHeight: 1.4, color: '#1a1a1a', letterSpacing: '0.01em' }}>{m?.title}</h3>
                          <p style={{ fontSize: '0.72rem', fontWeight: 300, lineHeight: 1.75, color: '#7a7a7a' }}>{m?.desc}</p>
                          {m?.highlight &&
                        <div className="mt-3 inline-flex items-center gap-1.5">
                              <span className="text-gold/80 uppercase font-semibold" style={{ fontSize: '0.6rem', letterSpacing: '0.18em' }}>Key Milestone</span>
                            </div>
                        }
                        </div> :

                      <div className="mb-6" style={{ order: 1, visibility: 'hidden', pointerEvents: 'none' }}>
                          <div style={{ height: '1px' }} />
                        </div>
                      }

                      {/* Spacer for dot */}
                      <div style={{ order: 2, height: '5.5rem' }} />

                      {/* Card below line */}
                      {!isAbove ?
                      <div
                        className={`group relative p-5 border transition-all duration-400 cursor-default mt-6 ${m?.highlight ? 'border-gold/60 bg-gradient-to-b from-[#fdf8f0] to-white shadow-xl' : 'border-stone-200 bg-white hover:border-gold/50 hover:shadow-md'}`}
                        style={{ order: 3 }}>
                          {m?.highlight &&
                        <>
                              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/70" />
                              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/70" />
                            </>
                        }
                          <div className="font-serif text-gold mb-2 group-hover:scale-105 transition-transform duration-300 origin-left" style={{ fontSize: '1.9rem', fontWeight: 300, lineHeight: 1 }}>{m?.year}</div>
                          <div className="w-6 h-px bg-gold/60 mb-3" />
                          <h3 className="font-serif mb-2" style={{ fontSize: '0.82rem', fontWeight: 500, lineHeight: 1.4, color: '#1a1a1a', letterSpacing: '0.01em' }}>{m?.title}</h3>
                          <p style={{ fontSize: '0.72rem', fontWeight: 300, lineHeight: 1.75, color: '#7a7a7a' }}>{m?.desc}</p>
                          {m?.highlight &&
                        <div className="mt-3 inline-flex items-center gap-1.5">
                              <span className="text-gold/80 uppercase font-semibold" style={{ fontSize: '0.6rem', letterSpacing: '0.18em' }}>Key Milestone</span>
                            </div>
                        }
                        </div> :

                      <div style={{ order: 3 }} />
                      }
                    </div>);

                })}
              </div>
            </div>

            {/* ── MOBILE / TABLET: Vertical Timeline ── */}
            <div className="lg:hidden relative">
              {/* Vertical spine */}
              <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, transparent, #b8a06a 5%, #b8a06a 95%, transparent)' }} />

              <div className="space-y-0">
                {milestones?.map((m, i) =>
                <div
                  key={i}
                  className="relative pl-16 pb-10 animate-on-scroll"
                  style={{ transitionDelay: `${i * 100}ms` }}>

                    {/* Dot */}
                    <div
                    className={`absolute left-5 top-1 rounded-full border-2 flex items-center justify-center ${m?.highlight ? 'w-9 h-9 bg-gold border-gold' : 'w-5 h-5 bg-white border-gold/70'}`}
                    style={{ transform: 'translateX(-50%)', zIndex: 2, boxShadow: m?.highlight ? '0 0 0 5px rgba(184,160,106,0.15)' : undefined }}>
                      {m?.highlight && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>

                    {/* Card */}
                    <div
                    className={`relative p-6 border transition-all duration-300 ${m?.highlight ? 'border-gold/50 bg-gradient-to-br from-[#fdf8f0] to-white shadow-lg' : 'border-stone-200 bg-white hover:border-gold/40 hover:shadow-sm'}`}>
                      {m?.highlight &&
                    <>
                          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold/70" />
                          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold/70" />
                        </>
                    }
                      <div className="font-serif text-gold mb-2" style={{ fontSize: '2rem', fontWeight: 300, lineHeight: 1 }}>{m?.year}</div>
                      <div className="w-8 h-px bg-gold/60 mb-3" />
                      <h3 className="font-serif mb-2" style={{ fontSize: '1.05rem', fontWeight: 500, lineHeight: 1.4, color: '#1a1a1a' }}>{m?.title}</h3>
                      <p style={{ fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.85, color: '#6b6b6b' }}>{m?.desc}</p>
                      {m?.highlight &&
                    <div className="mt-3">
                          <span className="text-gold/80 uppercase font-semibold border border-gold/30 px-2.5 py-1" style={{ fontSize: '0.62rem', letterSpacing: '0.18em' }}>Key Milestone</span>
                        </div>
                    }
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-luxury-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-10 animate-on-scroll">
            <div>
              <h2
                className="font-serif text-white"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 300, lineHeight: 1.1 }}>
                
                Ready to Work
                <br />
                <span className="italic text-gold">With Us?</span>
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-gold text-luxury-black text-xs uppercase tracking-luxury font-semibold px-10 py-4 hover:bg-gold-light transition-all duration-300"
                style={{ letterSpacing: '0.18em' }}>
                
                Get in Touch
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 border border-white/30 text-white text-xs uppercase tracking-luxury font-medium px-10 py-4 hover:border-gold hover:text-gold transition-all duration-300"
                style={{ letterSpacing: '0.18em' }}>
                
                View Collections
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollAnimationInit />
    </>);



}