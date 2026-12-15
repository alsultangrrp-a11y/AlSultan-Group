'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const contactDetails = [
  {
    icon: 'MapPinIcon',
    label: 'Showroom',
    value: 'Al Ain – Industrial Area\nUnited Arab Emirates',
  },
  {
    icon: 'PhoneIcon',
    label: 'Phone',
    value: '+971 50 4488426',
  },
  {
    icon: 'EnvelopeIcon',
    label: 'Email',
    value: 'alsultan_grp@yahoo.com',
  },
  {
    icon: 'ClockIcon',
    label: 'Showroom Hours',
    value: 'Sat – Thu: 8:00 AM – 9:00 PM\nFriday: Closed',
  },
];

export default function ContactContent() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit — backend connection point
    setSubmitted(true);
  };

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left: Contact Details */}
          <div className="lg:col-span-4 animate-on-scroll">
            <div className="flex items-center gap-4 mb-8">
              <div className="gold-rule-solid w-8" />
              <span
                className="text-xs uppercase text-muted-foreground tracking-luxury font-medium"
                style={{ letterSpacing: '0.22em' }}
              >
                Find Us
              </span>
            </div>
            <h2
              className="font-serif mb-10"
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                fontWeight: 300,
                lineHeight: 1.1,
              }}
            >
              Visit Our
              <br />
              <span className="italic text-gold">Showroom.</span>
            </h2>

            <div className="space-y-8">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="flex gap-4">
                  <div className="mt-0.5 shrink-0">
                    <Icon
                      name={detail.icon as Parameters<typeof Icon>[0]['name']}
                      size={18}
                      className="text-gold"
                      variant="outline"
                    />
                  </div>
                  <div>
                    <p
                      className="text-xs uppercase text-muted-foreground tracking-wide mb-1"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      {detail.label}
                    </p>
                    <p
                      className="text-foreground leading-relaxed whitespace-pre-line"
                      style={{ fontSize: '0.9375rem', fontWeight: 300 }}
                    >
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Gold rule */}
            <div className="gold-rule my-10" />

            <p
              className="text-muted-foreground leading-relaxed"
              style={{ fontSize: '0.875rem', fontWeight: 300 }}
            >
              Our specialists are available to assist with product selection,
              project quantities, and custom orders. We welcome visits by appointment.
            </p>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-8 animate-on-scroll delay-200">
            <div className="flex items-center gap-4 mb-8">
              <div className="gold-rule-solid w-8" />
              <span
                className="text-xs uppercase text-muted-foreground tracking-luxury font-medium"
                style={{ letterSpacing: '0.22em' }}
              >
                Send an Enquiry
              </span>
            </div>

            {submitted ? (
              <div className="py-20 text-center">
                <div className="gold-rule w-16 mx-auto mb-8" />
                <h3
                  className="font-serif mb-4"
                  style={{ fontSize: '2rem', fontWeight: 300 }}
                >
                  Thank You.
                </h3>
                <p className="text-muted-foreground" style={{ fontWeight: 300 }}>
                  Your enquiry has been received. We will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="name"
                      className="text-xs uppercase text-muted-foreground tracking-wide"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="border-b border-border bg-transparent text-foreground text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted-foreground/40"
                      style={{ fontWeight: 300 }}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-xs uppercase text-muted-foreground tracking-wide"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="border-b border-border bg-transparent text-foreground text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted-foreground/40"
                      style={{ fontWeight: 300 }}
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="text-xs uppercase text-muted-foreground tracking-wide"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+971 XX XXX XXXX"
                      className="border-b border-border bg-transparent text-foreground text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted-foreground/40"
                      style={{ fontWeight: 300 }}
                    />
                  </div>

                  {/* Project Type */}
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="projectType"
                      className="text-xs uppercase text-muted-foreground tracking-wide"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className="border-b border-border bg-transparent text-foreground text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 appearance-none cursor-pointer"
                      style={{ fontWeight: 300 }}
                    >
                      <option value="" className="bg-white">Select project type</option>
                      <option value="residential" className="bg-white">Residential Villa</option>
                      <option value="commercial" className="bg-white">Commercial Development</option>
                      <option value="hospitality" className="bg-white">Hospitality</option>
                      <option value="contractor" className="bg-white">Contractor</option>
                      <option value="other" className="bg-white">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-xs uppercase text-muted-foreground tracking-wide"
                    style={{ letterSpacing: '0.15em' }}
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, requirements, or any questions you have..."
                    className="border-b border-border bg-transparent text-foreground text-sm py-3 px-0 focus:outline-none focus:border-gold transition-colors duration-300 placeholder:text-muted-foreground/40 resize-none"
                    style={{ fontWeight: 300 }}
                  />
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between pt-4">
                  <p
                    className="text-muted-foreground/60 text-xs"
                    style={{ fontWeight: 300 }}
                  >
                    * Required fields
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 bg-gold text-luxury-black text-xs uppercase tracking-luxury font-semibold px-10 py-4 hover:bg-gold-light transition-all duration-300"
                    style={{ letterSpacing: '0.18em' }}
                  >
                    Send Enquiry
                    <span className="text-base">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}