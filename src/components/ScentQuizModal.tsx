import React, { useState } from 'react';
import { FRAGRANCES } from '../data/products';
import { Fragrance, PageView } from '../types';
import { X, Sparkles, Check, ArrowRight, RotateCcw, Heart, Plus } from 'lucide-react';

interface ScentQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => void;
  onToggleWishlist: (fragranceId: string) => void;
  wishlistIds: string[];
  onSelectProduct: (fragrance: Fragrance) => void;
}

export const ScentQuizModal: React.FC<ScentQuizModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onSelectProduct
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState({
    family: '',
    vibe: '',
    occasion: '',
    intensity: '',
    notes: [] as string[]
  });

  const questions = [
    {
      id: 'family',
      title: 'Which scent family appeals to you most?',
      subtitle: 'Select your core olfactory foundation',
      options: [
        { label: 'Woody & Earthy', value: 'Woody', desc: 'Cedarwood, vetiver, oakmoss, sandal' },
        { label: 'Fresh & Aquatic', value: 'Fresh', desc: 'Marine breeze, clean linen, citrus, sage' },
        { label: 'Warm & Spicy', value: 'Spicy', desc: 'Cardamom, tobacco, cinnamon, amber' },
        { label: 'Musk & Floral', value: 'Musk', desc: 'Skin musks, Tuscan iris, soft cashmeran' }
      ]
    },
    {
      id: 'vibe',
      title: 'What impression do you want to leave?',
      subtitle: 'Choose your desired aesthetic aura',
      options: [
        { label: 'Understated & Intimate', value: 'Intimate', desc: 'A subtle second skin for close encounters' },
        { label: 'Polished & Professional', value: 'Polished', desc: 'Clean, confident and memorable in any room' },
        { label: 'Magnetic & Nocturnal', value: 'Magnetic', desc: 'Rich, smoldering presence for evening allure' },
        { label: 'Radiant & Energizing', value: 'Radiant', desc: 'Bright, uplifting freshness that inspires' }
      ]
    },
    {
      id: 'occasion',
      title: 'When will you wear this fragrance primarily?',
      subtitle: 'Select your primary setting',
      options: [
        { label: 'Everyday Signature', value: 'Everyday', desc: 'Versatile performance for day to night' },
        { label: 'Evening & Night Out', value: 'Evening', desc: 'Dinner, lounge, and formal occasions' },
        { label: 'Work & Professional', value: 'Work', desc: 'Refined and respectful in office settings' },
        { label: 'Warm Weather & Escape', value: 'Summer', desc: 'Outdoors, travel, and warm sunshine' }
      ]
    },
    {
      id: 'intensity',
      title: 'Preferred projection and intensity?',
      subtitle: 'How close should your scent aura hover?',
      options: [
        { label: 'Intimate / Soft', value: 'Soft', desc: 'Discreet aura within arm reach' },
        { label: 'Balanced / Medium', value: 'Medium', desc: 'Optimal presence with 6-8 hour longevity' },
        { label: 'Commanding / Rich', value: 'Rich', desc: 'Maximum staying power and memorable sillage' }
      ]
    }
  ];

  const handleSelectOption = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length); // Results step
    }
  };

  // Algorithm to calculate top 3 fragrance recommendations based on quiz selections
  const getRecommendations = () => {
    return FRAGRANCES.map((frag) => {
      let score = 70; // baseline

      if (answers.family === 'Woody' && (frag.family.includes('Woody') || frag.notes.base.some(n => n.includes('Cedar')))) score += 20;
      if (answers.family === 'Fresh' && (frag.family.includes('Fresh') || frag.family.includes('Citrus') || frag.family.includes('Green'))) score += 20;
      if (answers.family === 'Spicy' && (frag.family.includes('Spicy') || frag.family.includes('Amber'))) score += 20;
      if (answers.family === 'Musk' && (frag.family.includes('Musk') || frag.family.includes('Floral'))) score += 20;

      if (answers.vibe === 'Magnetic' && frag.character.dayVsNight >= 7) score += 10;
      if (answers.vibe === 'Radiant' && frag.character.freshness >= 7) score += 10;
      if (answers.vibe === 'Intimate' && frag.character.intensity <= 6) score += 10;

      if (answers.intensity === 'Rich' && frag.character.intensity >= 8) score += 10;
      if (answers.intensity === 'Soft' && frag.character.intensity <= 5) score += 10;

      return { fragrance: frag, matchPercent: Math.min(score, 99) };
    }).sort((a, b) => b.matchPercent - a.matchPercent).slice(0, 3);
  };

  const recommendations = step === questions.length ? getRecommendations() : [];

  const handleReset = () => {
    setStep(0);
    setAnswers({ family: '', vibe: '', occasion: '', intensity: '', notes: [] });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#0d0d0e] border border-[#2A2A2A] p-6 md:p-10 shadow-2xl rounded-sm text-[#F5F2ED] max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#A1A1AA] hover:text-[#F5F2ED] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Quiz Progress Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#050505] border border-[#2A2A2A] text-xs font-sans uppercase tracking-widest text-[#A1A1AA] mb-3 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Signature Scent Finder</span>
          </div>

          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F5F2ED] mb-2">
            {step < questions.length ? 'Curate Your Olfactory Profile' : 'Your Custom Fragrance Matches'}
          </h2>

          {step < questions.length && (
            <div className="w-full bg-[#050505] h-1.5 rounded-full overflow-hidden mt-4 max-w-md mx-auto border border-[#2A2A2A]">
              <div
                className="bg-[#F27D26] h-full transition-all duration-300"
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          )}
        </div>

        {/* Question View */}
        {step < questions.length && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="font-serif text-xl text-[#F5F2ED] font-medium mb-1">
                {questions[step].title}
              </h3>
              <p className="font-sans text-xs text-[#A1A1AA]">
                {questions[step].subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {questions[step].options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSelectOption(questions[step].id, opt.value)}
                  className="p-4 bg-[#050505] border border-[#2A2A2A] hover:border-[#F27D26] text-left transition-all duration-200 hover:bg-[#0d0d0e] group cursor-pointer rounded-xs flex items-center justify-between"
                >
                  <div>
                    <span className="font-serif text-lg font-semibold text-[#F5F2ED] group-hover:text-[#F27D26] block mb-0.5">
                      {opt.label}
                    </span>
                    <span className="font-sans text-xs text-[#A1A1AA]">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#F27D26] transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>

            {step > 0 && (
              <div className="pt-4 flex justify-between items-center text-xs text-[#A1A1AA]">
                <button
                  onClick={() => setStep(step - 1)}
                  className="hover:text-[#F5F2ED] transition-colors cursor-pointer"
                >
                  ← Back
                </button>
                <span>Step {step + 1} of {questions.length}</span>
              </div>
            )}
          </div>
        )}

        {/* Results View */}
        {step === questions.length && (
          <div className="space-y-6">
            <p className="text-center font-sans text-xs text-[#A1A1AA] max-w-md mx-auto">
              Based on your preferences, our master perfumers recommend the following 3 signature fragrances for your subscription queue:
            </p>

            <div className="space-y-4">
              {recommendations.map(({ fragrance, matchPercent }) => {
                const isSaved = wishlistIds.includes(fragrance.id);
                return (
                  <div
                    key={fragrance.id}
                    className="p-4 bg-[#050505] border border-[#2A2A2A] flex flex-col sm:flex-row items-center gap-4 rounded-sm"
                  >
                    <img
                      src={fragrance.image}
                      alt={fragrance.name}
                      className="w-20 h-24 object-cover border border-[#2A2A2A] cursor-pointer"
                      onClick={() => {
                        onClose();
                        onSelectProduct(fragrance);
                      }}
                    />

                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                        <span className="font-sans text-[10px] bg-[#F27D26] text-black font-bold uppercase tracking-widest px-2 py-0.5">
                          {matchPercent}% Match
                        </span>
                        <span className="font-sans text-[10px] text-[#A1A1AA] uppercase tracking-widest">
                          {fragrance.family}
                        </span>
                      </div>

                      <h4
                        onClick={() => {
                          onClose();
                          onSelectProduct(fragrance);
                        }}
                        className="font-serif text-lg font-bold text-[#F5F2ED] hover:text-[#F27D26] cursor-pointer"
                      >
                        {fragrance.name}
                      </h4>

                      <p className="font-sans text-xs text-[#A1A1AA] line-clamp-1 mb-2">
                        {fragrance.profile} — Top notes of {fragrance.notes.top.join(', ')}.
                      </p>

                      <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
                        <button
                          onClick={() => {
                            onAddToCart(fragrance, 'subscription');
                            onClose();
                          }}
                          className="py-1.5 px-3 bg-[#F27D26] text-black font-sans font-semibold text-[10px] uppercase tracking-wider hover:bg-[#F5F2ED] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3 text-black" />
                          <span>Add to 8mL Queue ($19/mo)</span>
                        </button>

                        <button
                          onClick={() => onToggleWishlist(fragrance.id)}
                          className="p-1.5 bg-[#0d0d0e] text-[#A1A1AA] hover:text-[#F5F2ED] transition-colors cursor-pointer border border-[#2A2A2A]"
                          title="Save to Wishlist"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#F27D26] text-[#F27D26]' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
              <button
                onClick={handleReset}
                className="font-sans text-xs text-[#A1A1AA] hover:text-[#F5F2ED] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={onClose}
                className="py-2.5 px-6 bg-[#050505] border border-[#2A2A2A] text-[#F5F2ED] font-sans text-xs font-semibold uppercase tracking-widest hover:border-[#F27D26] hover:text-[#F27D26] transition-colors cursor-pointer"
              >
                Close Scent Finder
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
