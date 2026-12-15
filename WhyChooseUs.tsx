import React from 'react';

const reasons = [
  {
    number: '01',
    title: 'Uncompromising Quality',
    description:
      'Every tile, slab, and fixture is inspected against international standards. We supply only what we would install ourselves.',
  },
  {
    number: '02',
    title: 'Global Sourcing',
    description:
      'Direct relationships with manufacturers in Spain, Italy, India, and Egypt. Premium materials, delivered without compromise.',
  },
  {
    number: '03',
    title: 'End-to-End Service',
    description:
      'From selection to delivery, our team guides every project with expertise. One partner for every surface in your space.',
  },
  {
    number: '04',
    title: 'UAE Market Expertise',
    description:
      'Rooted in Al Ain, operating across the Emirates. We understand the standards, climate, and taste of the UAE market.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 lg:py-40 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-10">
          <div className="animate-on-scroll">
            <div className="flex items-center gap-4 mb-5">
              <div className="gold-rule-solid w-10" />
              <span
                className="text-xs uppercase text-gold/55 font-medium"
                style={{ letterSpacing: '0.26em' }}>
                The Al Sultan Standard
              </span>
            </div>
            <h2
              className="font-serif text-white"
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                lineHeight: 1.02,
                fontWeight: 300,
                letterSpacing: '-0.015em',
              }}>
              Why Discerning Clients
              <br />
              <span className="italic text-gold">Choose Us.</span>
            </h2>
          </div>
          <p
            className="text-white/30 text-sm leading-relaxed max-w-xs animate-on-scroll delay-100"
            style={{ fontWeight: 300, lineHeight: 1.85 }}>
            Quality is not a claim. It is a practice — embedded in every decision we make.
          </p>
        </div>

        {/* Reasons list */}
        <div className="divide-y divide-white/8 animate-on-scroll delay-200">
          {reasons?.map((reason, i) => (
            <div
              key={i}
              className="why-item group py-12 flex flex-col md:flex-row md:items-start gap-6 md:gap-16 cursor-default rounded-sm"
              style={{ transition: 'background 0.4s, padding-left 0.4s' }}>
              <span
                className="why-number font-serif text-white/8 group-hover:text-gold/25 transition-colors duration-500"
                style={{ fontSize: '3.5rem', lineHeight: 1, fontWeight: 300, minWidth: '5rem' }}>
                {reason?.number}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className="gold-rule-solid w-8 opacity-35 group-hover:opacity-100 transition-opacity duration-400" />
                  <h3
                    className="font-serif text-white group-hover:text-gold transition-colors duration-400"
                    style={{ fontSize: '1.6rem', fontWeight: 400, letterSpacing: '-0.01em' }}>
                    {reason?.title}
                  </h3>
                </div>
                <p
                  className="text-white/38 leading-relaxed group-hover:text-white/65 transition-colors duration-400"
                  style={{ fontSize: '0.9375rem', fontWeight: 300, maxWidth: '58ch', lineHeight: 1.85 }}>
                  {reason?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}