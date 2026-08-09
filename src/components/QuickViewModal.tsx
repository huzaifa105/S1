import React, { useState } from 'react';
import { Fragrance, PageView } from '../types';
import { X, Star, Heart, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface QuickViewModalProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  isWishlisted: boolean;
  onNavigateToPDP: (fragrance: Fragrance) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  fragrance,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onNavigateToPDP
}) => {
  if (!fragrance) return null;

  const [purchaseType, setPurchaseType] = useState<'subscription' | 'one-time'>('subscription');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAdd = () => {
    onAddToCart(fragrance, purchaseType);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-[#0d0d0e] border border-[#2A2A2A] shadow-2xl overflow-hidden rounded-sm text-[#F5F2ED] max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#A1A1AA] hover:text-[#F5F2ED] bg-[#050505]/80 rounded-full border border-[#2A2A2A] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image */}
        <div className="md:w-1/2 relative bg-[#050505] min-h-[300px] md:min-h-[500px]">
          <img
            src={fragrance.image}
            alt={fragrance.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e]/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#A1A1AA]">
            <span className="uppercase tracking-widest font-sans font-semibold bg-[#050505]/90 px-3 py-1 border border-[#2A2A2A] text-[#F5F2ED]">
              {fragrance.family}
            </span>
            <span className="font-serif italic text-[#A1A1AA]">Gender: {fragrance.gender}</span>
          </div>
        </div>

        {/* Right Column: Information & Options */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Header / Rating */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-[#F27D26]">
                <Star className="w-4 h-4 fill-[#F27D26]" />
                <span className="font-sans font-bold text-sm text-[#F5F2ED]">{fragrance.rating.toFixed(1)}</span>
                <span className="font-sans text-xs text-[#A1A1AA]">({fragrance.reviewCount} reviews)</span>
              </div>

              <button
                onClick={() => onToggleWishlist(fragrance.id)}
                className="flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#F27D26] cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#F27D26] text-[#F27D26]' : ''}`} />
                <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#F5F2ED] mb-2">
              {fragrance.name}
            </h2>

            <p className="font-sans text-xs uppercase tracking-widest text-[#F27D26] mb-4 font-semibold">
              {fragrance.profile}
            </p>

            <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed mb-6">
              {fragrance.shortDescription}
            </p>

            {/* Fragrance Notes Breakdown */}
            <div className="bg-[#050505] border border-[#2A2A2A] p-4 rounded-sm mb-6">
              <span className="font-cinzel text-xs text-[#F27D26] uppercase tracking-widest block mb-3 font-semibold">
                Olfactory Pyramid
              </span>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-sans">
                <div className="bg-[#0d0d0e] p-2 border border-[#2A2A2A]">
                  <span className="text-[#A1A1AA] uppercase block text-[9px] mb-1">Top Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.top.join(', ')}</span>
                </div>
                <div className="bg-[#0d0d0e] p-2 border border-[#2A2A2A]">
                  <span className="text-[#A1A1AA] uppercase block text-[9px] mb-1">Heart Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.heart.join(', ')}</span>
                </div>
                <div className="bg-[#0d0d0e] p-2 border border-[#2A2A2A]">
                  <span className="text-[#A1A1AA] uppercase block text-[9px] mb-1">Base Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.base.join(', ')}</span>
                </div>
              </div>
            </div>

            {/* Purchase Selector Options */}
            <div className="space-y-3 mb-6">
              <label
                onClick={() => setPurchaseType('subscription')}
                className={`flex items-center justify-between p-3.5 border rounded-sm cursor-pointer transition-all ${
                  purchaseType === 'subscription'
                    ? 'border-[#F27D26] bg-[#050505] shadow-md'
                    : 'border-[#2A2A2A] bg-[#050505] hover:border-[#2A2A2A]/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${purchaseType === 'subscription' ? 'border-[#F27D26] bg-[#F27D26]' : 'border-[#2A2A2A]'}`}>
                    {purchaseType === 'subscription' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                  </div>
                  <div>
                    <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F5F2ED] block">
                      Monthly Fragrance Queue (8 mL)
                    </span>
                    <span className="font-sans text-[11px] text-[#A1A1AA]">
                      Sleek chrome case included • Swap anytime
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-serif text-base font-bold text-[#F5F2ED]">$19</span>
                  <span className="font-sans text-[10px] text-[#A1A1AA] block uppercase">/ month</span>
                </div>
              </label>

              <label
                onClick={() => setPurchaseType('one-time')}
                className={`flex items-center justify-between p-3.5 border rounded-sm cursor-pointer transition-all ${
                  purchaseType === 'one-time'
                    ? 'border-[#F27D26] bg-[#050505] shadow-md'
                    : 'border-[#2A2A2A] bg-[#050505] hover:border-[#2A2A2A]/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${purchaseType === 'one-time' ? 'border-[#F27D26] bg-[#F27D26]' : 'border-[#2A2A2A]'}`}>
                    {purchaseType === 'one-time' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                  </div>
                  <div>
                    <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F5F2ED] block">
                      Full Size Bottle (50 mL)
                    </span>
                    <span className="font-sans text-[11px] text-[#A1A1AA]">
                      One-time purchase • Hand-finished bottle
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-serif text-base font-bold text-[#F5F2ED]">${fragrance.priceFullSize}</span>
                  <span className="font-sans text-[10px] text-[#A1A1AA] block uppercase">One-time</span>
                </div>
              </label>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#2A2A2A] flex flex-col gap-3">
            <button
              onClick={handleAdd}
              disabled={addedSuccess}
              className={`w-full py-3.5 font-sans font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer ${
                addedSuccess
                  ? 'bg-[#F27D26] text-black'
                  : 'bg-[#F27D26] text-black hover:bg-[#F5F2ED]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added To {purchaseType === 'subscription' ? 'Queue' : 'Cart'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Add To {purchaseType === 'subscription' ? 'Subscription Queue ($19/mo)' : `Cart ($${fragrance.priceFullSize})`}</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                onClose();
                onNavigateToPDP(fragrance);
              }}
              className="text-center font-sans text-xs text-[#A1A1AA] hover:text-[#F5F2ED] transition-colors flex items-center justify-center gap-1 cursor-pointer py-1"
            >
              <span>View Full Fragrance Details & Olfactory Pyramid</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F27D26]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
