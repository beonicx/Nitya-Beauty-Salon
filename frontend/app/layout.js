import './globals.css';
import { Playfair_Display, Cormorant_Garamond, DM_Sans } from 'next/font/google';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Nitya Beauty Salon — Hair & Beauty Parlour',
  description: 'Experience luxury hair, skin, nail, bridal, and spa treatments at Nitya Beauty Salon, Prayagraj. Book your appointment today.',
  keywords: 'beauty salon, hair salon, bridal makeup, skincare, nail art, spa, Prayagraj',
  openGraph: {
    title: 'Nitya Beauty Salon',
    description: 'Luxury beauty treatments in Prayagraj',
    url: 'https://nityabeautysalon.com',
    siteName: 'Nitya Beauty Salon',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-cream font-body text-salon-charcoal antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
