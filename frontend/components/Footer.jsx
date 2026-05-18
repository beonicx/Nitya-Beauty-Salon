import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-burgundy-deep text-cream-warm">
      {/* Top bar */}
      <div className="border-b border-burgundy/60">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-2xl tracking-tight">Nitya Beauty Salon</p>
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-salon-gold-light">
            Where Beauty Meets Elegance
          </p>
          <Link href="/booking" className="btn-gold text-sm py-2.5">
            Book Appointment
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <h4 className="font-display text-lg text-rose-light mb-4">About Us</h4>
          <p className="font-sans text-sm text-cream-warm/70 leading-relaxed">
            Nitya Beauty Salon offers premium hair, skin, and wellness treatments crafted with care.
            Over 10 years of serving beautiful women of Prayagraj.
          </p>
          <div className="flex gap-3 mt-5">
            {[
              { icon: Instagram, href: '#', label: 'Instagram' },
              { icon: Facebook, href: '#', label: 'Facebook' },
              { icon: Youtube, href: '#', label: 'YouTube' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 border border-burgundy/60 flex items-center justify-center hover:bg-rose-gold hover:border-rose-gold transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-lg text-rose-light mb-4">Services</h4>
          <ul className="font-sans text-sm text-cream-warm/70 space-y-2">
            {['Hair Treatments', 'Skincare & Facials', 'Nail Art', 'Bridal Packages', 'Spa & Wellness', 'Makeup'].map((s) => (
              <li key={s}>
                <Link href="/services" className="hover:text-salon-gold-light transition-colors">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-lg text-rose-light mb-4">Quick Links</h4>
          <ul className="font-sans text-sm text-cream-warm/70 space-y-2">
            {[
              { label: 'Our Gallery', href: '/gallery' },
              { label: 'Book Appointment', href: '/booking' },
              { label: 'AI Beauty Advisor', href: '/ai-assistant' },
              { label: 'About Us', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-salon-gold-light transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display text-lg text-rose-light mb-4">Get In Touch</h4>
          <div className="font-sans text-sm text-cream-warm/70 space-y-3">
            <div className="flex gap-3">
              <MapPin size={15} className="text-rose-gold mt-0.5 shrink-0" />
              <span>12, Civil Lines, Near High Court, Prayagraj, UP 211001</span>
            </div>
            <div className="flex gap-3">
              <Phone size={15} className="text-rose-gold mt-0.5 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-salon-gold-light transition-colors">+91-9876543210</a>
            </div>
            <div className="flex gap-3">
              <Mail size={15} className="text-rose-gold mt-0.5 shrink-0" />
              <a href="mailto:hello@nityabeautysalon.com" className="hover:text-salon-gold-light transition-colors">hello@nityabeautysalon.com</a>
            </div>
            <div className="flex gap-3">
              <Clock size={15} className="text-rose-gold mt-0.5 shrink-0" />
              <span>Mon–Sun: 9:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-burgundy/40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-cream-warm/50">
            © {new Date().getFullYear()} Nitya Beauty Salon. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream-warm/50">
            Designed with ♥ | Powered by AI
          </p>
        </div>
      </div>
    </footer>
  );
}
