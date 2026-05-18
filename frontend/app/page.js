import Link from 'next/link';
import { Sparkles, Star, ArrowRight, ChevronRight } from 'lucide-react';

const FEATURED_SERVICES = [
  { icon: '✂️', name: 'Hair Styling & Color', desc: 'Cuts, balayage, keratin treatments, and hair spa for every hair type.', price: '₹799 onwards' },
  { icon: '✨', name: 'Luxury Facials', desc: 'Deep cleansing, anti-aging, and brightening facials for radiant skin.', price: '₹999 onwards' },
  { icon: '💅', name: 'Nail Art & Extensions', desc: 'Gel, acrylic, and intricate hand-crafted nail art by specialists.', price: '₹499 onwards' },
  { icon: '👰', name: 'Bridal Packages', desc: 'Complete bridal grooming — from mehendi to the final look.', price: '₹15,000 onwards' },
  { icon: '🧖', name: 'Spa & Body Treatments', desc: 'Relaxing massages, body wraps, and detox therapies.', price: '₹1,299 onwards' },
  { icon: '💄', name: 'Makeup & Styling', desc: 'Party, editorial, and airbrush makeup for every occasion.', price: '₹1,499 onwards' },
];

const STATS = [
  { value: '10+', label: 'Years of Excellence' },
  { value: '15,000+', label: 'Happy Clients' },
  { value: '6', label: 'Service Categories' },
  { value: '4.9★', label: 'Average Rating' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', service: 'Bridal Package', review: 'The bridal team made my wedding day absolutely magical. I felt like a queen!' },
  { name: 'Sunita Verma', service: 'Hair Coloring', review: 'Best balayage in Prayagraj! Ritu understood exactly what I wanted.' },
  { name: 'Meera Gupta', service: 'Keratin Treatment', review: 'My frizzy hair is now silky smooth. The transformation was unbelievable.' },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-luxury-gradient">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-rose-gold blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-salon-gold blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="animate-fade-up">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-[1px] bg-salon-gold" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-salon-gold-light">
                Est. 2014 · Prayagraj
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
              Your Beauty,{' '}
              <span className="text-shimmer">Our Art</span>
            </h1>
            <p className="font-body text-xl text-cream-warm/80 leading-relaxed mb-10 max-w-lg">
              Experience the finest hair, skin, nail, and bridal treatments by Prayagraj's most trusted beauty experts.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/booking" className="btn-gold">
                Book Appointment <ArrowRight size={16} />
              </Link>
              <Link href="/services" className="btn-outline border-cream-warm/40 text-cream-warm hover:bg-white/10 hover:border-white">
                Explore Services
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/20">
              {STATS.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl text-salon-gold-light">{stat.value}</div>
                  <div className="font-sans text-xs text-cream-warm/60 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — decorative card */}
          <div className="hidden lg:block animate-fade-in">
            <div className="relative">
              <div className="w-full aspect-[4/5] bg-gradient-to-br from-rose-gold/30 to-burgundy/50 border border-white/20 backdrop-blur-sm flex flex-col items-center justify-center p-8">
                <div className="text-7xl mb-4 animate-float">💆‍♀️</div>
                <div className="font-display text-2xl text-white mb-2">Book Your Glow</div>
                <div className="font-sans text-sm text-cream-warm/70 text-center mb-6">
                  Walk in as you are, walk out as you've always wanted to be.
                </div>
                <Link href="/ai-assistant" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 px-5 py-2.5 font-sans text-sm text-white transition-all duration-200">
                  <Sparkles size={14} className="text-salon-gold-light" />
                  Chat with AI Advisor
                </Link>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-salon-gold text-white px-4 py-2 font-sans text-xs uppercase tracking-widest shadow-gold">
                ★ 4.9 Rated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-cream-warm border-y border-cream-deep">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl text-burgundy">{stat.value}</div>
              <div className="font-sans text-xs uppercase tracking-widest text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-subtitle">What We Offer</p>
            <h2 className="section-title">Our Signature Services</h2>
            <div className="gold-divider" />
            <p className="font-body text-lg text-gray-500 mt-4 max-w-xl mx-auto">
              From everyday grooming to grand occasions, we deliver exceptional results every single time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((svc) => (
              <div key={svc.name} className="group bg-white border border-cream-deep p-7 card-hover">
                <div className="text-3xl mb-4">{svc.icon}</div>
                <h3 className="font-display text-xl text-burgundy-deep mb-2 group-hover:text-rose-gold transition-colors">
                  {svc.name}
                </h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed mb-4">{svc.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-base text-salon-gold">{svc.price}</span>
                  <Link href="/services" className="text-burgundy hover:text-rose-gold font-sans text-xs uppercase tracking-wider flex items-center gap-1 transition-colors">
                    Details <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* AI ADVISOR BANNER */}
      <section className="py-20 bg-rose-pale border-y border-rose-light">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/80 border border-rose-light px-4 py-1.5 mb-6 font-sans text-xs uppercase tracking-widest text-rose-gold">
            <Sparkles size={12} /> Powered by Claude AI
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-burgundy-deep mb-4">
            Meet Nitya — Your AI Beauty Advisor
          </h2>
          <p className="font-body text-xl text-gray-500 mb-8 max-w-lg mx-auto">
            Not sure what treatment is right for you? Chat with our AI advisor for personalized recommendations based on your hair type, skin concerns, and budget.
          </p>
          <Link href="/ai-assistant" className="btn-primary">
            <Sparkles size={16} /> Start AI Consultation
          </Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-subtitle">Client Love</p>
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-cream p-7 border border-cream-deep card-hover">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-salon-gold fill-current" />
                  ))}
                </div>
                <p className="font-body text-lg text-gray-600 leading-relaxed mb-5 italic">
                  "{t.review}"
                </p>
                <div>
                  <div className="font-display text-base text-burgundy-deep">{t.name}</div>
                  <div className="font-sans text-xs text-rose-gold uppercase tracking-wider mt-0.5">{t.service}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-gradient text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="section-subtitle text-salon-gold-light">Ready for Your Transformation?</p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            Book Your Appointment Today
          </h2>
          <p className="font-body text-lg text-cream-warm/80 mb-8">
            Join thousands of satisfied clients who trust Nitya Beauty Salon for their beauty needs.
          </p>
          <Link href="/booking" className="btn-gold">
            Reserve Your Slot <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
