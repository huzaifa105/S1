import React, { useState } from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance, PageView } from '../types';
import {
  Calendar,
  PackageCheck,
  RefreshCw,
  X,
  Check,
  ArrowRight,
  Sparkles,
  PauseCircle,
  XCircle,
  Truck,
  Layers,
  ChevronRight
} from 'lucide-react';

interface SubscriptionDashboardProps {
  setActivePage: (page: PageView) => void;
  onSelectProduct: (fragrance: Fragrance) => void;
}

export const SubscriptionDashboard: React.FC<SubscriptionDashboardProps> = ({
  setActivePage,
  onSelectProduct
}) => {
  // Demo state for subscription queue
  const [currentPlan, setCurrentPlan] = useState('SIGNATURE ONE ($19/mo)');
  const [nextFragranceId, setNextFragranceId] = useState('midnight-veil');
  const [isSkipped, setIsSkipped] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [swapModalOpen, setSwapModalOpen] = useState(false);

  const nextFragrance = FRAGRANCES.find((f) => f.id === nextFragranceId) || FRAGRANCES[0];

  const handleSwap = (newId: string) => {
    setNextFragranceId(newId);
    setSwapModalOpen(false);
    alert(`Your upcoming fragrance selection has been updated to ${FRAGRANCES.find(f=>f.id===newId)?.name}.`);
  };

  const handleSkipToggle = () => {
    setIsSkipped(!isSkipped);
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-12 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8 mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-sans text-xs uppercase tracking-widest text-emerald-400 font-semibold">Active Member</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              SUBSCRIPTION DASHBOARD
            </h1>
            <p className="font-sans text-xs text-neutral-400 mt-1">
              Manage your monthly fragrance queue, upcoming delivery, and plan settings.
            </p>
          </div>

          <div className="bg-neutral-900 border border-white/10 px-4 py-2 text-right">
            <span className="text-[10px] uppercase text-neutral-400 block font-sans">Current Plan</span>
            <span className="font-serif text-sm font-bold text-white">{currentPlan}</span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Queue Card (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Next Shipment Overview */}
            <div className="bg-neutral-950 border border-white/20 p-6 sm:p-8 rounded-xs shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="font-cinzel text-xs text-neutral-400 uppercase tracking-widest block font-semibold">
                    UPCOMING SHIPMENT
                  </span>
                  <span className="font-serif text-xl font-bold text-white">
                    September 1, 2026
                  </span>
                </div>

                <span className={`px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-widest rounded-full ${
                  isSkipped ? 'bg-amber-900/60 text-amber-300 border border-amber-500/30' : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {isSkipped ? 'Skipped Month' : 'Scheduled'}
                </span>
              </div>

              {/* Fragrance Card in Queue */}
              <div className="p-4 bg-neutral-900 border border-white/10 flex flex-col sm:flex-row items-center gap-6 rounded-xs">
                <img
                  src={nextFragrance.image}
                  alt={nextFragrance.name}
                  className="w-28 h-36 object-cover border border-white/10 flex-shrink-0 cursor-pointer"
                  onClick={() => onSelectProduct(nextFragrance)}
                />

                <div className="flex-1 text-center sm:text-left space-y-2">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 bg-black px-2 py-0.5 border border-white/10 inline-block">
                    {nextFragrance.family}
                  </span>

                  <h3
                    onClick={() => onSelectProduct(nextFragrance)}
                    className="font-serif text-2xl font-bold text-white hover:text-neutral-300 cursor-pointer"
                  >
                    {nextFragrance.name}
                  </h3>

                  <p className="font-sans text-xs text-neutral-300 line-clamp-2">
                    {nextFragrance.shortDescription}
                  </p>

                  <div className="text-[11px] text-neutral-400 pt-1">
                    Format: <span className="text-white font-medium">8 mL Travel Spray + Chrome Case (~120 sprays)</span>
                  </div>
                </div>
              </div>

              {/* Queue Controls */}
              <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                <button
                  onClick={() => setSwapModalOpen(true)}
                  className="flex-1 py-3 px-4 bg-white text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Swap Fragrance</span>
                </button>

                <button
                  onClick={handleSkipToggle}
                  className="py-3 px-4 bg-neutral-900 border border-white/20 text-neutral-300 hover:text-white hover:border-white transition-colors text-xs font-sans uppercase tracking-widest cursor-pointer"
                >
                  {isSkipped ? 'Unskip Month' : 'Skip Next Shipment'}
                </button>
              </div>
            </div>

            {/* Delivery Timeline Status */}
            <div className="bg-neutral-950 border border-white/10 p-6 rounded-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-neutral-400" />
                <span>Monthly Delivery Schedule</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                <div className="bg-neutral-900 p-3 border border-white/5">
                  <span className="text-neutral-500 uppercase block text-[10px] mb-1">Queue Lock Date</span>
                  <span className="text-white font-bold">Aug 28, 2026</span>
                </div>
                <div className="bg-neutral-900 p-3 border border-white/5">
                  <span className="text-neutral-500 uppercase block text-[10px] mb-1">Billing Date</span>
                  <span className="text-white font-bold">Sept 01, 2026</span>
                </div>
                <div className="bg-neutral-900 p-3 border border-white/5">
                  <span className="text-neutral-500 uppercase block text-[10px] mb-1">Estimated Arrival</span>
                  <span className="text-white font-bold">Sept 04–06, 2026</span>
                </div>
              </div>
            </div>

            {/* Previous Deliveries History */}
            <div className="bg-neutral-950 border border-white/10 p-6 rounded-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-white">
                Subscription History
              </h3>

              <div className="space-y-3 font-sans text-xs">
                <div className="p-3 bg-neutral-900 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white block">August 2026 — SILVER CEDAR (8 mL)</span>
                    <span className="text-[10px] text-neutral-400">Tracking: #S1-9823-TX • Delivered Aug 3</span>
                  </div>
                  <span className="text-emerald-400 font-semibold uppercase text-[10px]">Delivered</span>
                </div>

                <div className="p-3 bg-neutral-900 border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white block">July 2026 — NOIR RESERVE (8 mL)</span>
                    <span className="text-[10px] text-neutral-400">Tracking: #S1-8412-TX • Delivered July 2</span>
                  </div>
                  <span className="text-emerald-400 font-semibold uppercase text-[10px]">Delivered</span>
                </div>
              </div>
            </div>
          </div>

          {/* Account Controls Sidebar (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-neutral-950 border border-white/10 p-6 space-y-4 rounded-xs">
              <h3 className="font-serif text-lg font-bold text-white">
                Membership Settings
              </h3>

              <div className="space-y-3 font-sans text-xs">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-400">Plan Tier</span>
                  <span className="text-white font-bold">1 Fragrance / Mo</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-400">Monthly Price</span>
                  <span className="text-white font-bold">$19.00</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-400">Shipping</span>
                  <span className="text-emerald-400 font-bold">Free Standard</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-400">Payment Method</span>
                  <span className="text-white">Visa ending 4242</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  onClick={() => alert('Plan update requested. Your account tier is currently Signature One ($19/mo).')}
                  className="w-full py-2.5 bg-neutral-900 border border-white/20 text-white font-sans text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Upgrade To 2 Scents ($34/mo)
                </button>

                <button
                  onClick={() => {
                    setIsPaused(!isPaused);
                    alert(isPaused ? 'Subscription resumed.' : 'Subscription paused until unpaused.');
                  }}
                  className="w-full py-2.5 bg-neutral-900 border border-white/10 text-neutral-400 hover:text-white font-sans text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  {isPaused ? 'Resume Membership' : 'Pause Membership'}
                </button>

                <button
                  onClick={() => {
                    if (confirm('Are you sure you wish to cancel your Signature One subscription? You can reactivate anytime.')) {
                      alert('Your subscription cancellation request has been recorded.');
                    }
                  }}
                  className="w-full py-2 text-neutral-500 hover:text-red-400 font-sans text-[11px] uppercase tracking-widest transition-colors cursor-pointer text-center block"
                >
                  Cancel Membership
                </button>
              </div>
            </div>

            {/* Help & Support Card */}
            <div className="bg-neutral-900/80 border border-white/10 p-6 space-y-3 rounded-xs text-xs">
              <h4 className="font-serif text-base font-bold text-white">Need Concierge Support?</h4>
              <p className="text-neutral-400">
                Our Longview, TX fragrance team is available to answer questions regarding scent notes or queue management.
              </p>
              <button
                onClick={() => setActivePage('contact')}
                className="text-white hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                <span>Contact Support Team →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SWAP SCENT MODAL */}
      {swapModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-neutral-950 border border-white/20 p-6 md:p-8 shadow-2xl rounded-xs text-neutral-100 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setSwapModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              Select Next Month&apos;s Fragrance
            </h3>
            <p className="font-sans text-xs text-neutral-400 mb-6">
              Choose any of our 10 Signature One fragrances for your upcoming 8 mL delivery.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FRAGRANCES.map((frag) => (
                <div
                  key={frag.id}
                  onClick={() => handleSwap(frag.id)}
                  className={`p-3 bg-neutral-900 border flex items-center gap-3 cursor-pointer rounded-xs transition-all ${
                    frag.id === nextFragranceId ? 'border-white bg-neutral-850' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img src={frag.image} alt={frag.name} className="w-14 h-16 object-cover border border-white/10" />
                  <div className="flex-1">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans block">{frag.family}</span>
                    <h4 className="font-serif text-base font-bold text-white">{frag.name}</h4>
                    <p className="font-sans text-[11px] text-neutral-400 line-clamp-1">{frag.profile}</p>
                  </div>
                  {frag.id === nextFragranceId && (
                    <Check className="w-5 h-5 text-white mr-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
