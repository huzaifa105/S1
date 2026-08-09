import React from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance, PageView } from '../types';
import { X, Heart, Plus, Trash2, ArrowRight } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveWishlist: (id: string) => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onSelectProduct: (fragrance: Fragrance) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveWishlist,
  onAddToCart,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  const savedFragrances = FRAGRANCES.filter((f) => wishlistIds.includes(f.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-950 border-l border-white/20 text-neutral-100 flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-white fill-white" />
              <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-white">Your Wishlist</h2>
              <span className="font-sans text-xs bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full font-semibold">
                {wishlistIds.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {savedFragrances.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <Heart className="w-12 h-12 text-neutral-700" />
                <p className="font-serif text-lg text-neutral-300">Your wishlist is empty.</p>
                <p className="font-sans text-xs text-neutral-500 max-w-xs">
                  Save your favorite fragrances as you explore our collection.
                </p>
              </div>
            ) : (
              savedFragrances.map((frag) => (
                <div key={frag.id} className="p-3 bg-neutral-900 border border-white/10 flex gap-4 rounded-xs">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    className="w-16 h-20 object-cover border border-white/10 cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectProduct(frag);
                    }}
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4
                          onClick={() => {
                            onClose();
                            onSelectProduct(frag);
                          }}
                          className="font-serif text-base font-bold text-white hover:text-neutral-300 cursor-pointer"
                        >
                          {frag.name}
                        </h4>
                        <button
                          onClick={() => onRemoveWishlist(frag.id)}
                          className="text-neutral-500 hover:text-red-400 transition-colors cursor-pointer p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-sans text-[10px] text-neutral-400 uppercase">
                        {frag.family}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-serif text-sm font-bold text-white">${frag.priceFullSize}</span>
                      <button
                        onClick={() => {
                          onAddToCart(frag, 'subscription');
                        }}
                        className="py-1 px-3 bg-white text-black font-sans font-semibold text-[10px] uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Queue 8mL</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-white/10 bg-neutral-900">
            <button
              onClick={onClose}
              className="w-full py-3 bg-neutral-800 border border-white/10 text-white font-sans text-xs uppercase tracking-widest hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              Close Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
