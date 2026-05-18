'use client';
import { useState } from 'react';
import Pagination from '../../components/Pagination';

const CATEGORIES = ['All', 'Hair', 'Skin', 'Nails', 'Makeup', 'Bridal', 'Spa'];

// Mock gallery data (replace with API call)
const GALLERY_ITEMS = Array.from({ length: 36 }, (_, i) => ({
  id: i + 1,
  title: ['Balayage Transformation', 'Bridal Glow', 'Nail Art Design', 'Party Makeup', 'Hair Spa', 'Facial Glow'][i % 6],
  category: ['Hair', 'Bridal', 'Nails', 'Makeup', 'Hair', 'Skin'][i % 6],
  emoji: ['✂️', '👰', '💅', '💄', '🧖‍♀️', '✨'][i % 6],
  color: ['#FAF0F0', '#FFF5E1', '#F3F0FF', '#FFF0F5', '#F0FFF4', '#FFFBF0'][i % 6],
}));

const LIMIT = 12;

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = GALLERY_ITEMS.filter((g) => category === 'All' || g.category === category);
  const paginated = filtered.slice((page - 1) * LIMIT, page * LIMIT);
  const totalPages = Math.ceil(filtered.length / LIMIT);

  const handleCategory = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-cream pt-24 pb-20">
      {/* Header */}
      <div className="bg-luxury-gradient py-20 px-6 text-center mb-12">
        <p className="section-subtitle text-salon-gold-light">Our Work</p>
        <h1 className="font-display text-5xl md:text-6xl text-white mt-2">Beauty Gallery</h1>
        <div className="w-16 h-[2px] bg-salon-gold mx-auto mt-4" />
        <p className="font-body text-lg text-cream-warm/70 mt-4 max-w-xl mx-auto">
          A glimpse into the transformations we create every day.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`font-sans text-sm px-5 py-2 border transition-all duration-200 ${
                category === cat
                  ? 'bg-burgundy text-white border-burgundy'
                  : 'bg-white border-cream-deep text-salon-charcoal hover:border-burgundy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {paginated.map((item) => (
            <div
              key={item.id}
              className="group aspect-square border border-cream-deep overflow-hidden card-hover cursor-pointer relative"
              style={{ backgroundColor: item.color }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </span>
                <span className="font-display text-sm text-burgundy-deep text-center px-4">{item.title}</span>
                <span className="font-sans text-[10px] uppercase tracking-widest text-rose-gold mt-1">{item.category}</span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-burgundy/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-display text-lg text-white text-center px-4">{item.title}</span>
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => { setPage(p); window.scrollTo({ top: 300, behavior: 'smooth' }); }}
        />

        <p className="text-center font-sans text-xs text-gray-400 mt-6">
          Showing {paginated.length} of {filtered.length} items
          {totalPages > 1 && ` · Page ${page} of ${totalPages}`}
        </p>
      </div>
    </div>
  );
}
