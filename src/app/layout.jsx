import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileStickyBar from '@/components/MobileStickyBar';
import CookieConsent from '@/components/CookieConsent';
import { COMPANY } from '@/data/siteData';

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://cotswoldthermal-demo.co.uk'
  ),
  title: {
    default: 'Cotswold & Severn Thermal [DEMO] | Heat Pumps & Solar PV England',
    template: '%s | Cotswold & Severn Thermal [DEMO]',
  },
  description:
    'England renewable heating and air source heat pump demo covering Gloucestershire, Oxfordshire, Warwickshire, Worcestershire, and Wiltshire. £7,500 BUS grant, 0% VAT, MCS heat loss surveys, and 24/7 breakdown cover [DEMO].',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: COMPANY.name,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1E293B',
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  name: COMPANY.name,
  url: 'https://cotswoldthermal-demo.co.uk',
  telephone: '+44 1242 555 014',
  email: COMPANY.emailGeneral,
  areaServed: [
    'Gloucestershire',
    'Oxfordshire',
    'Warwickshire',
    'Worcestershire',
    'Wiltshire',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 9, Staverton Technology Park',
    addressLocality: 'Cheltenham',
    addressRegion: 'Gloucestershire',
    postalCode: 'GL51 6XX',
    addressCountry: 'GB',
  },
  // No self-serving AggregateRating schema (Google Self-Serving-Review Policy compliance).
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />

        <Header />

        <main id="main-content" className="min-h-[70vh]">
          {children}
        </main>

        <Footer />
        <MobileStickyBar />
        <CookieConsent />
      </body>
    </html>
  );
}
