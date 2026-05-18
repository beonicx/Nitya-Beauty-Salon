'use client';
import { useState, useEffect, useCallback } from 'react';
import ServiceCard from '../../components/ServiceCard';
import Pagination from '../../components/Pagination';
import { Search, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = ['All', 'Hair', 'Skin', 'Nails', 'Makeup', 'Spa', 'Bridal'];

// Mock data for when API isn't available
const MOCK_SERVICES = Array.from({ length: 18 }, (_, i) => {
  const cats = ['Hair', 'Skin', 'Nails', 'Makeup', 'Spa', 'Bridal'];
  const names = [
    ['Hair Cut & Style', 'Hair Coloring', 'Keratin Treatment', 'Balayage', 'Hair Spa', 'Smoothening'],
    ['Deep Cleansing Facial', 'Anti-Aging Facial', 'Bridal Glow Facial', 'Hydra Facial', 'D-Tan', 'Bleach'],
    ['Gel Manicure', 'Nail Art', 'Acrylic Extension', 'Gel Pedicure', 'French Tips', 'Chrome Nails'],
    ['Party Makeup', 'Airbrush Makeup', 'Engagement Look', 'Natural Makeup', 'HD Makeup', 'Eye Makeup'],
    ['Swedish Massage', 'Head Massage', 'Body Wrap', 'Foot Spa', 'Aromatherapy', 'Stone Therapy'],
    ['Full Bridal', 'Pre-Bridal Package', 'Engagement Package', 'Mehendi', 'Bridal Makeup', 'Dulhan Package'],
  ];
  const catIndex = i % 6;
  const nameIndex = Math.floor(i / 6) % 6;
  return {
    _id: String(i + 1),
    name: names[catIndex][nameIndex],
    category: cats[catIndex],
    description: 'A premium treatment designed to enhance your natural beauty with expert care and quality products.',
    price: [799, 999, 1499, 1299, 1999, 15000][catIndex] + (nameIndex * 200),
    duration: [60, 75, 90, 45, 120, 180][catIndex],
    popular: i < 3,
  };
});

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const LIMIT = 9;

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: LIMIT, category, ...(search && { search }) });
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/services?${params}`);
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setServices(data.data);
      setTotalPages(data.pagination.totalPages);
    } catch {
      // Fallback to mock data
      const filtered = MOCK_SERVICES.filter((s) =>
        (category === 'All' || s.category === category) &&
        (!search || s.name.toLowerCase().includes(search.toLowerCase()))
      );
      const start = (page - 1) * LIMIT;
      setServices(filtered.slice(start, start + LIMIT));
      setTotalPages(Math.ceil(filtered.length / LIMIT));
    } finally {
      setLoading(false);
    }
  }, [page, category, search]);

  useEffect(() => { fetchServices(); }, [fetchServices]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-luxury-gradient py-20 px-6 text-center mb-12">
        <p className="section-subtitle text-salon-gold-light">What We Offer</p>
        <h1 className="font-display text-5xl md:text-6xl text-white mt-2">Our Services</h1>
        <div className="w-16 h-[2px] bg-salon-gold mx-auto mt-4" />
        <p className="font-body text-lg text-cream-warm/70 mt-4 max-w-xl mx-auto">
          From everyday beauty to grand occasions — explore our complete menu of premium treatments.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-start md:items-center justify-between">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`font-sans text-sm px-4 py-2 border transition-all duration-200 ${
                  category === cat
                    ? 'bg-burgundy text-white border-burgundy'
                    : 'bg-white border-cream-deep text-salon-charcoal hover:border-burgundy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search services..."
                className="input-field pl-9 py-2.5 w-64 text-sm"
              />
            </div>
            <button type="submit" className="btn-primary py-2.5 text-sm">
              <SlidersHorizontal size={14} />
            </button>
          </form>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="font-sans text-sm text-gray-400 mb-6">
            Showing {services.length} services
            {category !== 'All' && ` in ${category}`}
            {search && ` matching "${search}"`}
            {totalPages > 1 && ` · Page ${page} of ${totalPages}`}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(LIMIT)].map((_, i) => (
              <div key={i} className="bg-white border border-cream-deep h-64 animate-pulse">
                <div className="h-1 bg-cream-deep" />
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-cream-deep rounded w-20" />
                  <div className="h-6 bg-cream-deep rounded w-3/4" />
                  <div className="h-3 bg-cream-deep rounded w-full" />
                  <div className="h-3 bg-cream-deep rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">💆‍♀️</div>
            <p className="font-display text-2xl text-burgundy-deep mb-2">No services found</p>
            <p className="font-sans text-gray-400">Try a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => { setPage(p); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
        />
      </div>
    </div>
  );
}
