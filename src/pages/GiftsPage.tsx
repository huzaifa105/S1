import React, { useState } from 'react';
import { PageView } from '../types';
import { Gift, Check, ArrowRight, Heart, Sparkles, Send } from 'lucide-react';

interface GiftsPageProps {
  setActivePage: (page: PageView) => void;
  onNavigateToCheckout: () => void;
}

export const GiftsPage: React.FC<GiftsPageProps> = ({ setActivePage, onNavigateToCheckout }) => {
  const [selectedDuration, setSelectedDuration] = useState<number>(3);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [senderName, setSenderName] = useState('');

  const plans = [
    { months: 3, price: 57, perMonth: 19, title: '3-Month Discovery Gift' },
    { months: 6, price: 108, perMonth: 18, title: '6-Month Signature Gift', popular: true },
    { months: 12, price: 204, perMonth: 17, title: '12-Month Connoisseur Gift' }
  ];

  const currentPlan = plans.find((p) => p.months === selectedDuration) || plans[0];

  const handleGiftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateToCheckout();
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-white/20 text-xs font-sans uppercase tracking-widest text-neutral-300 rounded-full">
            <Gift className="w-3.5 h-3.5 text-white" />
            <span>The Gift Of Olfactory Discovery</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            GIFT SUBSCRIPTIONS
          </h1>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed">
            Give the gift of luxury scent exploration. The recipient chooses their own fragrances each month, delivered in a sleek chrome travel atomizer.
          </p>
        </div>

        {/* Step 1: Duration Selector */}
        <div className="mb-12">
          <h3 className="font-serif text-2xl font-bold text-white text-center mb-6">
            1. SELECT GIFT DURATION
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.months}
                onClick={() => setSelectedDuration(p.months)}
                className={`p-6 bg-neutral-950 border flex flex-col justify-between cursor-pointer rounded-xs transition-all relative ${
                  selectedDuration === p.months
                    ? 'border-white bg-neutral-900 shadow-2xl scale-105'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black font-sans font-bold text-[9px] uppercase tracking-widest px-2.5 py-0.5">
                    Most Popular Gift
                  </span>
                )}

                <div>
                  <h4 className="font-serif text-xl font-bold text-white mb-2">{p.title}</h4>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-serif text-3xl font-bold text-white">${p.price}</span>
                    <span className="font-sans text-xs text-neutral-400">Total</span>
                  </div>
                  <span className="font-sans text-xs text-emerald-400 font-semibold block mb-4">
                    ${p.perMonth} / month
                  </span>
                  <ul className="space-y-2 text-xs font-sans text-neutral-300 border-t border-white/10 pt-4">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>{p.months} × 8 mL Travel Sprays</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Sleek metallic case included</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Recipient chooses fragrances</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <div className={`w-4 h-4 rounded-full border mx-auto flex items-center justify-center ${selectedDuration === p.months ? 'border-white bg-white' : 'border-neutral-600'}`}>
                    {selectedDuration === p.months && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: Recipient Details Form */}
        <div className="bg-neutral-950 border border-white/20 p-6 sm:p-10 rounded-xs shadow-2xl">
          <h3 className="font-serif text-2xl font-bold text-white mb-6 text-center">
            2. RECIPIENT & GIFT MESSAGE
          </h3>

          <form onSubmit={handleGiftSubmit} className="space-y-6 font-sans text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                  Recipient Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Victoria Sterling"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                  Recipient Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. victoria@example.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                  Sender Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexander"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                  Digital Delivery Date
                </label>
                <input
                  type="date"
                  required
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-neutral-400 uppercase tracking-widest mb-2 font-medium">
                Personal Gift Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="Write a personal note to accompany their luxury fragrance discovery gift..."
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
              ></textarea>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-neutral-400 block text-[11px] uppercase tracking-wider">Total Gift Investment</span>
                <span className="font-serif text-2xl font-bold text-white">${currentPlan.price}.00</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto py-4 px-8 bg-white text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Proceed To Gift Checkout (${currentPlan.price})</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
