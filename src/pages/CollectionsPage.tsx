import React, { useState } from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance, PageView } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CollectionsPageProps {
  setActivePage: (page: PageView) => void;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickView: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  wishlistIds: string[];
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  setActivePage,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [activeCollection, setActiveCollection] = useState<string>('fresh');

  const collections = [
    {
      id: 'fresh',
      name: 'Fresh & Aquatic',
      subtitle: 'Crisp mountain air, ozonic seawater and botanical verdure',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=1200',
      description: 'Luminous compositions driven by Mediterranean citrus, sea salt accords, cold mint, and crushed green leaves.',
      filter: (f: Fragrance) => f.family.includes('Fresh') || f.family.includes('Citrus') || f.family.includes('Green')
    },
    {
      id: 'woody',
      name: 'Woody & Mineral',
      subtitle: 'Noble cedarwood, smoked birch, vetiver root and sacred incense',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200',
      description: 'Architectural forest aromas grounded in French oakmoss, aged timber bark, and dry mineral rocks.',
      filter: (f: Fragrance) => f.family.includes('Woody')
    },
    {
      id: 'spicy',
      name: 'Amber & Spicy Reserve',
      subtitle: 'Smoldering cardamom, rich saffron threads and dark tobacco',
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=1200',
      description: 'Opulent nocturnal blends with glowing resins, roasted tonka beans, and velvety leather accords.',
      filter: (f: Fragrance) => f.family.includes('Spicy') || f.family.includes('Amber') || f.family.includes('Oriental')
    },
    {
      id: 'floral',
      name: 'Floral & Skin Musks',
      subtitle: 'Tuscan iris butter, cashmeran wood and intimate skin musks',
      image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=1200',
      description: 'Soft, tactile, second-skin fragrances that whisper elegance without overpowering.',
      filter: (f: Fragrance) => f.family.includes('Floral') || f.family.includes('Musk')
    }
  ];

  const currentCol = collections.find((c) => c.id === activeCollection) || collections[0];
  const items = FRAGRANCES.filter(currentCol.filter);

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Collection Selector Tabs */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto pb-4 mb-12 border-b border-white/10">
          {collections.map((col) => (
            <button
              key={col.id}
              onClick={() => setActiveCollection(col.id)}
              className={`py-3 px-6 text-xs font-sans uppercase tracking-[0.2em] whitespace-nowrap transition-all cursor-pointer rounded-xs border ${
                activeCollection === col.id
                  ? 'bg-white text-black border-white font-semibold'
                  : 'bg-neutral-950 text-neutral-400 border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>

        {/* Collection Editorial Hero Banner */}
        <div className="relative h-[320px] sm:h-[400px] bg-neutral-900 border border-white/20 mb-16 overflow-hidden rounded-xs shadow-2xl flex items-center justify-center text-center p-8">
          <img
            src={currentCol.image}
            alt={currentCol.name}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"></div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-neutral-300 font-semibold block">
              Curated Edit
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              {currentCol.name.toUpperCase()}
            </h1>
            <p className="font-serif italic text-base sm:text-lg text-neutral-300">
              {currentCol.subtitle}
            </p>
            <p className="font-sans text-xs text-neutral-400 max-w-lg mx-auto">
              {currentCol.description}
            </p>
          </div>
        </div>

        {/* Products in Collection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((fragrance) => (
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
