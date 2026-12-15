import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Al Sultan Group | 20 Years of Luxury Materials Excellence',
  description: "Discover Al Sultan Group's journey from Al Ain to becoming the UAE's trusted premium porcelain, marble & sanitary ware supplier to 500+ landmark projects.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/about`,
  },
  openGraph: {
    title: 'About Al Sultan Group - Premium Materials Supplier',
    description: '20 years of excellence supplying luxury surfaces to UAE villas, hotels & developments.',
    images: [{
      url: '/assets/images/app_logo.png',
      width: 1200,
      height: 630,
      alt: 'Al Sultan Group luxury materials showroom',
    }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
