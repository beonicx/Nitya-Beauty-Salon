'use client';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } catch {}
    setTimeout(() => { setSubmitted(true); setLoading(false); }, 800);
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-20">
      <div className="bg-luxury-gradient py-20 px-6 text-center mb-12">
        <p className="section-subtitle text-salon-gold-light">Get in Touch</p>
        <h1 className="font-display text-5xl text-white mt-2">Contact Us</h1>
        <div className="w-16 h-[2px] bg-salon-gold mx-auto mt-4" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <h2 className="font-display text-3xl text-burgundy-deep mb-6">Visit Us</h2>
          <div className="space-y-6">
            {[
              { icon: MapPin, label: 'Address', value: '12, Civil Lines, Near High Court, Prayagraj, UP 211001' },
              { icon: Phone, label: 'Phone', value: '+91-9876543210', href: 'tel:+919876543210' },
              { icon: Mail, label: 'Email', value: 'hello@nityabeautysalon.com', href: 'mailto:hello@nityabeautysalon.com' },
              { icon: Clock, label: 'Hours', value: 'Monday – Sunday: 9:00 AM – 7:00 PM' },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-4">
                <div className="w-10 h-10 bg-rose-pale border border-rose-light flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-rose-gold" />
                </div>
                <div>
                  <div className="font-sans text-xs uppercase tracking-widest text-gray-400 mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="font-sans text-sm text-salon-charcoal hover:text-burgundy transition-colors">{value}</a>
                  ) : (
                    <div className="font-sans text-sm text-salon-charcoal">{value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-8 h-48 bg-cream-warm border border-cream-deep flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-rose-gold mx-auto mb-2" />
              <p className="font-sans text-sm text-gray-400">Google Maps Integration</p>
              <a
                href="https://maps.google.com/?q=Civil+Lines+Prayagraj"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-xs text-burgundy hover:underline mt-1 inline-block"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white border border-cream-deep p-8 shadow-soft">
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
              <h3 className="font-display text-2xl text-burgundy-deep mb-2">Message Sent!</h3>
              <p className="font-sans text-gray-500">Thank you for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl text-burgundy-deep mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-1.5 block">Name *</label>
                    <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} required className="input-field" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-1.5 block">Phone</label>
                    <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className="input-field" placeholder="Mobile number" />
                  </div>
                </div>
                <div>
                  <label className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-1.5 block">Email *</label>
                  <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required className="input-field" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-1.5 block">Subject</label>
                  <input type="text" value={form.subject} onChange={(e) => update('subject', e.target.value)} className="input-field" placeholder="What's this about?" />
                </div>
                <div>
                  <label className="font-sans text-xs uppercase tracking-widest text-gray-500 mb-1.5 block">Message *</label>
                  <textarea value={form.message} onChange={(e) => update('message', e.target.value)} required rows={5} className="input-field resize-none" placeholder="Write your message here..." />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
                  {loading ? 'Sending...' : <><Send size={15} /> Send Message</>}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
