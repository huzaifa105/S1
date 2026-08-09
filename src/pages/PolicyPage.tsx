import React, { useState } from 'react';

interface PolicyPageProps {
  initialPolicy?: 'privacy' | 'terms' | 'shipping' | 'returns' | 'subscription';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ initialPolicy = 'privacy' }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'shipping' | 'returns' | 'subscription'>(initialPolicy);

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner */}
        <div className="text-center space-y-4">
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-neutral-400 block font-semibold">
            Legal & Governance
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight">
            POLICIES & DISCLOSURES
          </h1>
        </div>

        {/* Policy Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 border-b border-white/10">
          {[
            { id: 'privacy', label: 'Privacy Policy' },
            { id: 'terms', label: 'Terms of Service' },
            { id: 'shipping', label: 'Shipping Policy' },
            { id: 'returns', label: 'Returns & Guarantee' },
            { id: 'subscription', label: 'Subscription Terms' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-widest cursor-pointer whitespace-nowrap rounded-xs transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-black font-semibold'
                  : 'bg-neutral-950 text-neutral-400 border border-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Policy Content Body */}
        <div className="bg-neutral-950 border border-white/10 p-8 sm:p-12 rounded-xs font-sans text-xs text-neutral-300 leading-relaxed space-y-6">
          {activeTab === 'privacy' && (
            <>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Privacy Policy</h2>
              <p>Last updated: August 2026</p>
              <p>
                Signature One Luxury Perfumery (&quot;Signature One&quot;, &quot;we&quot;, &quot;us&quot;) respects the privacy of our website visitors and members. This Privacy Policy discloses how we collect, use, and protect personal information gathered through our website and subscription platform based in Longview, Texas 75603.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">1. Information We Collect</h3>
              <p>
                We collect personal information necessary to process orders and manage subscription queues, including your name, shipping address, billing address, email address, phone number, and fragrance preferences.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">2. Data Usage & Security</h3>
              <p>
                We use payment encryption protocols (256-bit SSL/TLS). Your credit card information is never stored directly on our servers. We never sell or rent your personal information to third parties.
              </p>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Terms of Service</h2>
              <p>
                By accessing or purchasing from Signature One, you agree to comply with and be bound by the following terms and conditions.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">1. Account Security</h3>
              <p>
                Members are responsible for maintaining the confidentiality of their account credentials and subscription queue settings.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">2. Product Authenticity</h3>
              <p>
                All Signature One formulations are genuine luxury compositions prepared in accordance with IFRA (International Fragrance Association) safety standards.
              </p>
            </>
          )}

          {activeTab === 'shipping' && (
            <>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Shipping Policy</h2>
              <p>
                Every monthly 8 mL subscription shipment and 50 mL full-bottle purchase includes complimentary standard US shipping.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">Dispatch & Delivery Times</h3>
              <p>
                Orders dispatch within 1–2 business days from our studio in Longview, TX 75603. Standard delivery typically takes 2–5 business days nationwide.
              </p>
            </>
          )}

          {activeTab === 'returns' && (
            <>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Returns & Guarantee Policy</h2>
              <p>
                We stand behind our olfactory compositions with our Scent Guarantee.
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">30-Day Guarantee</h3>
              <p>
                Unopened 50 mL full-size bottles may be returned within 30 days of delivery for a full refund. Monthly 8 mL discovery sprays are non-returnable once opened due to hygiene standards, but members may request a fragrance swap credit if dissatisfied.
              </p>
            </>
          )}

          {activeTab === 'subscription' && (
            <>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Subscription Terms</h2>
              <p>
                The Signature One subscription is a flexible, month-to-month membership ($19/month).
              </p>
              <h3 className="font-serif text-lg font-bold text-white pt-2">Queue Lock & Billing</h3>
              <p>
                Your selected fragrance queue locks on the 28th of each month. Billing occurs automatically on the 1st of each month. You may skip a month, pause, or cancel anytime prior to the lock date with zero penalty.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
