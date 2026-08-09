import React, { useState } from 'react';
import { FAQS } from '../data/faqs';
import { Search, ChevronDown, HelpCircle } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openCategory, setOpenCategory] = useState<string>('all');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'subscription', name: 'Subscription & Queue' },
    { id: 'fragrances', name: 'Fragrances & Cases' },
    { id: 'shipping', name: 'Shipping & Delivery' }
  ];

  const filtered = FAQS.filter((faq) => {
    if (openCategory !== 'all' && faq.category !== openCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F2ED] py-16 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner */}
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#A1A1AA] block font-semibold">
            Help Center
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#F5F2ED] tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="font-sans text-sm text-[#A1A1AA] max-w-xl mx-auto">
            Everything you need to know about the Signature One discovery membership, fragrance formats, and delivery terms.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search questions (e.g., sprays, skip, full bottle, shipping)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0d0d0e] border border-[#2A2A2A] text-[#F5F2ED] placeholder-[#A1A1AA] pl-11 pr-4 py-3.5 text-xs font-sans focus:outline-none focus:border-[#F27D26] shadow-xl"
          />
          <Search className="w-4 h-4 text-[#A1A1AA] absolute left-4 top-4" />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 border-b border-[#2A2A2A]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setOpenCategory(cat.id)}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-widest cursor-pointer rounded-xs transition-all ${
                openCategory === cat.id
                  ? 'bg-[#F27D26] text-black font-semibold'
                  : 'bg-[#0d0d0e] text-[#A1A1AA] border border-[#2A2A2A] hover:text-[#F5F2ED] hover:border-[#F27D26]/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <p className="text-center text-[#A1A1AA] py-10 font-sans text-xs">
              No matching questions found for &quot;{searchQuery}&quot;. Please contact support.
            </p>
          ) : (
            filtered.map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#0d0d0e] border border-[#2A2A2A] rounded-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-[#050505]"
                >
                  <span className="font-serif text-lg font-bold text-[#F5F2ED]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A1A1AA] transition-transform ${
                      expandedIndex === idx ? 'rotate-180 text-[#F27D26]' : ''
                    }`}
                  />
                </button>

                {expandedIndex === idx && (
                  <div className="px-6 pb-6 font-sans text-xs text-[#A1A1AA] leading-relaxed border-t border-[#2A2A2A] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
