import React from 'react';
import { SUBSCRIPTION_PLANS } from '../data/plans';
import { PageView } from '../types';
import { CheckCircle2, ArrowRight, ShieldCheck, Sparkles, RefreshCw, Truck } from 'lucide-react';

interface SubscriptionPageProps {
  setActivePage: (page: PageView) => void;
  onOpenQuiz: () => void;
}

export const SubscriptionPage: React.FC<SubscriptionPageProps> = ({ setActivePage, onOpenQuiz }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d0d0e] border border-[#2A2A2A] text-xs font-sans uppercase tracking-widest text-[#A1A1AA] rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Monthly Olfactory Exploration</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2ED] tracking-tight">
            SIGNATURE ONE MEMBERSHIP
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Curate your personal fragrance queue. Receive authentic 8 mL travel sprays (~120 sprays) in a metallic chrome case every month for $19. Free shipping always.
          </p>
        </div>

        {/* Subscription Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`p-8 bg-[#0d0d0e] border flex flex-col justify-between transition-all rounded-xs relative ${
                plan.isPopular ? 'border-[#F27D26] shadow-2xl scale-105 z-10' : 'border-[#2A2A2A] hover:border-[#F27D26]/50'
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F27D26] text-black font-sans font-bold text-[10px] uppercase tracking-widest px-3 py-1 shadow-md">
                  Most Popular Choice
                </span>
              )}

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#F5F2ED] mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-serif text-4xl font-bold text-[#F5F2ED]">${plan.pricePerMonth}</span>
                  <span className="font-sans text-xs text-[#A1A1AA]">/ month</span>
                </div>

                <span className="font-sans text-xs text-[#F27D26] font-semibold block mb-6">
                  {plan.savings}
                </span>

                <ul className="space-y-3 font-sans text-xs text-[#A1A1AA] mb-8 border-t border-[#2A2A2A] pt-6">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F27D26] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setActivePage('subscription-dashboard');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full py-4 font-sans font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                  plan.isPopular ? 'bg-[#F27D26] text-black hover:bg-[#F5F2ED]' : 'bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] hover:bg-[#F27D26] hover:text-black hover:border-[#F27D26]'
                }`}
              >
                <span>Join Plan & Manage Queue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-[#2A2A2A] text-center">
          <div className="p-6 bg-[#0d0d0e] border border-[#2A2A2A]">
            <RefreshCw className="w-8 h-8 text-[#F27D26] mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-[#F5F2ED] mb-1">Total Flexibility</h4>
            <p className="font-sans text-xs text-[#A1A1AA]">
              Swap upcoming fragrances in your queue anytime before dispatch. Skip a month or pause with 1 click.
            </p>
          </div>

          <div className="p-6 bg-[#0d0d0e] border border-[#2A2A2A]">
            <Truck className="w-8 h-8 text-[#F27D26] mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-[#F5F2ED] mb-1">Complimentary Shipping</h4>
            <p className="font-sans text-xs text-[#A1A1AA]">
              Free nationwide US shipping included on every monthly subscription delivery.
            </p>
          </div>

          <div className="p-6 bg-[#0d0d0e] border border-[#2A2A2A]">
            <ShieldCheck className="w-8 h-8 text-[#F27D26] mx-auto mb-3" />
            <h4 className="font-serif text-lg font-bold text-[#F5F2ED] mb-1">20% Upgrade Discount</h4>
            <p className="font-sans text-xs text-[#A1A1AA]">
              Subscribers receive exclusive member pricing when upgrading to full 50 mL glass bottles.
            </p>
          </div>
        </div>

        {/* Quiz Banner */}
        <div className="mt-16 bg-[#0d0d0e] border border-[#2A2A2A] p-8 text-center rounded-xs space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#F5F2ED]">Unsure Which Fragrance To Start With?</h3>
          <p className="font-sans text-xs text-[#A1A1AA] max-w-xl mx-auto">
            Take our 60-second Scent Finder Quiz to discover which Signature One formulation matches your personal style.
          </p>
          <button
            onClick={onOpenQuiz}
            className="py-3.5 px-8 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-[#F5F2ED] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Take Scent Finder Quiz</span>
          </button>
        </div>
      </div>
    </div>
  );
};
