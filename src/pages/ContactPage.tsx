import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-16 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Banner */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="font-cinzel text-xs uppercase tracking-[0.35em] text-neutral-400 block font-semibold">
            Concierge Support
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white tracking-tight">
            CONTACT SIGNATURE ONE
          </h1>
          <p className="font-sans text-sm text-neutral-300 leading-relaxed">
            Our Longview, Texas fragrance team is available to assist with scent selection, subscription adjustments, or order inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details Column (5 Cols) */}
          <div className="lg:col-span-5 bg-neutral-950 border border-white/10 p-8 rounded-xs space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-6">
                Client Support
              </h3>

              <div className="space-y-6 font-sans text-xs">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block uppercase tracking-wider mb-0.5">Headquarters & Studio</strong>
                    <p className="text-neutral-400 leading-relaxed">
                      Signature One Luxury Perfumery<br />
                      Longview, TX 75603
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block uppercase tracking-wider mb-0.5">Direct Line</strong>
                    <a href="tel:+17077279826" className="text-neutral-300 hover:text-white transition-colors">
                      +1 (707) 727-9826
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block uppercase tracking-wider mb-0.5">Concierge Email</strong>
                    <a href="mailto:support@signatureone.com" className="text-neutral-300 hover:text-white transition-colors">
                      support@signatureone.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block uppercase tracking-wider mb-0.5">Operating Hours</strong>
                    <p className="text-neutral-400">
                      Monday – Friday: 9:00 AM – 6:00 PM CST
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column (7 Cols) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-white/20 p-8 rounded-xs shadow-2xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Message Delivered</h3>
                <p className="font-sans text-xs text-neutral-300 max-w-md mx-auto">
                  Thank you, {name}. Our client concierge team in Longview, TX will review your inquiry and respond within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="py-2.5 px-6 bg-neutral-900 border border-white/20 text-white font-sans text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                <h3 className="font-serif text-2xl font-bold text-white mb-4">
                  Send A Message
                </h3>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-widest mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Julian Sterling"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-widest mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. julian@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-widest mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Subscription Queue Inquiry"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 uppercase tracking-widest mb-1">Message</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="How may our concierge team assist you today?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/20 text-white p-3 focus:outline-none focus:border-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black font-sans font-bold text-xs uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message To Concierge</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
