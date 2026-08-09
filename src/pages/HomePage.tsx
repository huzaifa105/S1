import React from 'react';
import { FRAGRANCES } from '../data/products';
import { SUBSCRIPTION_PLANS } from '../data/plans';
import { FAQS } from '../data/faqs';
import { REVIEWS } from '../data/reviews';
import { Fragrance, PageView } from '../types';
import { ProductCard } from '../components/ProductCard';
import { BrandLogo } from '../components/BrandLogo';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Gift,
  Star,
  CheckCircle2,
  ChevronDown,
  Layers,
  Award,
  Truck
} from 'lucide-react';

interface HomePageProps {
  setActivePage: (page: PageView) => void;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickView: (fragrance: Fragrance) => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  wishlistIds: string[];
  onOpenQuiz: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActivePage,
  onSelectProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onOpenQuiz
}) => {
  const featuredFragrances = FRAGRANCES.slice(0, 4);
  const bestSellers = FRAGRANCES.filter((f) => f.isBestSeller);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] font-sans">
      {/* C. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-[#2A2A2A]">
        {/* Background Hero Image with Cinematic Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=2000"
            alt="Signature One Fragrance Hero"
            className="w-full h-full object-cover object-center opacity-40 scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/40"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#050505]/60 to-[#050505]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 flex flex-col items-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0d0d0e]/90 border border-[#2A2A2A] text-xs uppercase tracking-[0.3em] text-[#A1A1AA] mb-6 backdrop-blur-md rounded-full shadow-2xl">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] animate-ping"></span>
            <span>Curated Luxury Fragrances</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F5F2ED] mb-6 leading-[1.05]">
            FIND YOUR <span className="amber-gradient-text italic font-normal">SIGNATURE.</span>
          </h1>

          {/* Subhead */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#A1A1AA] max-w-2xl mx-auto mb-10 leading-relaxed tracking-wide">
            Explore distinctive fragrances selected around your tastes — delivered monthly in an 8 mL travel atomizer designed for true discovery before committing to a full bottle.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
            <button
              onClick={onOpenQuiz}
              className="w-full sm:w-auto py-4 px-8 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-[0.25em] hover:bg-[#F5F2ED] transition-all duration-300 shadow-2xl flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
              <span>Discover Your Scent</span>
            </button>

            <button
              onClick={() => {
                setActivePage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto py-4 px-8 bg-[#0d0d0e]/80 border border-[#2A2A2A] text-[#F5F2ED] font-sans text-xs uppercase tracking-[0.25em] hover:border-[#F27D26] hover:text-[#F27D26] transition-all duration-300 backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Shop The Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* D. HOW IT WORKS */}
      <section className="py-20 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
              The Discovery Ritual
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2ED] tracking-tight">
              HOW SIGNATURE ONE WORKS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-8 rounded-sm relative group hover:border-[#F27D26]/50 transition-all">
              <span className="font-serif text-5xl font-bold amber-gradient-text opacity-70 block mb-4">
                01
              </span>
              <h3 className="font-serif text-xl font-bold text-[#F5F2ED] mb-2">
                Discover
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Take our interactive Scent Finder or browse our 10 curated luxury fragrances to define your olfactory profile.
              </p>
            </div>

            <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-8 rounded-sm relative group hover:border-[#F27D26]/50 transition-all">
              <span className="font-serif text-5xl font-bold amber-gradient-text opacity-70 block mb-4">
                02
              </span>
              <h3 className="font-serif text-xl font-bold text-[#F5F2ED] mb-2">
                Select
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Choose the fragrance you wish to experience next month ($19/mo). Swap, skip or pause your queue anytime.
              </p>
            </div>

            <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-8 rounded-sm relative group hover:border-[#F27D26]/50 transition-all">
              <span className="font-serif text-5xl font-bold amber-gradient-text opacity-70 block mb-4">
                03
              </span>
              <h3 className="font-serif text-xl font-bold text-[#F5F2ED] mb-2">
                Experience
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                Receive your 8 mL travel atomizer in a sleek metallic chrome protective case (~120 sprays). Upgrade to 50 mL anytime at 20% off.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E. FEATURED FRAGRANCES */}
      <section className="py-20 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
                Curated Selection
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2ED] tracking-tight">
                FEATURED FRAGRANCES
              </h2>
            </div>

            <button
              onClick={() => {
                setActivePage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-sans text-xs uppercase tracking-widest text-[#A1A1AA] hover:text-[#F27D26] flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>View All 10 Fragrances</span>
              <ArrowRight className="w-4 h-4 text-[#F27D26]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFragrances.map((fragrance) => (
              <ProductCard
                key={fragrance.id}
                fragrance={fragrance}
                onSelectProduct={onSelectProduct}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(fragrance.id)}
                setActivePage={setActivePage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. SHOP BY SCENT FAMILY (Ivory Section for Visual Rhythm) */}
      <section className="py-20 ivory-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-neutral-600 block mb-2 font-semibold">
              Olfactory Categorization
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              EXPLORE BY SCENT FAMILY
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { name: 'Woody', family: 'Woody Amber', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600' },
              { name: 'Fresh', family: 'Woody Fresh', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600' },
              { name: 'Amber', family: 'Amber Spicy', image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=600' },
              { name: 'Citrus', family: 'Citrus Aromatic', image: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&q=80&w=600' },
              { name: 'Floral', family: 'Floral Woody', image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&q=80&w=600' },
              { name: 'Spicy', family: 'Warm & Spicy', image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=600' }
            ].map((fam) => (
              <div
                key={fam.name}
                onClick={() => {
                  setActivePage('collections');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group relative h-48 bg-neutral-900 overflow-hidden cursor-pointer shadow-md rounded-xs border border-neutral-300"
              >
                <img
                  src={fam.image}
                  alt={fam.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="font-serif text-lg font-bold text-white block">
                    {fam.name}
                  </span>
                  <span className="font-sans text-[10px] text-neutral-300 uppercase tracking-widest">
                    Explore
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. SUBSCRIPTION VALUE PROPOSITION */}
      <section className="py-20 bg-[#050505] border-y border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] font-semibold block">
                Why Discovery Matters
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2ED] leading-tight">
                Fragrance Should Be Experienced — Not Guessed From A Bottle.
              </h2>
              <p className="font-sans text-sm text-[#A1A1AA] leading-relaxed">
                Blind-buying full-size $200+ fragrance bottles often ends in disappointment when notes react with skin chemistry. Signature One allows you to experience authentic luxury formulation in a generous 8 mL travel atomizer (~120 sprays) over 30 full days before deciding if it deserves a permanent spot in your collection.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F27D26] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#F5F2ED]">Full Month Supply</h4>
                    <p className="font-sans text-xs text-[#A1A1AA]">120 sprays per 8 mL canister</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F27D26] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#F5F2ED]">Metallic Chrome Case</h4>
                    <p className="font-sans text-xs text-[#A1A1AA]">Protective, shatterproof travel case</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F27D26] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#F5F2ED]">Zero Commitment</h4>
                    <p className="font-sans text-xs text-[#A1A1AA]">Swap, skip, pause or cancel anytime</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F27D26] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#F5F2ED]">20% Off Full Bottles</h4>
                    <p className="font-sans text-xs text-[#A1A1AA]">Member discounts on 50 mL upgrades</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => {
                    setActivePage('subscription');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="py-4 px-8 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-[0.25em] hover:bg-[#F5F2ED] transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Subscription Plans ($19/mo)</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] bg-[#0d0d0e] border border-[#2A2A2A] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=1000"
                  alt="Signature One Packaging"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#050505]/90 backdrop-blur-md border border-[#2A2A2A]">
                  <BrandLogo variant="monogram" size="sm" className="mb-2" />
                  <p className="font-serif text-lg text-[#F5F2ED] font-medium">
                    Signature One Case & 8 mL Atomizer
                  </p>
                  <p className="font-sans text-xs text-[#A1A1AA]">
                    Sleek, pocket-sized brushed metallic chrome casing engineered for effortless daily carry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. BEST SELLERS */}
      <section className="py-20 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
              Most Requested
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2ED] tracking-tight">
              THE BEST SELLERS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.map((fragrance) => (
              <ProductCard
                key={fragrance.id}
                fragrance={fragrance}
                onSelectProduct={onSelectProduct}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(fragrance.id)}
                setActivePage={setActivePage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* I. SCENT FINDER BANNER CTA */}
      <section className="py-20 bg-[#0d0d0e] border-b border-[#2A2A2A] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
          <Sparkles className="w-8 h-8 text-[#F27D26] mx-auto animate-bounce" />
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2ED]">
            WHAT SHOULD YOU WEAR NEXT?
          </h2>
          <p className="font-sans text-sm text-[#A1A1AA] max-w-xl mx-auto">
            Answer 4 quick questions about your olfactory tastes, preferred occasions, and mood to unlock your 3 personalized fragrance recommendations.
          </p>
          <button
            onClick={onOpenQuiz}
            className="py-4 px-8 bg-[#F27D26] text-black font-sans font-semibold text-xs uppercase tracking-[0.25em] hover:bg-[#F5F2ED] transition-colors cursor-pointer inline-flex items-center gap-2 shadow-2xl"
          >
            <span>Start Scent Preference Quiz</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>
      </section>

      {/* J. BRAND STORY */}
      <section className="py-24 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <BrandLogo variant="monogram" size="md" className="mx-auto" />
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#A1A1AA] block font-semibold">
            Our Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5F2ED] leading-tight">
            “Fragrance is personal. Finding it should be too.”
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Signature One was founded on a singular conviction: luxury perfumery should be explored with freedom, curiosity, and personal experience. Based in Longview, Texas, we curate world-class fragrance formulations and present them in a format designed for modern discovery.
          </p>
        </div>
      </section>

      {/* L. SUBSCRIPTION PLANS SUMMARY */}
      <section className="py-20 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
              Flexible Discovery Membership
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2ED] tracking-tight">
              CHOOSE YOUR SUBSCRIPTION PLAN
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`p-8 bg-[#0d0d0e] border flex flex-col justify-between transition-all rounded-xs relative ${
                  plan.isPopular ? 'border-[#F27D26] shadow-2xl scale-105' : 'border-[#2A2A2A] hover:border-[#F27D26]/50'
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F27D26] text-black font-sans font-bold text-[10px] uppercase tracking-widest px-3 py-1">
                    Most Popular Choice
                  </span>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#F5F2ED] mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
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
                    setActivePage('subscription');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full py-3.5 font-sans font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                    plan.isPopular ? 'bg-[#F27D26] text-black hover:bg-[#F5F2ED]' : 'bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] hover:bg-[#F27D26] hover:text-black hover:border-[#F27D26]'
                  }`}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* N. CUSTOMER REVIEWS */}
      <section className="py-20 bg-[#050505] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
              Verified Feedback
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F2ED] tracking-tight">
              WHAT OUR MEMBERS SAY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((rev) => (
              <div key={rev.id} className="p-6 bg-[#0d0d0e] border border-[#2A2A2A] rounded-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-[#F27D26] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F27D26]" />
                    ))}
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#F5F2ED] mb-2">&quot;{rev.title}&quot;</h4>
                  <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed mb-4">
                    {rev.comment}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#2A2A2A] flex justify-between items-center text-[11px] text-[#A1A1AA]">
                  <span className="font-bold text-[#F5F2ED]">{rev.authorName} ({rev.location})</span>
                  <span className="text-[#F27D26]">Verified Member</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O. FAQ PREVIEW */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] block mb-2 font-semibold">
              Common Questions
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#F5F2ED]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.slice(0, 4).map((faq, idx) => (
              <div key={idx} className="p-6 bg-[#0d0d0e] border border-[#2A2A2A] rounded-xs">
                <h3 className="font-serif text-lg font-bold text-[#F5F2ED] mb-2">
                  {faq.question}
                </h3>
                <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => {
                setActivePage('faq');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-sans text-xs uppercase tracking-widest text-[#A1A1AA] hover:text-[#F27D26] underline underline-offset-4 cursor-pointer"
            >
              View All Frequently Asked Questions →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
