import React, { useState } from 'react';
import { CartItem, Fragrance, PageView } from '../types';
import { FRAGRANCES } from '../data/products';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Check, Tag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onNavigateToCheckout: () => void;
  setActivePage: (page: PageView) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigateToCheckout,
  setActivePage
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'SIGNATURE10') {
      setDiscountAmount(10);
      setPromoApplied(true);
    } else {
      alert('Invalid code. Try "SIGNATURE10" for $10 off your first discovery.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/75 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-0" onClick={onClose}></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0d0d0e] border-l border-[#2A2A2A] text-[#F5F2ED] flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-[#2A2A2A] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#F27D26]" />
              <h2 className="font-serif text-xl font-bold uppercase tracking-wider text-[#F5F2ED]">Your Selection</h2>
              <span className="font-sans text-xs bg-[#050505] text-[#A1A1AA] border border-[#2A2A2A] px-2 py-0.5 rounded-full font-semibold">
                {cart.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#A1A1AA] hover:text-[#F5F2ED] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Bar */}
          <div className="bg-[#050505] px-6 py-3 border-b border-[#2A2A2A] text-xs font-sans">
            <div className="flex justify-between items-center mb-1 text-[#A1A1AA]">
              <span>Complimentary Shipping</span>
              <span className="text-[#F27D26] font-semibold">Unlocked</span>
            </div>
            <div className="w-full bg-[#0d0d0e] border border-[#2A2A2A] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#F27D26] h-full w-full"></div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#2A2A2A]" />
                <p className="font-serif text-lg text-[#F5F2ED]">Your shopping bag is empty.</p>
                <p className="font-sans text-xs text-[#A1A1AA] max-w-xs">
                  Discover distinctive fragrances or explore our monthly discovery membership.
                </p>
                <button
                  onClick={() => {
                    onClose();
                    setActivePage('shop');
                  }}
                  className="py-3 px-6 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-[#F5F2ED] transition-colors cursor-pointer mt-2"
                >
                  Explore Fragrances
                </button>
              </div>
            ) : (
              cart.map((item) => {
                const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
                if (!fragrance) return null;

                return (
                  <div key={item.id} className="flex gap-4 p-3 bg-[#050505] border border-[#2A2A2A] rounded-xs">
                    <img
                      src={fragrance.image}
                      alt={fragrance.name}
                      className="w-20 h-24 object-cover border border-[#2A2A2A] flex-shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-base font-bold text-[#F5F2ED]">
                            {fragrance.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-[#A1A1AA] hover:text-red-400 transition-colors cursor-pointer p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-sans text-[10px] uppercase tracking-wider text-[#A1A1AA] block mt-0.5">
                          {item.purchaseType === 'subscription' ? 'Monthly Queue (8 mL)' : 'Full Size Bottle (50 mL)'}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-[#2A2A2A] bg-[#0d0d0e]">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-sans text-xs font-semibold px-2 text-[#F5F2ED]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-serif text-sm font-bold text-[#F5F2ED]">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#2A2A2A] bg-[#050505] space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#A1A1AA] absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. SIGNATURE10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#0d0d0e] border border-[#2A2A2A] text-[#F5F2ED] placeholder-[#A1A1AA] text-xs pl-8 pr-3 py-2.5 focus:outline-none focus:border-[#F27D26] uppercase"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#0d0d0e] text-[#F5F2ED] font-sans text-xs uppercase tracking-wider px-4 py-2.5 hover:border-[#F27D26] hover:text-[#F27D26] transition-colors cursor-pointer border border-[#2A2A2A]"
                >
                  Apply
                </button>
              </form>

              {promoApplied && (
                <div className="flex justify-between items-center text-xs text-[#F27D26]">
                  <span>Promo Code SIGNATURE10 Applied</span>
                  <span>-$10.00</span>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-1.5 pt-2 border-t border-[#2A2A2A] text-xs font-sans">
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Subtotal</span>
                  <span className="font-serif text-[#F5F2ED]">${subtotal}</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Shipping</span>
                  <span className="text-[#F27D26] font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm text-[#F5F2ED] font-bold pt-2 border-t border-[#2A2A2A]">
                  <span className="uppercase tracking-widest font-sans">Estimated Total</span>
                  <span className="font-serif text-lg">${finalTotal}</span>
                </div>
              </div>

              {/* Actions */}
              <button
                onClick={() => {
                  onClose();
                  onNavigateToCheckout();
                }}
                className="w-full py-3.5 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-[#F5F2ED] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xl"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
