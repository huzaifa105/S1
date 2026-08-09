import React from 'react';
import { Fragrance, PageView } from '../types';
import { Heart, Star, Eye, Plus, Check } from 'lucide-react';

interface ProductCardProps {
  fragrance: Fragrance;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickView: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  isWishlisted: boolean;
  setActivePage: (page: PageView) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  fragrance,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  return (
    <div className="group relative bg-[#0d0d0e] border border-[#2A2A2A] hover:border-[#F27D26]/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-xl rounded-sm">
      {/* Top Media & Badge Container */}
      <div className="relative aspect-[4/5] bg-[#050505] overflow-hidden cursor-pointer" onClick={() => onSelectProduct(fragrance)}>
        <img
          src={fragrance.image}
          alt={fragrance.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Subtle Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/30 pointer-events-none"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <span className="font-sans text-[10px] uppercase font-semibold tracking-widest px-2.5 py-1 bg-[#050505]/80 backdrop-blur-md border border-[#2A2A2A] text-[#F5F2ED] rounded-xs">
            {fragrance.family}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(fragrance.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer pointer-events-auto ${
              isWishlisted
                ? 'bg-[#F27D26] text-black border-[#F27D26]'
                : 'bg-[#050505]/60 text-[#F5F2ED] border-[#2A2A2A] hover:bg-[#050505]/90 hover:border-[#F27D26]/60'
            }`}
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-black' : ''}`} />
          </button>
        </div>

        {/* Quick View Floating Overlay Button */}
        <div className="absolute inset-x-4 bottom-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(fragrance);
            }}
            className="flex-1 py-2.5 bg-[#050505]/90 hover:bg-[#F27D26] hover:text-black text-[#F5F2ED] border border-[#2A2A2A] backdrop-blur-md text-[11px] font-sans font-medium uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Card Content & Details */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-[#F27D26]">
              <Star className="w-3 h-3 fill-[#F27D26]" />
            </div>
            <span className="font-sans text-xs text-[#F5F2ED] font-medium">{fragrance.rating.toFixed(1)}</span>
            <span className="font-sans text-[11px] text-[#A1A1AA]">({fragrance.reviewCount})</span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onSelectProduct(fragrance)}
            className="font-serif text-lg font-bold text-[#F5F2ED] tracking-wide hover:text-[#F27D26] transition-colors cursor-pointer mb-1"
          >
            {fragrance.name}
          </h3>

          {/* Profile Short Teaser */}
          <p className="font-sans text-xs text-[#A1A1AA] line-clamp-1 mb-3">
            {fragrance.profile}
          </p>

          {/* Top Key Notes preview */}
          <div className="flex flex-wrap gap-1 mb-4">
            {fragrance.notes.top.slice(0, 2).concat(fragrance.notes.heart.slice(0, 1)).map((note, idx) => (
              <span key={idx} className="font-sans text-[10px] text-[#A1A1AA] bg-[#050505] border border-[#2A2A2A] px-2 py-0.5 rounded-xs">
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & CTA Section */}
        <div className="pt-3 border-t border-[#2A2A2A] flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div className="flex flex-col">
              <span className="font-serif text-base font-semibold text-[#F5F2ED]">
                ${fragrance.priceFullSize}
              </span>
              <span className="font-sans text-[10px] text-[#A1A1AA] uppercase tracking-wider">Full Bottle (50 mL)</span>
            </div>

            <div className="text-right">
              <span className="font-sans text-xs font-semibold text-[#F27D26] block">
                $19 / mo
              </span>
              <span className="font-sans text-[10px] text-[#A1A1AA] uppercase tracking-wider">Subscription (8 mL)</span>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onAddToCart(fragrance, 'subscription')}
              className="py-2 px-2 bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] hover:bg-[#F27D26] hover:text-black hover:border-[#F27D26] transition-all text-[10px] font-sans font-medium uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Queue 8mL</span>
            </button>

            <button
              onClick={() => onAddToCart(fragrance, 'one-time')}
              className="py-2 px-2 bg-[#F5F2ED] text-black hover:bg-[#F27D26] transition-all text-[10px] font-sans font-semibold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Buy 50mL</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
