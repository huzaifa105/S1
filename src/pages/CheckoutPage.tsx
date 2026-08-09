import React, { useState } from 'react';
import { CartItem, Fragrance, PageView } from '../types';
import { FRAGRANCES } from '../data/products';
import { ShieldCheck, Lock, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';

interface CheckoutPageProps {
  cart: CartItem[];
  onCompleteOrder: () => void;
  setActivePage: (page: PageView) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  onCompleteOrder,
  setActivePage
}) => {
  const [email, setEmail] = useState('customer@signatureone.com');
  const [firstName, setFirstName] = useState('Alexander');
  const [lastName, setLastName] = useState('Vance');
  const [address, setAddress] = useState('100 Luxury Boulevard');
  const [city, setCity] = useState('Longview');
  const [state, setState] = useState('TX');
  const [zip, setZip] = useState('75603');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [expDate, setExpDate] = useState('12/28');
  const [cvc, setCvc] = useState('888');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 0; // free
  const tax = Math.round(subtotal * 0.0825); // Texas sales tax
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCompleteOrder();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] py-12 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#2A2A2A] pb-6 mb-10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#F27D26]" />
            <span className="font-sans text-xs uppercase tracking-widest text-[#F27D26] font-semibold">256-Bit Encrypted Secure Checkout</span>
          </div>
          <button onClick={() => setActivePage('cart')} className="text-xs text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer">
            ← Return to Bag
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Multi-step Form (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8 font-sans text-xs">
              {/* Step 1: Contact */}
              <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-6 rounded-xs space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#F5F2ED] flex items-center justify-between">
                  <span>1. Contact Information</span>
                  <span className="text-xs font-sans text-[#A1A1AA] font-normal">Step 1 of 3</span>
                </h3>

                <div>
                  <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                  />
                </div>
              </div>

              {/* Step 2: Shipping */}
              <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-6 rounded-xs space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#F5F2ED] flex items-center justify-between">
                  <span>2. Shipping Address</span>
                  <span className="text-xs font-sans text-[#A1A1AA] font-normal">Step 2 of 3</span>
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">First Name</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Last Name</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Zip Code</label>
                    <input
                      type="text"
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Payment Simulation */}
              <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-6 rounded-xs space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#F5F2ED] flex items-center justify-between">
                  <span>3. Payment Interface</span>
                  <span className="text-xs font-sans text-[#A1A1AA] font-normal">Simulated Mode</span>
                </h3>

                <div className="p-3 bg-[#050505] border border-[#2A2A2A] text-[11px] text-[#A1A1AA]">
                  ⚡ <strong className="text-[#F5F2ED]">Simulated Integration Architecture:</strong> Ready for Stripe / Apple Pay. You may click &quot;Place Order&quot; below to simulate order completion.
                </div>

                <div>
                  <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                    <CreditCard className="w-4 h-4 text-[#A1A1AA] absolute right-3 top-3.5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Expiration</label>
                    <input
                      type="text"
                      required
                      value={expDate}
                      onChange={(e) => setExpDate(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Security Code (CVC)</label>
                    <input
                      type="text"
                      required
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-3 focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#F27D26] text-black font-sans font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#F5F2ED] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-2xl"
              >
                <span>Authorize & Place Order (${total}.00)</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-6 rounded-xs space-y-6 sticky top-28">
              <h3 className="font-serif text-xl font-bold text-[#F5F2ED] border-b border-[#2A2A2A] pb-3">
                Order Summary ({cart.length} items)
              </h3>

              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-1">
                {cart.map((item) => {
                  const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
                  if (!fragrance) return null;

                  return (
                    <div key={item.id} className="flex gap-3 text-xs">
                      <img src={fragrance.image} alt={fragrance.name} className="w-12 h-14 object-cover border border-[#2A2A2A]" />
                      <div className="flex-1">
                        <h4 className="font-serif font-bold text-[#F5F2ED]">{fragrance.name}</h4>
                        <span className="text-[10px] text-[#A1A1AA] uppercase block">{item.purchaseType === 'subscription' ? 'Monthly 8 mL Queue' : '50 mL Bottle'}</span>
                        <span className="text-[#A1A1AA]">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-serif font-bold text-[#F5F2ED]">${item.price * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 pt-4 border-t border-[#2A2A2A] text-xs font-sans">
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Subtotal</span>
                  <span className="font-serif text-[#F5F2ED]">${subtotal}</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Complimentary Shipping</span>
                  <span className="text-[#F27D26] font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Estimated Tax</span>
                  <span className="font-serif text-[#F5F2ED]">${tax}</span>
                </div>
                <div className="flex justify-between text-sm text-[#F5F2ED] font-bold pt-3 border-t border-[#2A2A2A]">
                  <span className="uppercase tracking-widest">Total Due</span>
                  <span className="font-serif text-xl">${total}.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
