import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { OSProvider } from '@/context/OSContext';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSeoKeywords, getSiteDescription, getSiteTitle, getSiteUrl } from '@/lib/seo';
import '@/styles/tokens.css';
import '@/styles/liquid-glass.css';
import '@/styles/globals.css';

const siteUrl = getSiteUrl();
const siteTitle = getSiteTitle();
const siteDescription = getSiteDescription();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090d' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${PORTFOLIO_DATA.identity.fullName} (VivekaJee)`,
  },
  description: siteDescription,
  applicationName: `${PORTFOLIO_DATA.identity.fullName} (VivekaJee)`,
  authors: [
    {
      name: `${PORTFOLIO_DATA.identity.fullName} (VivekaJee / Vnjvibhash)`,
      url: siteUrl,
    },
  ],
  creator: PORTFOLIO_DATA.identity.fullName,
  publisher: PORTFOLIO_DATA.identity.fullName,
  keywords: getSeoKeywords(),
  category: 'technology',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: `${PORTFOLIO_DATA.identity.fullName} (VivekaJee)`,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    creator: PORTFOLIO_DATA.identity.handle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/images/logo.jpg', type: 'image/jpeg' }],
    shortcut: ['/images/logo.jpg'],
    apple: [{ url: '/images/logo.jpg' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-glass="clear"
      data-accent="crimson"
      data-transparency="on"
    >
      <body>
        <OSProvider>{children}</OSProvider>
        <Analytics />
      </body>
    </html>
  );
}
