import { useState } from 'react';
import { MessageCircle, Phone, Send, Sparkles, ShieldCheck, Lock, Globe, Award, X } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import { CONTACT, POLICY_DOCS, buildWhatsAppUrl } from '../data/astroData';
import { supabase } from '../lib/supabase';

const TOPICS = [
  'Live Kundali Reading',
  'Prashna Kundali',
  'Tarot Card Reading',
  'Reiki Energy Healing',
  'Energy Crystal Healing',
  'Marriage and Kundali Milan',
  'Career Finance Guidance',
  'Love and Compatibility',
  'Vedic and Lo Shu Compatibility',
  'Aura Assessment and Dousing',
  'Tantra, Mantra and Ratna',
  'Vastu Paintings / Remedies',
];

export default function BookingAndFooter() {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [slotDate, setSlotDate] = useState('');
  const [slotTime, setSlotTime] = useState('Morning (10 AM – 1 PM)');
  const [question, setQuestion] = useState('');
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (supabase) {
        await supabase.from('enquiries').insert({
          type: 'consultation',
          name: fullName || 'Guest',
          topic,
          details: { dob, birthTime, birthPlace, slotDate, slotTime, question },
        });
      }
    } catch {
      // Proceed to WhatsApp
    }
    const lines = [
      `Namaste Pt. Ashish Bhardwaj (${CONTACT.brand})!`,
      `I want to book a consultation for: *${topic}*`,
      `Name: ${fullName || 'Not provided'}`,
      slotDate ? `Preferred Slot: ${slotDate} (${slotTime})` : `Preferred Slot: ${slotTime}`,
      dob ? `Date of Birth: ${dob}` : '',
      birthTime ? `Birth Time: ${birthTime}` : '',
      birthPlace ? `Birth Place: ${birthPlace}` : '',
      question ? `Query: ${question}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(lines), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* Consultation Booking Section */}
      <section
        id="book"
        className="py-16 sm:py-24 bg-gradient-to-br from-[#140D09] via-[#090605] to-[#090605] text-white"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-md border border-[#FDE68A]/25 rounded-3xl p-7 sm:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FDE68A] bg-[#FFB35C]/15 px-4 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-[#FFB35C]" />
                Direct WhatsApp Booking
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Book Your <span className="gold-gradient-text">LIVE Kundali Reading</span>
              </h2>
              <p className="text-[#F3E8D6]/85 text-sm sm:text-base">
                Share your birth details below to open a pre-filled WhatsApp request
                directly with {CONTACT.panditName} ({CONTACT.phoneDisplay}).
              </p>
            </div>

            <form onSubmit={handleBook} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white placeholder:text-slate-300/70 focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Consultation Area
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#160509]/90 border border-[#FFB35C]/30 text-white focus:outline-none focus:border-[#FFB35C]"
                >
                  {TOPICS.map((item) => (
                    <option key={item} value={item} className="bg-[#24070D]">
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#160509]/80 border border-[#FFB35C]/30 text-white focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Birth Time (if known)
                </label>
                <input
                  type="text"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  placeholder="e.g. 07:45 AM"
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white placeholder:text-slate-300/70 focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Birth City / Place
                </label>
                <input
                  type="text"
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  placeholder="e.g. New Delhi, India"
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white placeholder:text-slate-300/70 focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Preferred Appointment Date
                </label>
                <input
                  type="date"
                  value={slotDate}
                  onChange={(e) => setSlotDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Preferred Time Slot
                </label>
                <select
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white focus:outline-none focus:border-[#FFB35C]"
                >
                  <option className="bg-[#0B1528]">Morning (10 AM – 1 PM)</option>
                  <option className="bg-[#0B1528]">Afternoon (2 PM – 5 PM)</option>
                  <option className="bg-[#0B1528]">Evening (6 PM – 9 PM)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Your Question or Vastu Enquiry
                </label>
                <textarea
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Briefly share your question regarding Marriage, Career, Love, Finance, or Vastu Paintings..."
                  className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/35 text-white placeholder:text-slate-300/70 focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-gradient-to-r from-[#FF9933] via-[#FFB35C] to-[#FF9933] text-[#24070D] font-bold text-base shadow-xl hover:brightness-105 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Details &amp; Book on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Blueprint Trust Strip */}
      <div className="bg-[#090605] text-[#FFF3C4] border-t border-[#FF9933]/30 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm font-semibold">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FFB35C]" />
            <span>100% Authentic Products</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-[#FFB35C]" />
            <span>Expert Vedic Guidance</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-[#FFB35C]" />
            <span>Secure UPI &amp; Card Payments</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Globe className="w-4 h-4 text-[#FFB35C]" />
            <span>India &amp; Worldwide Shipping</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#090605] text-[#F3E8D6]/85 border-t border-[#FF9933]/30 pt-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#090605] to-[#FF9933] flex items-center justify-center text-white font-hindi font-bold text-lg">
                  ॐ
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-[#FDE68A]">
                    {CONTACT.brand}
                  </div>
                  <div className="text-xs text-white/70">
                    {CONTACT.panditName} ({CONTACT.panditNameHindi})
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                {CONTACT.closingLine}
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-display font-bold text-[#FDE68A] uppercase tracking-wider text-xs mb-3">
                Quick Links
              </div>
              <a href="#services" className="block hover:text-[#FDE68A] transition-colors">
                LIVE Kundali &amp; Consultations
              </a>
              <a
                href="#vastu-remedies"
                className="block hover:text-[#FDE68A] transition-colors"
              >
                Vastu Paintings &amp; Remedies
              </a>
              <a
                href="#numerology-tool"
                className="block hover:text-[#FDE68A] transition-colors"
              >
                Free Numerology &amp; Lo Shu Grid
              </a>
              <a href="#about" className="block hover:text-[#FDE68A] transition-colors">
                About Pt. Ashish Bhardwaj
              </a>
              <a href="/admin" className="block text-[#FF9933] hover:text-[#FDE68A] font-semibold transition-colors">
                Admin Studio Login
              </a>
            </div>

            <div className="space-y-3 text-sm">
              <div className="font-display font-bold text-[#FDE68A] uppercase tracking-wider text-xs mb-3">
                Connect Directly
              </div>
              <a
                href={CONTACT.whatsappVastuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FDE68A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FFB35C]" />
                WhatsApp: {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FDE68A] transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#FFB35C]" />
                Instagram: {CONTACT.handle}
              </a>
              <a
                href={CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FDE68A] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4 text-[#FFB35C]" />
                YouTube: @astroaashish
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © {new Date().getFullYear()} {CONTACT.brand} • {CONTACT.panditName}. All
              rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {Object.entries(POLICY_DOCS).map(([key, doc]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePolicy(key)}
                  className="hover:text-[#FDE68A] underline underline-offset-4 cursor-pointer"
                >
                  {doc.title.replace('Frequently Asked Questions', 'FAQs')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Policy & FAQ Modal */}
      {activePolicy && POLICY_DOCS[activePolicy] && (
        <div
          onClick={() => setActivePolicy(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#140D09] text-white rounded-3xl p-7 shadow-2xl border-2 border-[#FF9933] space-y-4"
          >
            <button
              type="button"
              onClick={() => setActivePolicy(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#140D09] text-[#090605] hover:bg-[#090605] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#090605]">
              {POLICY_DOCS[activePolicy].title}
            </h3>
            <div className="space-y-2.5 text-sm text-zinc-300 leading-relaxed">
              {POLICY_DOCS[activePolicy].body.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Compact Floating WhatsApp Icon Button (Never Occludes Footer Links) */}
      <a
        href={CONTACT.whatsappVastuUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp Consultation (+91 99588 62033)"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#FF9933] hover:brightness-110 text-[#140D09] shadow-2xl ring-4 ring-[#FF9933]/25 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </>
  );
}
