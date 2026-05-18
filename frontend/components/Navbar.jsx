'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sparkles, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/95 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-xl md:text-2xl text-burgundy-deep tracking-tight group-hover:text-rose-gold transition-colors">
              Nitya
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.35em] text-salon-gold mt-0.5">
              Beauty Salon
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-sm tracking-wide transition-colors duration-200 relative group ${
                  pathname === link.href
                    ? 'text-burgundy'
                    : 'text-salon-charcoal hover:text-burgundy'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[1px] bg-salon-gold transition-all duration-300 ${
                    pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/ai-assistant"
              className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest text-rose-gold hover:text-burgundy transition-colors px-3 py-2 border border-rose-light hover:border-burgundy"
            >
              <Sparkles size={12} />
              AI Advisor
            </Link>
            <Link href="/booking" className="btn-primary text-sm py-2.5">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-burgundy"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-cream border-t border-cream-deep px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`font-sans text-sm tracking-wide py-1 ${
                pathname === link.href ? 'text-burgundy' : 'text-salon-charcoal'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 mt-2 pt-4 border-t border-cream-deep">
            <Link href="/ai-assistant" onClick={() => setIsOpen(false)} className="btn-outline text-center justify-center text-sm py-2.5">
              <Sparkles size={14} /> AI Beauty Advisor
            </Link>
            <Link href="/booking" onClick={() => setIsOpen(false)} className="btn-primary text-center justify-center">
              Book Appointment
            </Link>
          </div>
          <a href="tel:+919876543210" className="flex items-center gap-2 font-sans text-sm text-rose-gold mt-1">
            <Phone size={14} /> +91-9876543210
          </a>
        </div>
      </div>
    </header>
  );
}
