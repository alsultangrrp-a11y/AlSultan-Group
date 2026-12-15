import React from 'react';
import AppImage from '@/components/ui/AppImage';

const extended = [
{
  title: 'Sanitary Ware',
  subtitle: 'The Art of the Private Ritual.',
  description:
  'Bathroom sets, mixers, sinks, and accessories curated from leading manufacturers. Each piece is selected for its design coherence, material quality, and enduring finish — elevating the most intimate spaces in your home.',
  features: ['Bathroom Sets', 'Mixers & Faucets', 'Sinks & Basins', 'Accessories'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19f4772cc-1772206894195.png",
  alt: 'Ultra-modern luxury bathroom with freestanding oval bathtub, floor-to-ceiling marble walls, gold fixtures, and soft ambient lighting',
  wide: true
},
{
  title: 'Countertops',
  subtitle: 'Where Function Meets Artistry.',
  description:
  'Kitchen and vanity countertops in marble, engineered stone, and premium porcelain. Durable enough to endure daily life. Beautiful enough to define it.',
  features: ['Kitchen Countertops', 'Vanity Surfaces', 'Marble Slabs', 'Engineered Stone'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_10833f942-1772221390144.png",
  alt: 'Luxury kitchen island with thick Calacatta marble waterfall countertop, warm pendant lighting, and sleek cabinetry in a high-end villa',
  wide: false
},
{
  title: 'Marble',
  subtitle: 'Staircases. Entrances. Legacy.',
  description:
  'Natural marble for staircases, entrance halls, and feature walls. Each slab is unique — a geological work of art, hand-selected for dramatic veining and flawless surface quality.',
  features: ['Grand Staircases', 'Entrance Halls', 'Feature Walls', 'Custom Slabs'],
  image: "https://images.unsplash.com/photo-1716745101629-79116b810566",
  alt: 'Grand sweeping marble staircase in a palatial luxury villa entrance hall with dramatic natural light, ornate gold railings, and architectural grandeur',
  wide: false
}];


export default function ExtendedProducts() {
  return (
    <section className="py-24 lg:py-32 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20 animate-on-scroll">
          <div className="flex items-center gap-4 mb-4">
            <div className="gold-rule-solid w-8" />
            <span
              className="text-xs uppercase text-muted-foreground tracking-luxury font-medium"
              style={{ letterSpacing: '0.22em' }}>

              Beyond Porcelain
            </span>
          </div>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              lineHeight: 1.05,
              fontWeight: 300
            }}>

            Complete Your Space.
            <br />
            <span className="italic text-gold">Every Surface. Every Detail.</span>
          </h2>
        </div>

        {/* Full-width Sanitary Ware */}
        <div className="mb-16 animate-on-scroll">
          <div className="grid lg:grid-cols-2 gap-0 overflow-hidden">
            <div className="relative overflow-hidden group">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[400px] overflow-hidden">
                <AppImage
                  src={extended?.[0]?.image}
                  alt={extended?.[0]?.alt}
                  fill={false}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

              </div>
            </div>
            <div className="bg-luxury-black p-12 lg:p-16 flex flex-col justify-center">
              <div className="gold-rule-solid w-8 mb-6" />
              <span
                className="text-gold/60 text-xs uppercase tracking-luxury block mb-3"
                style={{ letterSpacing: '0.2em' }}>

                {extended?.[0]?.subtitle}
              </span>
              <h3
                className="font-serif text-white mb-6"
                style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 300 }}>

                {extended?.[0]?.title}
              </h3>
              <p
                className="text-white/50 leading-relaxed mb-8"
                style={{ fontSize: '0.9375rem', fontWeight: 300, maxWidth: '44ch' }}>

                {extended?.[0]?.description}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {extended?.[0]?.features?.map((f) =>
                <div key={f} className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-gold rounded-full" />
                    <span className="text-white/40 text-xs uppercase tracking-wide" style={{ letterSpacing: '0.1em' }}>{f}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Two-column: Countertops + Marble */}
        <div className="grid md:grid-cols-2 gap-6">
          {extended?.slice(1)?.map((item, i) =>
          <div key={item?.title} className={`animate-on-scroll ${i === 0 ? 'delay-100' : 'delay-200'}`}>
              <div className="group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <AppImage
                  src={item?.image}
                  alt={item?.alt}
                  fill={false}
                  width={900}
                  height={675}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                </div>
                <div className="bg-white p-8 border border-border">
                  <div className="gold-rule-solid w-6 mb-4" />
                  <span
                  className="text-gold/60 text-xs uppercase tracking-luxury block mb-2"
                  style={{ letterSpacing: '0.18em' }}>

                    {item?.subtitle}
                  </span>
                  <h3
                  className="font-serif mb-4"
                  style={{ fontSize: '1.8rem', fontWeight: 300 }}>

                    {item?.title}
                  </h3>
                  <p
                  className="text-muted-foreground leading-relaxed mb-6"
                  style={{ fontSize: '0.875rem', fontWeight: 300 }}>

                    {item?.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item?.features?.map((f) =>
                  <span
                    key={f}
                    className="border border-gold/20 text-gold/60 text-xs px-3 py-1 uppercase"
                    style={{ letterSpacing: '0.08em' }}>

                        {f}
                      </span>
                  )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}