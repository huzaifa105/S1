import React from 'react';
import { PageView } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { CheckCircle2, ArrowRight, PackageCheck, Sparkles, Printer } from 'lucide-react';

interface OrderConfirmationPageProps {
  setActivePage: (page: PageView) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({ setActivePage }) => {
  const orderNumber = `S1-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-3xl mx-auto px-4 text-center space-y-8">
        <div className="p-8 bg-neutral-950 border border-white/20 shadow-2xl rounded-xs space-y-6">
          <BrandLogo variant="monogram" size="md" className="mx-auto" />

          <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>

          <div>
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-neutral-400 block font-semibold mb-1">
              ORDER CONFIRMED
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Thank You For Your Order
            </h1>
            <p className="font-sans text-xs text-neutral-400 mt-2">
              Confirmation # <strong className="text-white font-mono">{orderNumber}</strong> • A receipt has been sent to customer@signatureone.com
            </p>
          </div>

          <div className="bg-neutral-900 p-6 border border-white/10 text-xs font-sans text-left space-y-3">
            <h4 className="font-serif text-sm font-bold text-white border-b border-white/10 pb-2">
              Next Steps In Your Discovery Journey
            </h4>
            <p className="text-neutral-300">
              Your order is currently being prepared at our Longview, Texas facility. You will receive an email notification with tracking details as soon as your package dispatches.
            </p>
            <div className="pt-2 text-neutral-400 text-[11px] flex justify-between items-center">
              <span>Estimated Delivery: Sept 02–05, 2026</span>
              <span className="text-emerald-400">Standard Express</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setActivePage('subscription-dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3.5 bg-white text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Manage Subscription Queue</span>
            </button>

            <button
              onClick={() => window.print()}
              className="py-3.5 px-6 bg-neutral-900 border border-white/20 text-neutral-300 hover:text-white transition-colors text-xs font-sans uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
