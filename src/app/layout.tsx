import type { Metadata } from 'next';
import { Poppins, DM_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MyNursePal | Care Coordination Platform for Nurses & Care Organizations',
  description:
    'MyNursePal is a comprehensive care coordination platform connecting nurses, care teams, and care organizations. Streamline workflows, improve patient outcomes, and scale your care operations.',
  keywords: [
    'nurse app',
    'care coordination',
    'healthcare platform',
    'nursing software',
    'home care',
    'long-term care',
    'care management',
    'MyNursePal',
  ],
  authors: [{ name: 'MyNursePal' }],
  openGraph: {
    title: 'MyNursePal | Care Coordination Platform',
    description:
      'Comprehensive care coordination platform for nurses, care teams, and care organizations.',
    url: 'https://mynursepal.com',
    siteName: 'MyNursePal',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyNursePal | Care Coordination Platform',
    description:
      'Comprehensive care coordination platform for nurses, care teams, and care organizations.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        {/* Subtle grain overlay for texture */}
        <div className="grain" aria-hidden="true" />
        
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
