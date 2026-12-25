import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { OSProvider } from '@/context/OSContext';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import '@/styles/tokens.css';
import '@/styles/liquid-glass.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.identity.fullName} — macOS Liquid Glass Portfolio`,
  description: `${PORTFOLIO_DATA.identity.role}. ${PORTFOLIO_DATA.identity.tagline}`,
  icons: {
    icon: '/images/logo.jpg',
    apple: '/images/logo.jpg',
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
