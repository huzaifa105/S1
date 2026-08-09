import React, { useState } from 'react';
import { Fragrance, PageView, Review } from '../types';
import { FRAGRANCES } from '../data/products';
import { REVIEWS } from '../data/reviews';
import {
  Star,
  Heart,
  Plus,
  Minus,
  Check,
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  MessageSquarePlus,
  X
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  fragrance: Fragrance;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  isWishlisted: boolean;
  onSelectProduct: (fragrance: Fragrance) => void;
  onQuickView: (fragrance: Fragrance) => void;
  setActivePage: (page: PageView) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  fragrance,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct,
  onQuickView,
  setActivePage
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(fragrance.image);
  const [purchaseType, setPurchaseType] = useState<'subscription' | 'one-time'>('subscription');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);
  const [writeReviewOpen, setWriteReviewOpen] = useState<boolean>(false);

  // Custom review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [productReviews, setProductReviews] = useState<Review[]>(
    REVIEWS.filter((r) => r.fragranceId === fragrance.id)
  );

  const images = [fragrance.image, fragrance.secondaryImage, fragrance.lifestyleImage];
  const related = FRAGRANCES.filter((f) => f.id !== fragrance.id).slice(0, 4);

  const handleAddToCartClick = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(fragrance, purchaseType);
    }
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      fragranceId: fragrance.id,
      authorName: reviewAuthor || 'Anonymous Member',
      verifiedBuyer: true,
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment,
      date: new Date().toISOString().split('T')[0],
      location: 'Longview, TX'
    };
    setProductReviews([newRev, ...productReviews]);
    setWriteReviewOpen(false);
    setReviewTitle('');
    setReviewComment('');
    alert('Thank you! Your verified review has been published.');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-sans text-[#A1A1AA] mb-8 uppercase tracking-widest">
          <button onClick={() => setActivePage('home')} className="hover:text-[#F27D26] cursor-pointer">
            Home
          </button>
          <span>/</span>
          <button onClick={() => setActivePage('shop')} className="hover:text-[#F27D26] cursor-pointer">
            Shop
          </button>
          <span>/</span>
          <span className="text-[#F5F2ED] font-semibold">{fragrance.name}</span>
        </div>

        {/* ABOVE THE FOLD SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left: Gallery (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 justify-center md:justify-start">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-20 border rounded-xs overflow-hidden transition-all cursor-pointer ${
                    selectedImage === img ? 'border-[#F27D26] opacity-100 scale-105' : 'border-[#2A2A2A] opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image View */}
            <div className="relative flex-1 aspect-[4/5] bg-[#0d0d0e] border border-[#2A2A2A] overflow-hidden rounded-xs shadow-2xl">
              <img
                src={selectedImage}
                alt={fragrance.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#050505]/90 backdrop-blur-md px-3 py-1 border border-[#2A2A2A] text-[10px] font-sans font-semibold uppercase tracking-widest text-[#F27D26]">
                {fragrance.family}
              </div>
            </div>
          </div>

          {/* Right: Purchasing Controls (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-[#F27D26]">
                  <Star className="w-4 h-4 fill-[#F27D26]" />
                  <span className="font-sans text-sm font-bold text-[#F5F2ED]">{fragrance.rating.toFixed(1)}</span>
                  <span className="font-sans text-xs text-[#A1A1AA]">({productReviews.length + fragrance.reviewCount} reviews)</span>
                </div>

                <button
                  onClick={() => onToggleWishlist(fragrance.id)}
                  className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#F27D26] transition-colors cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#F27D26] text-[#F27D26]' : ''}`} />
                  <span>{isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
                </button>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F2ED] mb-2">
                {fragrance.name}
              </h1>

              <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#A1A1AA] mb-4 font-medium">
                {fragrance.profile}
              </p>

              <p className="font-sans text-sm text-[#A1A1AA] leading-relaxed mb-6">
                {fragrance.shortDescription}
              </p>

              {/* Purchase Options Selector */}
              <div className="space-y-3 mb-6">
                {/* Subscription Card */}
                <label
                  onClick={() => setPurchaseType('subscription')}
                  className={`flex items-start justify-between p-4 border rounded-xs cursor-pointer transition-all ${
                    purchaseType === 'subscription'
                      ? 'border-[#F27D26] bg-[#0d0d0e] shadow-xl'
                      : 'border-[#2A2A2A] bg-[#050505] hover:border-[#2A2A2A]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center ${purchaseType === 'subscription' ? 'border-[#F27D26] bg-[#F27D26]' : 'border-[#2A2A2A]'}`}>
                      {purchaseType === 'subscription' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                    </div>
                    <div>
                      <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#F5F2ED] block">
                        Add To Monthly Subscription (8 mL)
                      </span>
                      <p className="font-sans text-[11px] text-[#A1A1AA] mt-1">
                        Includes sleek chrome case (~120 sprays). Flexible queue — swap or cancel anytime.
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-serif text-lg font-bold text-[#F5F2ED]">$19</span>
                    <span className="font-sans text-[10px] text-[#A1A1AA] block uppercase">/ month</span>
                  </div>
                </label>

                {/* Full Size Bottle Card */}
                <label
                  onClick={() => setPurchaseType('one-time')}
                  className={`flex items-start justify-between p-4 border rounded-xs cursor-pointer transition-all ${
                    purchaseType === 'one-time'
                      ? 'border-[#F27D26] bg-[#0d0d0e] shadow-xl'
                      : 'border-[#2A2A2A] bg-[#050505] hover:border-[#2A2A2A]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center ${purchaseType === 'one-time' ? 'border-[#F27D26] bg-[#F27D26]' : 'border-[#2A2A2A]'}`}>
                      {purchaseType === 'one-time' && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                    </div>
                    <div>
                      <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#F5F2ED] block">
                        Buy Full Size Bottle (50 mL)
                      </span>
                      <p className="font-sans text-[11px] text-[#A1A1AA] mt-1">
                        Hand-finished obsidian bottle in silver foil embossed luxury presentation box.
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-serif text-lg font-bold text-[#F5F2ED]">${fragrance.priceFullSize}</span>
                    <span className="font-sans text-[10px] text-[#A1A1AA] block uppercase">One-time</span>
                  </div>
                </label>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-sans text-xs text-[#A1A1AA] uppercase tracking-widest">Quantity:</span>
                <div className="flex items-center border border-[#2A2A2A] bg-[#0d0d0e]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-sans text-xs font-bold px-4 text-[#F5F2ED]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <button
                onClick={handleAddToCartClick}
                disabled={addedSuccess}
                className={`w-full py-4 font-sans font-semibold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                  addedSuccess
                    ? 'bg-[#F27D26] text-black'
                    : 'bg-[#F27D26] text-black hover:bg-[#F5F2ED]'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added To {purchaseType === 'subscription' ? 'Subscription Queue' : 'Cart'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>
                      {purchaseType === 'subscription'
                        ? `Add To Queue ($19/mo)`
                        : `Add To Cart ($${fragrance.priceFullSize * quantity})`}
                    </span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-6 text-[11px] text-[#A1A1AA] pt-2">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Free US Shipping</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>Scent Satisfaction Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DETAILED FRAGRANCES SPECIFICATIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-t border-[#2A2A2A]">
          {/* Left Column: Scent Story & Notes Pyramid */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] font-semibold block mb-2">
                THE SCENT STORY
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#F5F2ED] mb-4">
                Full Olfactory Composition
              </h3>
              <p className="font-sans text-sm text-[#A1A1AA] leading-relaxed">
                {fragrance.fullDescription}
              </p>
            </div>

            {/* Olfactory Notes Pyramid */}
            <div>
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] font-semibold block mb-4">
                THE NOTES PYRAMID
              </span>

              <div className="space-y-3 font-sans text-xs">
                <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-serif text-base font-bold text-[#F27D26] uppercase tracking-wider">Top Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.top.join(' • ')}</span>
                </div>

                <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-serif text-base font-bold text-[#F27D26] uppercase tracking-wider">Heart Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.heart.join(' • ')}</span>
                </div>

                <div className="bg-[#0d0d0e] border border-[#2A2A2A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-serif text-base font-bold text-[#F27D26] uppercase tracking-wider">Base Notes</span>
                  <span className="text-[#F5F2ED] font-medium">{fragrance.notes.base.join(' • ')}</span>
                </div>
              </div>
            </div>

            {/* Highlights list */}
            <div>
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] font-semibold block mb-3">
                CRAFT HIGHLIGHTS
              </span>
              <ul className="space-y-2 text-xs font-sans text-[#A1A1AA]">
                {fragrance.highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#F27D26]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Character Meters */}
          <div className="lg:col-span-5 bg-[#0d0d0e] border border-[#2A2A2A] p-6 sm:p-8 space-y-6 rounded-xs">
            <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#A1A1AA] font-semibold block">
              SCENT PROFILE METRICS
            </span>

            <div className="space-y-5 font-sans text-xs">
              <div>
                <div className="flex justify-between text-[#A1A1AA] mb-1">
                  <span>Freshness</span>
                  <span className="text-[#F5F2ED] font-bold">{fragrance.character.freshness} / 10</span>
                </div>
                <div className="w-full bg-[#050505] h-1.5 border border-[#2A2A2A] rounded-full overflow-hidden">
                  <div className="bg-[#F27D26] h-full" style={{ width: `${fragrance.character.freshness * 10}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#A1A1AA] mb-1">
                  <span>Warmth & Spice</span>
                  <span className="text-[#F5F2ED] font-bold">{fragrance.character.warmth} / 10</span>
                </div>
                <div className="w-full bg-[#050505] h-1.5 border border-[#2A2A2A] rounded-full overflow-hidden">
                  <div className="bg-[#F27D26] h-full" style={{ width: `${fragrance.character.warmth * 10}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#A1A1AA] mb-1">
                  <span>Intensity & Sillage</span>
                  <span className="text-[#F5F2ED] font-bold">{fragrance.character.intensity} / 10</span>
                </div>
                <div className="w-full bg-[#050505] h-1.5 border border-[#2A2A2A] rounded-full overflow-hidden">
                  <div className="bg-[#F27D26] h-full" style={{ width: `${fragrance.character.intensity * 10}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[#A1A1AA] mb-1">
                  <span>Day ↔ Night Balance</span>
                  <span className="text-[#F5F2ED] font-bold">
                    {fragrance.character.dayVsNight > 6 ? 'Evening Focused' : fragrance.character.dayVsNight < 4 ? 'Daytime Clean' : 'Versatile Day to Night'}
                  </span>
                </div>
                <div className="w-full bg-[#050505] h-1.5 border border-[#2A2A2A] rounded-full overflow-hidden">
                  <div className="bg-[#F27D26] h-full" style={{ width: `${fragrance.character.dayVsNight * 10}%` }}></div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2A2A]">
              <span className="font-cinzel text-xs text-[#A1A1AA] uppercase tracking-widest block mb-2 font-semibold">
                RECOMMENDED OCCASIONS
              </span>
              <div className="flex flex-wrap gap-1.5">
                {fragrance.recommendedFor.map((rec, idx) => (
                  <span key={idx} className="bg-[#050505] border border-[#2A2A2A] text-[#A1A1AA] text-[11px] px-2.5 py-1 rounded-xs">
                    {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CUSTOMER REVIEWS SECTION */}
        <div className="py-16 border-t border-[#2A2A2A]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#F5F2ED]">
                Member Reviews
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA]">
                Verified reviews for {fragrance.name}
              </p>
            </div>

            <button
              onClick={() => setWriteReviewOpen(true)}
              className="py-2.5 px-5 bg-[#0d0d0e] border border-[#2A2A2A] text-[#F5F2ED] font-sans text-xs uppercase tracking-widest hover:border-[#F27D26] hover:text-[#F27D26] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#F27D26]" />
              <span>Write A Review</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productReviews.length === 0 ? (
              <p className="text-[#A1A1AA] font-sans text-xs italic">Be the first to review {fragrance.name}.</p>
            ) : (
              productReviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-[#0d0d0e] border border-[#2A2A2A] rounded-xs">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center text-[#F27D26]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#F27D26]" />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#A1A1AA]">{rev.date}</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#F5F2ED] mb-2">&quot;{rev.title}&quot;</h4>
                  <p className="font-sans text-xs text-[#A1A1AA] leading-relaxed mb-4">
                    {rev.comment}
                  </p>
                  <div className="text-[11px] text-[#A1A1AA] flex justify-between">
                    <span className="font-bold text-[#F5F2ED]">{rev.authorName}</span>
                    <span className="text-[#F27D26]">Verified Buyer</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RELATED RECOMMENDATIONS */}
        <div className="py-16 border-t border-[#2A2A2A]">
          <h3 className="font-serif text-2xl font-bold text-[#F5F2ED] mb-8 text-center">
            YOU MAY ALSO ENJOY
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((f) => (
              <ProductCard
                key={f.id}
                fragrance={f}
                onSelectProduct={onSelectProduct}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={isWishlisted}
                setActivePage={setActivePage}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Write Review Modal */}
      {writeReviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-[#0d0d0e] border border-[#2A2A2A] p-6 shadow-2xl rounded-xs text-[#F5F2ED]">
            <button
              onClick={() => setWriteReviewOpen(false)}
              className="absolute top-4 right-4 text-[#A1A1AA] hover:text-[#F5F2ED] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#F5F2ED] mb-4">
              Write A Verified Review
            </h3>

            <form onSubmit={handleReviewSubmit} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Julian M."
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-2.5 focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div>
                <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Rating</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-2.5 focus:outline-none focus:border-[#F27D26] uppercase"
                >
                  <option value={5}>5 Stars — Exceptional</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Average</option>
                </select>
              </div>

              <div>
                <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Headline / Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Incredible longevity and amber depth"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-2.5 focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div>
                <label className="block text-[#A1A1AA] uppercase tracking-widest mb-1">Review Comments</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your olfactory experience, projection notes, and overall impression..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] p-2.5 focus:outline-none focus:border-[#F27D26]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#F27D26] text-black font-sans font-semibold uppercase tracking-widest hover:bg-[#F5F2ED] transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
