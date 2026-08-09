import React, { useState } from 'react';
import { REVIEWS } from '../data/reviews';
import { Review, PageView } from '../types';
import { Star, MessageSquarePlus, CheckCircle2 } from 'lucide-react';

interface ReviewsPageProps {
  setActivePage: (page: PageView) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = () => {
  const [ratingFilter, setRatingFilter] = useState<number>(0);

  const filtered = ratingFilter === 0
    ? REVIEWS
    : REVIEWS.filter((r) => r.rating === ratingFilter);

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-neutral-400 block font-semibold">
            Member Testimonials
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            VERIFIED REVIEWS
          </h1>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed">
            Read genuine feedback from fragrance members across the United States exploring our 10 curated luxury scents.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400 uppercase tracking-widest font-sans">Filter Rating:</span>
            {[0, 5, 4].map((r) => (
              <button
                key={r}
                onClick={() => setRatingFilter(r)}
                className={`px-3 py-1 text-xs font-sans uppercase tracking-wider rounded-xs cursor-pointer border ${
                  ratingFilter === r
                    ? 'bg-white text-black font-semibold border-white'
                    : 'bg-neutral-900 text-neutral-400 border-white/10 hover:text-white'
                }`}
              >
                {r === 0 ? 'All Ratings' : `${r} Stars`}
              </button>
            ))}
          </div>

          <span className="text-xs text-neutral-400 font-sans">
            Showing {filtered.length} verified reviews
          </span>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((rev) => (
            <div key={rev.id} className="p-6 bg-neutral-950 border border-white/10 rounded-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] text-neutral-500 font-sans">{rev.date}</span>
              </div>

              <h3 className="font-serif text-lg font-bold text-white">&quot;{rev.title}&quot;</h3>

              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                {rev.comment}
              </p>

              <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[11px] font-sans">
                <span className="font-bold text-white">{rev.authorName} ({rev.location})</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified Member
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
