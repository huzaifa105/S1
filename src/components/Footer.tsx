import React from 'react';
import { BrandLogo } from './BrandLogo';
import { PageView } from '../types';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: PageView) => void;
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onOpenQuiz }) => {
  const handlePageClick = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#2A2A2A] text-[#A1A1AA] pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Brand Statement Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#2A2A2A]">
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <BrandLogo variant="header" onClick={() => handlePageClick('home')} />
            <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-md font-sans">
              Discover the fragrance that becomes your signature. Distinctive luxury scents selected around your personal chemistry and delivered in a format designed for exploration.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-6 sm:p-8 rounded-sm">
              <span className="font-serif text-xl sm:text-2xl text-[#F5F2ED] font-medium block mb-2">
                Join The Private Gazette
              </span>
              <p className="text-xs text-[#A1A1AA] uppercase tracking-widest mb-4">
                Receive exclusive scent discovery previews, private release invitations & fragrance masterclasses.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to Signature One Private Gazette.'); }} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  required
                  className="bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] placeholder-[#A1A1AA]/60 text-sm px-4 py-3 focus:outline-none focus:border-[#F27D26] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#F5F2ED] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Links Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12 border-b border-[#2A2A2A] text-xs">
          {/* SHOP Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-cinzel text-white text-sm tracking-[0.25em] uppercase font-semibold mb-1">
              SHOP
            </h4>
            <button onClick={() => handlePageClick('shop')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              All Fragrances
            </button>
            <button onClick={() => handlePageClick('collections')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Collections
            </button>
            <button onClick={() => handlePageClick('shop')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Best Sellers
            </button>
            <button onClick={() => handlePageClick('shop')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              New Arrivals
            </button>
          </div>

          {/* DISCOVER Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-cinzel text-white text-sm tracking-[0.25em] uppercase font-semibold mb-1">
              DISCOVER
            </h4>
            <button onClick={() => handlePageClick('subscription')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Monthly Subscription
            </button>
            <button onClick={onOpenQuiz} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Interactive Scent Finder
            </button>
            <button onClick={() => handlePageClick('gifts')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Gift Subscriptions
            </button>
            <button onClick={() => handlePageClick('reviews')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Verified Reviews
            </button>
          </div>

          {/* SUPPORT Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-cinzel text-white text-sm tracking-[0.25em] uppercase font-semibold mb-1">
              SUPPORT
            </h4>
            <button onClick={() => handlePageClick('faq')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              FAQ
            </button>
            <button onClick={() => handlePageClick('contact')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Contact Concierge
            </button>
            <button onClick={() => handlePageClick('shipping-policy')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Shipping & Returns
            </button>
            <button onClick={() => handlePageClick('account')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Account Management
            </button>
          </div>

          {/* COMPANY Column */}
          <div className="flex flex-col gap-3">
            <h4 className="font-cinzel text-white text-sm tracking-[0.25em] uppercase font-semibold mb-1">
              COMPANY
            </h4>
            <button onClick={() => handlePageClick('about')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              About Signature One
            </button>
            <button onClick={() => handlePageClick('privacy')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => handlePageClick('terms')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Terms & Conditions
            </button>
            <button onClick={() => handlePageClick('sub-terms')} className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer">
              Subscription Terms
            </button>
          </div>

          {/* CONTACT Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col gap-3 mt-4 lg:mt-0">
            <h4 className="font-cinzel text-white text-sm tracking-[0.25em] uppercase font-semibold mb-1">
              CONTACT
            </h4>
            <a href="mailto:support@signatureone.com" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-neutral-500" />
              <span>support@signatureone.com</span>
            </a>
            <a href="tel:+17077279826" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-neutral-500" />
              <span>+1 (707) 727-9826</span>
            </a>
            <div className="flex items-center gap-2 text-neutral-400">
              <MapPin className="w-3.5 h-3.5 text-neutral-500" />
              <span>Longview, TX 75603</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar & Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 uppercase tracking-widest">
          <div>
            © {new Date().getFullYear()} Signature One LLC. All rights reserved. Curated Luxury Fragrances.
          </div>
          <div className="text-neutral-400 font-medium">
            Developed by Serwizen.
          </div>
        </div>
      </div>
    </footer>
  );
};
