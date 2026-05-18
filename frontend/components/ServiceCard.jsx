import Link from 'next/link';
import { Clock, IndianRupee, Star } from 'lucide-react';

const categoryColors = {
  Hair: 'bg-rose-pale text-rose-gold border-rose-light',
  Skin: 'bg-amber-50 text-amber-600 border-amber-200',
  Nails: 'bg-purple-50 text-purple-500 border-purple-200',
  Makeup: 'bg-pink-50 text-pink-500 border-pink-200',
  Spa: 'bg-teal-50 text-teal-600 border-teal-200',
  Bridal: 'bg-red-50 text-burgundy border-red-200',
};

export default function ServiceCard({ service }) {
  const { _id, name, category, description, price, duration, popular } = service;
  const colorClass = categoryColors[category] || 'bg-gray-50 text-gray-500 border-gray-200';

  return (
    <article className="group bg-white border border-cream-deep card-hover flex flex-col h-full">
      {/* Category bar */}
      <div className="h-1 bg-gradient-to-r from-rose-gold to-salon-gold opacity-80 group-hover:opacity-100 transition-opacity" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <span className={`inline-block text-[10px] font-sans font-medium uppercase tracking-widest px-2.5 py-1 border ${colorClass}`}>
            {category}
          </span>
          {popular && (
            <span className="flex items-center gap-1 text-[10px] font-sans uppercase tracking-widest text-salon-gold">
              <Star size={10} fill="currentColor" /> Popular
            </span>
          )}
        </div>

        <h3 className="font-display text-xl text-burgundy-deep mb-2 group-hover:text-rose-gold transition-colors leading-snug">
          {name}
        </h3>

        <p className="font-sans text-sm text-gray-500 leading-relaxed flex-1 mb-4">
          {description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-sm border-t border-cream-deep pt-4 mt-auto">
          <div className="flex items-center gap-1 font-sans text-gray-500">
            <Clock size={13} className="text-rose-gold" />
            <span>{duration} min</span>
          </div>
          <div className="flex items-center gap-0.5 font-display text-xl text-burgundy-deep font-semibold">
            <IndianRupee size={14} />
            {price.toLocaleString('en-IN')}
          </div>
        </div>

        {/* CTA */}
        <Link
          href={`/booking?service=${_id}&name=${encodeURIComponent(name)}`}
          className="mt-4 w-full text-center btn-outline text-sm py-2.5 justify-center"
        >
          Book This Service
        </Link>
      </div>
    </article>
  );
}
