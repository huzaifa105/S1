import React from 'react';
import { PageView } from '../types';
import { User, Package, Heart, Sparkles, MapPin, CreditCard, LogOut, ArrowRight, Settings } from 'lucide-react';

interface AccountPageProps {
  setActivePage: (page: PageView) => void;
  onOpenQuiz: () => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ setActivePage, onOpenQuiz }) => {
  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Welcome Header */}
        <div className="bg-neutral-950 border border-white/20 p-8 rounded-xs shadow-2xl mb-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-neutral-900 border border-white/20 flex items-center justify-center font-serif text-2xl font-bold text-white">
              AV
            </div>
            <div>
              <span className="font-cinzel text-xs text-neutral-400 uppercase tracking-widest block font-semibold">
                WELCOME BACK
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Alexander Vance
              </h1>
              <p className="font-sans text-xs text-neutral-400">
                alexander.vance@signatureone.com • Member since July 2026
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setActivePage('subscription-dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="py-3 px-6 bg-white text-black font-sans font-semibold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors cursor-pointer flex items-center gap-2"
          >
            <span>Manage Subscription Queue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Account Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Active Subscription Tile */}
          <div
            onClick={() => setActivePage('subscription-dashboard')}
            className="p-6 bg-neutral-950 border border-white/10 hover:border-white/30 transition-all cursor-pointer rounded-xs space-y-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white group-hover:text-neutral-300">
              Subscription Queue
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              Next scheduled 8 mL fragrance: <strong className="text-white">Midnight Veil</strong> on Sept 1.
            </p>
          </div>

          {/* Order History */}
          <div className="p-6 bg-neutral-950 border border-white/10 hover:border-white/30 transition-all rounded-xs space-y-3 group">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white">
              <Package className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">
              Order History
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              2 past deliveries completed. View receipts and tracking.
            </p>
          </div>

          {/* Saved Wishlist */}
          <div
            onClick={() => setActivePage('shop')}
            className="p-6 bg-neutral-950 border border-white/10 hover:border-white/30 transition-all cursor-pointer rounded-xs space-y-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">
              Wishlist & Saved Scents
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              Browse saved favorites and queue them for future months.
            </p>
          </div>

          {/* Scent Quiz Profile */}
          <div
            onClick={onOpenQuiz}
            className="p-6 bg-neutral-950 border border-white/10 hover:border-white/30 transition-all cursor-pointer rounded-xs space-y-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white">
              <Settings className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">
              Scent Quiz Profile
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              Retake the Scent Finder quiz to refresh your recommended scents.
            </p>
          </div>

          {/* Address Book */}
          <div className="p-6 bg-neutral-950 border border-white/10 rounded-xs space-y-3">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">
              Default Address
            </h3>
            <p className="font-sans text-xs text-neutral-400">
              100 Luxury Blvd, Longview, TX 75603
            </p>
          </div>

          {/* Logout Tile */}
          <div
            onClick={() => {
              alert('You have logged out of your demo account.');
              setActivePage('home');
            }}
            className="p-6 bg-neutral-950 border border-white/10 hover:border-red-500/40 transition-all cursor-pointer rounded-xs space-y-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-red-400">
              <LogOut className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-red-400 group-hover:text-red-300">
              Sign Out
            </h3>
            <p className="font-sans text-xs text-neutral-500">
              Securely sign out of your account session.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
