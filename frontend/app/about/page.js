import Link from 'next/link';
import { ArrowRight, Heart, Award, Users, Star } from 'lucide-react';

const TEAM = [
  { name: 'Priya Sharma', role: 'Master Hair Stylist', exp: '12 years', emoji: '✂️' },
  { name: 'Sunita Verma', role: 'Skin & Beauty Expert', exp: '9 years', emoji: '✨' },
  { name: 'Ritu Agarwal', role: 'Bridal Specialist', exp: '11 years', emoji: '👰' },
  { name: 'Meena Singh', role: 'Nail Art Artist', exp: '7 years', emoji: '💅' },
];

const VALUES = [
  { icon: Heart, title: 'Client First', desc: 'Every client is treated like family. Your comfort and satisfaction is our highest priority.' },
  { icon: Award, title: 'Expert Craft', desc: 'Our stylists are trained at premier institutes and stay updated with global beauty trends.' },
  { icon: Users, title: 'Inclusive Beauty', desc: 'We celebrate every skin tone, hair type, and beauty vision without exception.' },
  { icon: Star, title: 'Premium Quality', desc: 'We use only certified, skin-safe products from leading international beauty brands.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream pt-24">
      {/* Header */}
      <div className="bg-luxury-gradient py-20 px-6 text-center mb-16">
        <p className="section-subtitle text-salon-gold-light">Our Story</p>
        <h1 className="font-display text-5xl text-white mt-2">About Nitya Beauty Salon</h1>
        <div className="w-16 h-[2px] bg-salon-gold mx-auto mt-4" />
      </div>

      {/* Story */}
      <section className="max-w-4xl mx-auto px-6 pb-20 text-center">
        <p className="font-body text-2xl text-burgundy leading-relaxed mb-6">
          "We believe that beauty is not just about how you look — it's about how you feel."
        </p>
        <p className="font-sans text-gray-500 leading-relaxed mb-4">
          Founded in 2014 by beauty entrepreneur Nitya Sharma, our salon has grown from a small boutique space to Prayagraj's most trusted beauty destination. With over 10 years of experience, we have served more than 15,000 clients, creating unforgettable looks for brides, professionals, and everyday beauty lovers.
        </p>
        <p className="font-sans text-gray-500 leading-relaxed">
          Our team of certified stylists brings passion, precision, and creativity to every appointment. From international hair color techniques to traditional bridal beauty rituals, we blend the best of both worlds to deliver results that wow.
        </p>
      </section>

      {/* Values */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 border border-cream-deep bg-cream card-hover">
                <div className="w-12 h-12 bg-rose-pale border border-rose-light flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-rose-gold" />
                </div>
                <h3 className="font-display text-lg text-burgundy-deep mb-2">{title}</h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle">The Artists</p>
            <h2 className="section-title">Meet Our Team</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white border border-cream-deep p-6 text-center card-hover">
                <div className="w-20 h-20 bg-rose-pale border border-rose-light rounded-none flex items-center justify-center mx-auto mb-4 text-3xl">
                  {member.emoji}
                </div>
                <h3 className="font-display text-lg text-burgundy-deep">{member.name}</h3>
                <p className="font-sans text-sm text-rose-gold uppercase tracking-wider mt-1">{member.role}</p>
                <p className="font-sans text-xs text-gray-400 mt-1">{member.exp} experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-luxury-gradient text-center px-6">
        <h2 className="font-display text-4xl text-white mb-4">Ready to Experience Nitya?</h2>
        <p className="font-body text-lg text-cream-warm/70 mb-8 max-w-md mx-auto">
          Book your first appointment and let us show you why we're Prayagraj's favourite salon.
        </p>
        <Link href="/booking" className="btn-gold">
          Book Your Appointment <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
