import React, { useState } from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance, PageView } from '../types';
import { ProductCard } from '../components/ProductCard';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface ShopPageProps {
  setActivePage: (page: PageView) => void;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickView: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  wishlistIds: string[];
}

export const ShopPage: React.FC<ShopPageProps> = ({
  setActivePage,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'price-low' | 'price-high'>('featured');

  // Filter products
  const filtered = FRAGRANCES.filter((f) => {
    if (selectedFamily !== 'all' && f.family !== selectedFamily) return false;
    return true;
  });

  // Sort products
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-low') return a.priceFullSize - b.priceFullSize;
    if (sortBy === 'price-high') return b.priceFullSize - a.priceFullSize;
    return 0; // featured
  });

  const families = [
    { label: 'All Families', value: 'all' },
    { label: 'Woody Amber', value: 'Woody Amber' },
    { label: 'Woody Fresh', value: 'Woody Fresh' },
    { label: 'Warm & Spicy', value: 'Warm & Spicy' },
    { label: 'Floral Woody', value: 'Floral Woody' },
    { label: 'Fresh / Aquatic', value: 'Fresh / Aquatic' },
    { label: 'Amber Spicy', value: 'Amber Spicy' },
    { label: 'Green / Woody', value: 'Green / Woody' },
    { label: 'Citrus Aromatic', value: 'Citrus Aromatic' },
    { label: 'Woody Oriental', value: 'Woody Oriental' },
    { label: 'Musk / Amber', value: 'Musk / Amber' }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#A1A1AA] block font-semibold">
            Full Collection Catalog
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2ED] tracking-tight">
            CURATED FRAGRANCES
          </h1>
          <p className="font-sans text-sm text-[#A1A1AA] leading-relaxed">
            All 10 Signature One fragrances are available for monthly 8 mL subscription queue selection ($19/mo) or full-size 50 mL bottle purchase.
          </p>
        </div>

        {/* Filters & Sorting Bar */}
        <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-4 rounded-xs mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Family Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <SlidersHorizontal className="w-4 h-4 text-[#A1A1AA] flex-shrink-0 mr-1" />
            <div className="flex items-center gap-1.5">
              {families.map((fam) => (
                <button
                  key={fam.value}
                  onClick={() => setSelectedFamily(fam.value)}
                  className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer rounded-xs ${
                    selectedFamily === fam.value
                      ? 'bg-[#F27D26] text-black font-semibold'
                      : 'bg-[#050505] text-[#A1A1AA] hover:text-[#F5F2ED] border border-[#2A2A2A]'
                  }`}
                >
                  {fam.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 border-[#2A2A2A] pt-3 md:pt-0">
            <ArrowUpDown className="w-4 h-4 text-[#A1A1AA]" />
            <span className="text-xs text-[#A1A1AA] uppercase tracking-widest font-sans">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] text-xs px-3 py-1.5 focus:outline-none focus:border-[#F27D26] uppercase font-sans cursor-pointer"
            >
              <option value="featured">Featured Catalog</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sorted.map((fragrance) => (
            <ProductCard
              key={fragrance.id}
              fragrance={fragrance}
              onSelectProduct={onSelectProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(fragrance.id)}
              setActivePage={setActivePage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
