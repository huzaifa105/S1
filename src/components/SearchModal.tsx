import React, { useState } from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance } from '../types';
import { Search, X, Star, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (fragrance: Fragrance) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const filtered = query.trim() === ''
    ? FRAGRANCES.slice(0, 4) // Default recommendations
    : FRAGRANCES.filter((f) => {
        const q = query.toLowerCase();
        return (
          f.name.toLowerCase().includes(q) ||
          f.family.toLowerCase().includes(q) ||
          f.profile.toLowerCase().includes(q) ||
          f.notes.top.some((n) => n.toLowerCase().includes(q)) ||
          f.notes.heart.some((n) => n.toLowerCase().includes(q)) ||
          f.notes.base.some((n) => n.toLowerCase().includes(q))
        );
      });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-neutral-950 border border-white/20 p-6 shadow-2xl rounded-sm text-neutral-100">
        {/* Header & Input */}
        <div className="relative flex items-center mb-6">
          <Search className="w-5 h-5 text-neutral-400 absolute left-4" />
          <input
            type="text"
            placeholder="Search by fragrance name, family, or note (e.g., Cedar, Amber, Bergamot)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-neutral-900 border border-white/20 text-white placeholder-neutral-500 font-sans text-sm pl-12 pr-10 py-3.5 focus:outline-none focus:border-white rounded-xs"
          />
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white absolute right-2 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-3 text-xs font-sans text-neutral-400 uppercase tracking-widest border-b border-white/10 pb-2">
          <span>{query.trim() === '' ? 'Featured Suggestions' : `Search Results (${filtered.length})`}</span>
          {query.trim() !== '' && (
            <button onClick={() => setQuery('')} className="hover:text-white text-[10px]">
              Clear
            </button>
          )}
        </div>

        {/* Results Grid */}
        <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-1">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-neutral-500 font-sans text-sm">
              No fragrances matched your search for &quot;{query}&quot;. Try searching for notes like Cedarwood, Tobacco, or Bergamot.
            </div>
          ) : (
            filtered.map((frag) => (
              <div
                key={frag.id}
                onClick={() => {
                  onClose();
                  onSelectProduct(frag);
                }}
                className="p-3 bg-neutral-900 border border-white/10 hover:border-white/30 hover:bg-neutral-850 transition-all flex items-center justify-between gap-4 cursor-pointer rounded-xs group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    className="w-12 h-14 object-cover border border-white/10"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-base font-bold text-white group-hover:text-neutral-200">
                        {frag.name}
                      </span>
                      <span className="font-sans text-[9px] uppercase px-1.5 py-0.5 bg-black border border-white/10 text-neutral-300">
                        {frag.family}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-neutral-400 line-clamp-1">
                      {frag.profile}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm text-white font-bold">${frag.priceFullSize}</span>
                  <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
