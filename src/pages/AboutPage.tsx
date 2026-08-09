import React from 'react';
import { PageView } from '../types';
import { BrandLogo } from '../components/BrandLogo';
import { ArrowRight, Sparkles, MapPin, Award } from 'lucide-react';

interface AboutPageProps {
  setActivePage: (page: PageView) => void;
  onOpenQuiz: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActivePage, onOpenQuiz }) => {
  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Banner */}
        <div className="text-center space-y-6">
          <BrandLogo variant="monogram" size="lg" className="mx-auto" />
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-neutral-400 block font-semibold">
            Brand Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight leading-tight">
            “Fragrance is personal. Finding it should be too.”
          </h1>
          <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto">
            Signature One was built to eliminate the risk of blind-buying full-size perfume bottles. Based in Longview, Texas, we curate distinctive luxury formulations and present them in a 30-day travel atomizer format designed for genuine exploration.
          </p>
        </div>

        {/* Editorial Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
              01 — OUR APPROACH
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Curation Over Volume
            </h2>
            <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Rather than overwhelming members with thousands of synthetic options, Signature One curates a tight catalog of EXACTLY 10 master-level fragrance formulations spanning woody, amber, aquatic, floral, and citrus families.
            </p>
          </div>

          <div className="relative aspect-square bg-neutral-900 border border-white/20 overflow-hidden shadow-2xl rounded-xs">
            <img
              src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=1000"
              alt="Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square bg-neutral-900 border border-white/20 overflow-hidden shadow-2xl rounded-xs order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1000"
              alt="Longview Texas Curation"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 order-1 md:order-2">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-neutral-400 font-semibold block">
              02 — OUR HOMETOWN
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Longview, Texas Heritage
            </h2>
            <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Every monthly 8 mL discovery canister is hand-assembled, quality inspected, and dispatched directly from our studio in Longview, TX 75603.
            </p>
            <div className="flex items-center gap-2 text-xs text-neutral-400 pt-2">
              <MapPin className="w-4 h-4 text-white" />
              <span>Longview, TX 75603 • +1 (707) 727-9826</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-neutral-950 border border-white/20 p-10 space-y-4 rounded-xs shadow-2xl">
          <h3 className="font-serif text-3xl font-bold text-white">Ready To Find Your Signature Scent?</h3>
          <p className="font-sans text-xs text-neutral-300 max-w-md mx-auto">
            Take our Scent Finder Quiz or explore our full 10-fragrance collection today.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={onOpenQuiz}
              className="py-3.5 px-8 bg-white text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Take Scent Finder Quiz</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
