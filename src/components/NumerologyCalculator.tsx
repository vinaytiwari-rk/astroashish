import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Sparkles,
  MessageCircle,
  RotateCcw,
  HeartHandshake,
  Layers,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/astroData';

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const PLANET_INFO: Record<
  number,
  { planet: string; traits: string; luckyColor: string; luckyDay: string }
> = {
  1: { planet: 'Sun (Surya)', traits: 'Natural leadership, authority, clarity, and independent ambition.', luckyColor: 'Saffron, Gold & Copper', luckyDay: 'Sunday' },
  2: { planet: 'Moon (Chandra)', traits: 'Intuitive empathy, diplomacy, creativity, and emotional depth.', luckyColor: 'Pearl White & Cream', luckyDay: 'Monday' },
  3: { planet: 'Jupiter (Guru)', traits: 'Wisdom, teaching, spiritual growth, and steady financial expansion.', luckyColor: 'Turmeric Yellow & Gold', luckyDay: 'Thursday' },
  4: { planet: 'Rahu (Uranus)', traits: 'Unconventional thinking, discipline, innovation, and strong execution.', luckyColor: 'Electric Blue & Grey', luckyDay: 'Saturday' },
  5: { planet: 'Mercury (Budh)', traits: 'Sharp communication, business acumen, adaptability, and charm.', luckyColor: 'Emerald Green', luckyDay: 'Wednesday' },
  6: { planet: 'Venus (Shukra)', traits: 'Harmony, luxury, artistic taste, love, and magnetic presence.', luckyColor: 'Ivory, Pink & Sky Blue', luckyDay: 'Friday' },
  7: { planet: 'Ketu (Neptune)', traits: 'Deep research, occult insight, dowsing intuition, and spiritual focus.', luckyColor: 'Light Yellow & Cream', luckyDay: 'Monday / Thursday' },
  8: { planet: 'Saturn (Shani)', traits: 'Karmic resilience, patience, justice, and lasting wealth building.', luckyColor: 'Royal Blue & Indigo', luckyDay: 'Saturday' },
  9: { planet: 'Mars (Mangal)', traits: 'Courage, protective energy, humanitarian drive, and decisive action.', luckyColor: 'Coral Red & Maroon', luckyDay: 'Tuesday' },
};

const LO_SHU_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6];

const RASHIS = [
  { id: 0, name: 'Mesha (Aries)', element: 'Fire', lord: 'Mars' },
  { id: 1, name: 'Vrishabha (Taurus)', element: 'Earth', lord: 'Venus' },
  { id: 2, name: 'Mithuna (Gemini)', element: 'Air', lord: 'Mercury' },
  { id: 3, name: 'Karka (Cancer)', element: 'Water', lord: 'Moon' },
  { id: 4, name: 'Simha (Leo)', element: 'Fire', lord: 'Sun' },
  { id: 5, name: 'Kanya (Virgo)', element: 'Earth', lord: 'Mercury' },
  { id: 6, name: 'Tula (Libra)', element: 'Air', lord: 'Venus' },
  { id: 7, name: 'Vrishchika (Scorpio)', element: 'Water', lord: 'Mars' },
  { id: 8, name: 'Dhanu (Sagittarius)', element: 'Fire', lord: 'Jupiter' },
  { id: 9, name: 'Makara (Capricorn)', element: 'Earth', lord: 'Saturn' },
  { id: 10, name: 'Kumbha (Aquarius)', element: 'Air', lord: 'Saturn' },
  { id: 11, name: 'Meena (Pisces)', element: 'Water', lord: 'Jupiter' },
];

const ORACLE_CARDS = [
  {
    title: 'Surya & The Sun Card',
    modality: 'Prashna + Tarot',
    verdict: 'Strong Yes • Breakthrough Ahead',
    insight:
      'Clarity and recognition are aligning in your favor. Avoid hesitation and take decisive action within the next 21 days.',
    remedy: 'Offer water to the rising Sun (Surya Arghya) & consider East-wall Sunrise Art.',
  },
  {
    title: 'Lakshmi Kodi & The Star',
    modality: 'Kodi Vidya + Tarot',
    verdict: 'Steady Growth • Patience Rewarded',
    insight:
      'Financial or relationship harmony is building beneath the surface. Trust divine timing and avoid impulsive arguments.',
    remedy: 'Keep 5 energized yellow Kodis in your Puja/cash drawer on Friday.',
  },
  {
    title: 'Guru Brihaspati & Wheel of Fortune',
    modality: 'Prashna Kundali',
    verdict: 'Favorable Shift • Seek Guidance',
    insight:
      'A positive cycle change is approaching, especially in career or marriage matters. A small Vastu or mantra correction accelerates results.',
    remedy: 'Chant "Om Gram Greem Groum Sah Gurave Namah" on Thursdays.',
  },
];

function digitalRoot(n: number): number {
  let num = Math.abs(n);
  while (num > 9) {
    num = String(num)
      .split('')
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return num || 1;
}

type EngineTab = 'numerology' | 'kundali-milan' | 'prashna-oracle';

export default function NumerologyCalculator() {
  const [activeTab, setActiveTab] = useState<EngineTab>('numerology');

  // Engine 1: Numerology
  const [name, setName] = useState('');
  const [dob, setDob] = useState('1995-08-15');

  // Engine 2: Kundali Milan
  const [partnerARashi, setPartnerARashi] = useState(0);
  const [partnerBRashi, setPartnerBRashi] = useState(4);

  // Engine 3: Prashna / Tarot / Kodi Oracle
  const [oracleQuestion, setOracleQuestion] = useState('');
  const [drawnCardIndex, setDrawnCardIndex] = useState<number | null>(null);

  const result = useMemo(() => {
    if (!dob) return null;
    const [yearStr, monthStr, dayStr] = dob.split('-');
    if (!yearStr || !monthStr || !dayStr) return null;

    const mulank = digitalRoot(Number(dayStr));
    const allDigits = `${dayStr}${monthStr}${yearStr}`.replace(/\D/g, '');
    const bhagyank = digitalRoot(
      allDigits.split('').reduce((acc, ch) => acc + Number(ch), 0)
    );

    const cleanName = name.toUpperCase().replace(/[^A-Z]/g, '');
    const nameSum = cleanName
      .split('')
      .reduce((acc, ch) => acc + (CHALDEAN_MAP[ch] ?? 0), 0);
    const nameNumber = cleanName.length > 0 ? digitalRoot(nameSum) : null;

    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    for (const ch of allDigits) {
      const d = Number(ch);
      if (d >= 1 && d <= 9) counts[d] += 1;
    }
    counts[mulank] += 1;
    counts[bhagyank] += 1;

    const missing = LO_SHU_ORDER.filter((n) => counts[n] === 0);
    const info = PLANET_INFO[mulank];

    return { mulank, bhagyank, nameNumber, counts, missing, info };
  }, [dob, name]);

  // Kundali Milan Ashtakoot Score Estimator
  const milanResult = useMemo(() => {
    const rA = RASHIS[partnerARashi];
    const rB = RASHIS[partnerBRashi];
    const diff = ((partnerBRashi - partnerARashi + 12) % 12) + 1;

    let bhakootScore = 7;
    if ([2, 12, 6, 8, 5, 9].includes(diff)) bhakootScore = diff === 5 || diff === 9 ? 7 : 0;

    const sameElement = rA.element === rB.element;
    const baseGuna = sameElement ? 26 : diff % 2 === 1 ? 24 : 19;
    const totalGuna = Math.min(36, Math.max(14, baseGuna + (bhakootScore > 0 ? 5 : 0)));

    const verdict =
      totalGuna >= 28
        ? 'Uttam Milan (Highly Auspicious)'
        : totalGuna >= 21
          ? 'Madhyam-Shubh (Good Compatibility)'
          : 'Requires Detailed Kundli & Nadi Check';

    return { rA, rB, totalGuna, bhakootScore, verdict };
  }, [partnerARashi, partnerBRashi]);

  const whatsappSummary = result
    ? `Namaste Pt. Ashish Bhardwaj! I checked my Numerology on AV Astro Vibe.\nName: ${
        name || 'Not entered'
      }\nDOB: ${dob}\nMulank: ${result.mulank}\nBhagyank: ${result.bhagyank}${
        result.nameNumber ? `\nName Number: ${result.nameNumber}` : ''
      }\nMissing Lo Shu Numbers: ${
        result.missing.length ? result.missing.join(', ') : 'None'
      }\nPlease guide me with remedies & a LIVE Kundali Reading.`
    : '';

  return (
    <section
      id="numerology-tool"
      className="py-20 sm:py-28 bg-gradient-to-br from-[#140D09] via-[#090605] to-[#090605] text-white relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#FFB35C]/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-10 space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF3C4] bg-[#FFB35C]/15 border border-[#FFB35C]/35 px-4 py-1.5 rounded-full">
            <Calculator className="w-3.5 h-3.5 text-[#FFB35C]" />
            Interactive Vedic Engines
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Free <span className="gold-light-text">Astrological Tools</span> &amp; Oracle
          </h2>
          <p className="text-[#E5E7EB]/85 text-base sm:text-lg">
            Use our 3 interactive Vedic engines: Lo Shu Numerology, 36-Guna Kundali
            Milan, and Instant Prashna / Tarot / Kodi Card Draw.
          </p>
        </motion.div>

        {/* Engine Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { id: 'numerology', label: '1. Numerology & Lo Shu Grid', icon: Calculator },
            { id: 'kundali-milan', label: '2. Kundali Milan (36 Guna)', icon: HeartHandshake },
            { id: 'prashna-oracle', label: '3. Prashna & Tarot/Kodi Oracle', icon: Layers },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as EngineTab)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#FF9933] to-[#FFB35C] text-[#1A050A] shadow-lg'
                    : 'bg-white/10 text-[#FFF3C4] border border-white/15 hover:bg-white/15'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'numerology' && (
            <motion.div
              key="numerology"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Input Card */}
              <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-[#FDE68A]/25 rounded-3xl p-6 sm:p-8 space-y-5">
                <div>
                  <label htmlFor="num-name" className="block text-sm font-semibold text-[#FDE68A] mb-2">
                    Your Full Name (for Chaldean Name Number)
                  </label>
                  <input
                    id="num-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/30 text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFB35C]"
                  />
                </div>

                <div>
                  <label htmlFor="num-dob" className="block text-sm font-semibold text-[#FDE68A] mb-2">
                    Date of Birth
                  </label>
                  <input
                    id="num-dob"
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#090605]/90 border border-[#FFB35C]/30 text-white focus:outline-none focus:border-[#FFB35C]"
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setDob('1995-08-15');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-[#FDE68A] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset Sample
                  </button>
                </div>

                <p className="text-xs text-[#E5E7EB]/75 leading-relaxed">
                  Missing numbers in your Lo Shu Grid can be balanced via Name Correction,
                  Vastu Paintings, Crystal Bracelets, or Kodi remedies.
                </p>
              </div>

              {/* Output Card */}
              {result && (
                <div className="lg:col-span-7 bg-[#140D09] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#FF9933]/40 space-y-6">
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl bg-[#FFF3C4] border border-[#FFB35C]/40 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#FF9933]">Mulank</div>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.mulank}
                      </div>
                      <div className="text-[11px] text-[#FDE68A] mt-0.5">Psychic No.</div>
                    </div>

                    <div className="rounded-2xl bg-[#1F140E] border border-[#EA580C]/30 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#FF9933]">Bhagyank</div>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.bhagyank}
                      </div>
                      <div className="text-[11px] text-[#FDE68A] mt-0.5">Destiny No.</div>
                    </div>

                    <div className="rounded-2xl bg-[#1F140E] border border-[#090605]/25 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-white">Name No.</div>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.nameNumber ?? '—'}
                      </div>
                      <div className="text-[11px] text-white mt-0.5">Chaldean</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                        Your 3×3 Lo Shu Grid
                      </h3>
                      <div className="grid grid-cols-3 gap-2 max-w-[230px]">
                        {LO_SHU_ORDER.map((digit, idx) => {
                          const count = result.counts[digit];
                          const active = count > 0;
                          return (
                            <motion.div
                              key={`${digit}-${dob}`}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.28, delay: idx * 0.04 }}
                              className={`h-16 rounded-xl flex flex-col items-center justify-center border font-display ${
                                active
                                  ? 'bg-[#090605] text-[#FFF3C4] border-[#FF9933] shadow-sm'
                                  : 'bg-[#1A110C] text-[#B8A593] border-dashed border-[#2E2019]'
                              }`}
                            >
                              <span className="text-lg font-bold">
                                {active ? String(digit).repeat(Math.min(count, 4)) : digit}
                              </span>
                              <span className="text-[10px] font-sans uppercase tracking-wider opacity-80">
                                {active ? `${count}x` : 'Missing'}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div>
                        <span className="font-bold text-white">Ruling Planet: </span>
                        <span className="text-[#FF9933] font-semibold">{result.info.planet}</span>
                      </div>
                      <p className="text-zinc-300 leading-relaxed">{result.info.traits}</p>
                      <div className="pt-1 space-y-1 text-xs text-zinc-200">
                        <div><strong>Lucky Colors:</strong> {result.info.luckyColor}</div>
                        <div><strong>Auspicious Day:</strong> {result.info.luckyDay}</div>
                        <div>
                          <strong>Missing Planes:</strong>{' '}
                          {result.missing.length > 0 ? result.missing.join(', ') : 'All 9 numbers present!'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#92400E] text-white text-sm font-bold shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send My Grid to Pt. Ashish Bhardwaj for Remedies
                  </a>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'kundali-milan' && (
            <motion.div
              key="kundali-milan"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto bg-[#140D09] text-white rounded-3xl p-7 sm:p-10 shadow-2xl border-2 border-[#FF9933]/40 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Partner A — Moon Rashi
                  </label>
                  <select
                    value={partnerARashi}
                    onChange={(e) => setPartnerARashi(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-[#140D09] border border-[#2E2019] text-white font-semibold focus:outline-none focus:border-[#090605]"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.lord})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Partner B — Moon Rashi
                  </label>
                  <select
                    value={partnerBRashi}
                    onChange={(e) => setPartnerBRashi(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-[#140D09] border border-[#2E2019] text-white font-semibold focus:outline-none focus:border-[#090605]"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.lord})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-[#090605] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#FDE68A] font-bold">
                    Estimated Ashtakoot Compatibility
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                    {milanResult.totalGuna} / 36 Guna
                  </div>
                  <div className="text-sm text-[#FFF3C4] mt-1">{milanResult.verdict}</div>
                </div>
                <div className="text-xs sm:text-sm space-y-1 text-white/85">
                  <div><strong>Elements:</strong> {milanResult.rA.element} + {milanResult.rB.element}</div>
                  <div><strong>Bhakoot Score:</strong> {milanResult.bhakootScore} / 7</div>
                  <div><strong>Note:</strong> Full Nadi &amp; Manglik check requires exact birth time.</div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Namaste Pt. Ashish Bhardwaj! I checked Kundali Milan (${milanResult.rA.name} & ${milanResult.rB.name} = ${milanResult.totalGuna}/36 Guna). Please help with a full 36-Guna & Manglik analysis.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#92400E] text-white text-sm font-bold shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Get Full 36-Guna &amp; Manglik Report on WhatsApp
              </a>
            </motion.div>
          )}

          {activeTab === 'prashna-oracle' && (
            <motion.div
              key="prashna-oracle"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto bg-[#140D09] text-white rounded-3xl p-7 sm:p-10 shadow-2xl border-2 border-[#FF9933]/40 space-y-6"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Focus on Your Question (Career, Love, Marriage, Finance)
                </label>
                <input
                  type="text"
                  value={oracleQuestion}
                  onChange={(e) => setOracleQuestion(e.target.value)}
                  placeholder="e.g. Will my career transition succeed in the next 3 months?"
                  className="w-full px-4 py-3 rounded-xl bg-[#140D09] border border-[#2E2019] text-white focus:outline-none focus:border-[#090605]"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                  Tap 1 of the 3 Sacred Prashna / Tarot / Kodi Cards below:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {ORACLE_CARDS.map((card, idx) => {
                    const picked = drawnCardIndex === idx;
                    return (
                      <motion.button
                        key={card.title}
                        type="button"
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setDrawnCardIndex(idx)}
                        className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          picked
                            ? 'bg-[#090605] text-white border-[#FFB35C] shadow-xl'
                            : 'bg-[#140D09] text-white border-[#2E2019] hover:border-[#FF9933]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9933]">
                            Card {idx + 1}
                          </span>
                          <Sparkles className="w-4 h-4 text-[#FFB35C]" />
                        </div>
                        <div className="font-display font-bold text-base">
                          {picked ? card.title : 'Tap to Reveal Guidance'}
                        </div>
                        {picked && (
                          <div className="mt-3 space-y-2 text-xs text-[#FFF3C4]">
                            <div className="font-bold text-[#FFB35C]">{card.verdict}</div>
                            <p className="text-white/90 leading-relaxed">{card.insight}</p>
                            <p className="text-[#FDE68A]">
                              <strong>Upay:</strong> {card.remedy}
                            </p>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Namaste Pt. Ashish Bhardwaj! I drew "${
                    drawnCardIndex !== null ? ORACLE_CARDS[drawnCardIndex].title : 'Prashna Oracle'
                  }" on AV Astro Vibe.${
                    oracleQuestion ? ` My Question: ${oracleQuestion}` : ''
                  } I want a full LIVE Prashna Kundali / Tarot / Kodi reading.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#92400E] text-white text-sm font-bold shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Book Full Prashna / Tarot / Kodi Reading on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
