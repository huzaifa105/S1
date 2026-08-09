import React, { useState } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PageView } from '../types';

interface HeaderProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenQuiz: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  cartCount,
  wishlistCount,
  onOpenSearch,
  onOpenCart,
  onOpenWishlist,
  onOpenQuiz
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageView; highlight?: boolean }[] = [
    { label: 'Shop', page: 'shop' },
    { label: 'Collections', page: 'collections' },
    { label: 'Subscription', page: 'subscription', highlight: true },
    { label: 'Gifts', page: 'gifts' },
    { label: 'Scent Finder', page: 'scent-finder' },
    { label: 'About', page: 'about' },
    { label: 'Reviews', page: 'reviews' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-[#2A2A2A] text-[#F5F2ED] transition-all duration-300">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-[#0d0d0e] via-[#141416] to-[#0d0d0e] border-b border-[#2A2A2A] py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-sans tracking-widest text-[#A1A1AA] uppercase">
          <Sparkles className="w-3 h-3 text-[#F27D26] animate-pulse" />
          <span>Curated Luxury Fragrances — Complimentary Express Shipping on Subscriptions</span>
          <span className="hidden md:inline-block text-neutral-600">|</span>
          <button
            onClick={onOpenQuiz}
            className="hidden md:inline-flex items-center gap-1 text-[#F5F2ED] hover:text-[#F27D26] underline underline-offset-2 transition-colors cursor-pointer font-medium"
          >
            Take Scent Quiz
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-300 hover:text-white transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <BrandLogo
          variant="header"
          onClick={() => handleNavClick('home')}
        />

        {/* Desktop Navigation Navigation Bar */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`relative py-1 text-xs font-sans uppercase tracking-[0.2em] transition-all cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200'
                } ${item.highlight ? 'text-neutral-100 font-medium' : ''}`}
              >
                {item.label}
                {item.highlight && (
                  <span className="absolute -top-2 -right-3 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-200"></span>
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-white rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Utilities */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-neutral-300 hover:text-white transition-colors cursor-pointer rounded-full hover:bg-white/5"
            title="Search fragrances"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2 text-neutral-300 hover:text-white transition-colors cursor-pointer rounded-full hover:bg-white/5"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-white text-black font-sans font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Account Button */}
          <button
            onClick={() => handleNavClick('account')}
            className={`p-2 transition-colors cursor-pointer rounded-full hover:bg-white/5 ${
              activePage === 'account' || activePage === 'subscription-dashboard'
                ? 'text-white'
                : 'text-neutral-300 hover:text-white'
            }`}
            title="Account & Subscription Dashboard"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-[#0d0d0e] border border-[#2A2A2A] text-[#F5F2ED] hover:border-[#F27D26] transition-all duration-300 cursor-pointer rounded-sm flex items-center gap-2 group"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4 group-hover:scale-105 transition-transform text-[#F27D26]" />
            <span className="hidden sm:inline-block font-sans text-xs tracking-wider uppercase font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="bg-[#F27D26] text-black font-sans font-bold text-[10px] px-1.5 py-0.5 rounded-full ml-0.5">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[110px] bg-[#050505]/98 border-b border-[#2A2A2A] p-6 shadow-2xl backdrop-blur-xl z-50 animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className="flex items-center justify-between text-left py-2.5 px-3 rounded text-sm font-sans uppercase tracking-[0.2em] text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-neutral-500" />
              </button>
            ))}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  onOpenQuiz();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 bg-white text-black font-sans font-semibold text-xs tracking-widest uppercase hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-black" />
                Take Scent Finder Quiz
              </button>

              <button
                onClick={() => handleNavClick('subscription-dashboard')}
                className="w-full py-3 bg-neutral-900 border border-white/20 text-white font-sans text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors"
              >
                Manage Subscription
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
