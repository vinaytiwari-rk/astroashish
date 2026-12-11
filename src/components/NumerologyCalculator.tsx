import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Sparkles,
  MessageCircle,
  RotateCcw,
  HeartHandshake,
  Layers,
  Compass,
  Printer,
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
  { planet: string; traits: string; luckyColor: string; luckyDay: string; ratna: string }
> = {
  1: { planet: 'Sun (Surya)', traits: 'Natural leadership, authority, clarity, and independent ambition.', luckyColor: 'Saffron, Gold & Copper', luckyDay: 'Sunday', ratna: 'Ruby (Manik)' },
  2: { planet: 'Moon (Chandra)', traits: 'Intuitive empathy, diplomacy, creativity, and emotional depth.', luckyColor: 'Pearl White & Cream', luckyDay: 'Monday', ratna: 'Pearl (Moti)' },
  3: { planet: 'Jupiter (Guru)', traits: 'Wisdom, teaching, spiritual growth, and steady financial expansion.', luckyColor: 'Turmeric Yellow & Gold', luckyDay: 'Thursday', ratna: 'Yellow Sapphire (Pukhraj)' },
  4: { planet: 'Rahu (Uranus)', traits: 'Unconventional thinking, discipline, innovation, and strong execution.', luckyColor: 'Electric Blue & Grey', luckyDay: 'Saturday', ratna: 'Hessonite (Gomed)' },
  5: { planet: 'Mercury (Budh)', traits: 'Sharp communication, business acumen, adaptability, and charm.', luckyColor: 'Emerald Green', luckyDay: 'Wednesday', ratna: 'Emerald (Panna)' },
  6: { planet: 'Venus (Shukra)', traits: 'Harmony, luxury, artistic taste, love, and magnetic presence.', luckyColor: 'Ivory, Pink & Sky Blue', luckyDay: 'Friday', ratna: 'Opal / Diamond' },
  7: { planet: 'Ketu (Neptune)', traits: 'Deep research, occult insight, dowsing intuition, and spiritual focus.', luckyColor: 'Light Yellow & Cream', luckyDay: 'Monday / Thursday', ratna: 'Cat’s Eye (Lehsunia)' },
  8: { planet: 'Saturn (Shani)', traits: 'Karmic resilience, patience, justice, and lasting wealth building.', luckyColor: 'Royal Blue & Indigo', luckyDay: 'Saturday', ratna: 'Blue Sapphire / Amethyst' },
  9: { planet: 'Mars (Mangal)', traits: 'Courage, protective energy, humanitarian drive, and decisive action.', luckyColor: 'Coral Red & Maroon', luckyDay: 'Tuesday', ratna: 'Red Coral (Moonga)' },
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

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

const DASHA_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'];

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

type EngineTab = 'kundali-engine' | 'numerology' | 'kundali-milan' | 'prashna-oracle';

export default function NumerologyCalculator() {
  const [activeTab, setActiveTab] = useState<EngineTab>('kundali-engine');

  // Engine 4: Janam Kundali Software Engine
  const [kName, setKName] = useState('Aarav Sharma');
  const [kDob, setKDob] = useState('1995-08-15');
  const [kTime, setKTime] = useState('07:30');
  const [kPlace, setKPlace] = useState('New Delhi, India');

  // Engine 1: Numerology
  const [name, setName] = useState('');
  const [dob, setDob] = useState('1995-08-15');

  // Engine 2: Kundali Milan
  const [partnerARashi, setPartnerARashi] = useState(0);
  const [partnerBRashi, setPartnerBRashi] = useState(4);

  // Engine 3: Prashna / Tarot / Kodi Oracle
  const [oracleQuestion, setOracleQuestion] = useState('');
  const [drawnCardIndex, setDrawnCardIndex] = useState<number | null>(null);

  // Compute Janam Kundali Software Chart
  const kundaliChart = useMemo(() => {
    const [yStr, mStr, dStr] = (kDob || '1995-08-15').split('-');
    const [hhStr, mmStr] = (kTime || '07:30').split(':');
    const year = Number(yStr) || 1995;
    const month = Number(mStr) || 8;
    const day = Number(dStr) || 15;
    const hour = Number(hhStr) || 7;
    const minute = Number(mmStr) || 30;

    // Approximate Solar Rashi (Mesha starts mid-April)
    const sunIdx = (month + (day >= 14 ? 8 : 7)) % 12;
    // Approximate Lagna based on Sun + birth hour (2 hours per sign)
    const lagnaOffset = Math.floor((hour + minute / 60 - 6 + 24) / 2) % 12;
    const lagnaIdx = (sunIdx + lagnaOffset) % 12;
    // Deterministic Moon Rashi & Nakshatra from date + time
    const lunarSeed = Math.floor(year * 365.25 + month * 30.4 + day + hour / 24);
    const moonIdx = lunarSeed % 12;
    const nakshatraIdx = lunarSeed % 27;
    const pada = (hour % 4) + 1;
    const dashaLord = DASHA_LORDS[nakshatraIdx % 9];

    // Place 9 planets across 12 houses relative to Lagna
    const houses: Record<number, string[]> = {
      1: [], 2: [], 3: [], 4: [], 5: [], 6: [],
      7: [], 8: [], 9: [], 10: [], 11: [], 12: [],
    };
    const sunHouse = ((sunIdx - lagnaIdx + 12) % 12) + 1;
    const moonHouse = ((moonIdx - lagnaIdx + 12) % 12) + 1;
    houses[1].push('Lg');
    houses[sunHouse].push('Su');
    houses[moonHouse].push('Mo');
    houses[((sunHouse + 1) % 12) + 1].push('Me');
    houses[((sunHouse + 10) % 12) + 1].push('Ve');
    houses[((year + month) % 12) + 1].push('Ma');
    houses[((year + 4) % 12) + 1].push('Ju');
    houses[((year + 7) % 12) + 1].push('Sa');
    const rahuHouse = ((day + month) % 12) + 1;
    const ketuHouse = ((rahuHouse + 5) % 12) + 1;
    houses[rahuHouse].push('Ra');
    houses[ketuHouse].push('Ke');

    return {
      lagna: RASHIS[lagnaIdx],
      sun: RASHIS[sunIdx],
      moon: RASHIS[moonIdx],
      nakshatra: NAKSHATRAS[nakshatraIdx],
      pada,
      dashaLord,
      houses,
      lagnaNum: lagnaIdx + 1,
    };
  }, [kDob, kTime]);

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

  const handlePrintReport = (title: string, rows: [string, string][]) => {
    const win = window.open('', '_blank', 'width=760,height=860');
    if (!win) return;
    const rowsHtml = rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:10px 14px;border-bottom:1px solid #e5d5bc;font-weight:700;color:#2c160c;width:38%;">${k}</td><td style="padding:10px 14px;border-bottom:1px solid #e5d5bc;color:#3f2a1d;">${v}</td></tr>`
      )
      .join('');
    win.document.write(`<!doctype html><html><head><title>${title} - Astro AV Service</title></head>
      <body style="font-family:Georgia,serif;background:#faf6ee;color:#1f120a;padding:36px;">
        <div style="max-width:660px;margin:0 auto;background:#fff;border:2px solid #c89b3c;border-radius:16px;padding:32px;">
          <div style="text-align:center;border-bottom:2px solid #f4e3b2;padding-bottom:16px;margin-bottom:20px;">
            <div style="font-size:28px;color:#b45309;">ॐ</div>
            <h1 style="margin:6px 0 2px;font-size:24px;color:#2c160c;">Astro AV Service</h1>
            <div style="font-size:12px;color:#7c5306;letter-spacing:1px;">Pt. Ashish Bhardwaj • +91 99588 62033 • @astroav3</div>
          </div>
          <h2 style="font-size:18px;color:#090605;margin-bottom:14px;">${title}</h2>
          <table style="width:100%;border-collapse:collapse;font-family:sans-serif;font-size:13px;">${rowsHtml}</table>
          <p style="margin-top:24px;font-size:11px;color:#64748b;text-align:center;">
            Generated at panditashish.vercel.app • For complete LIVE Kundali & personalized remedies, WhatsApp +91 99588 62033.
          </p>
        </div>
        <script>window.onload = () => { window.print(); };</script>
      </body></html>`);
    win.document.close();
  };

  const whatsappSummary = result
    ? `Namaste Pt. Ashish Bhardwaj! I checked my Numerology on Astro AV Service.\nName: ${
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
      className="py-20 sm:py-28 bg-cosmic-indigo text-white relative overflow-hidden border-t border-[#2E2019]"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-10 space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FDE68A] bg-[#FF9933]/15 border border-[#FF9933]/35 px-4 py-1.5 rounded-full">
            <Calculator className="w-3.5 h-3.5 text-[#FF9933]" />
            Astro AV Service • Astrology Software Engine
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold">
            Vedic <span className="italic text-[#FF9933]">Kundali</span>, Numerology &amp; Oracle Suite
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg">
            Generate an instant Janam Kundali diamond chart, compute your Lo Shu Grid,
            estimate 36-Guna Kundali Milan, or draw a Prashna/Tarot card.
          </p>
        </motion.div>

        {/* 4-Engine Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {[
            { id: 'kundali-engine', label: '1. Janam Kundali Engine', icon: Compass },
            { id: 'numerology', label: '2. Numerology & Lo Shu Grid', icon: Calculator },
            { id: 'kundali-milan', label: '3. Kundali Milan (36 Guna)', icon: HeartHandshake },
            { id: 'prashna-oracle', label: '4. Prashna & Tarot/Kodi', icon: Layers },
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
                    ? 'bg-[#FF9933] text-[#090605] shadow-lg'
                    : 'bg-[#140D09] text-[#FDE68A] border border-[#2E2019] hover:border-[#FF9933]/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* ENGINE 1 (DEFAULT): JANAM KUNDALI SOFTWARE ENGINE */}
          {activeTab === 'kundali-engine' && (
            <motion.div
              key="kundali-engine"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Birth Inputs */}
              <div className="lg:col-span-5 bg-[#140D09]/92 border border-[#2E2019] rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="font-serif text-xl font-bold text-[#FDE68A]">
                  Enter Birth Details
                </h3>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={kName}
                    onChange={(e) => setKName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm focus:outline-none focus:border-[#FF9933]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      value={kDob}
                      onChange={(e) => setKDob(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm focus:outline-none focus:border-[#FF9933]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                      Birth Time
                    </label>
                    <input
                      type="time"
                      value={kTime}
                      onChange={(e) => setKTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm focus:outline-none focus:border-[#FF9933]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                    Birth City / Place
                  </label>
                  <input
                    type="text"
                    value={kPlace}
                    onChange={(e) => setKPlace(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm focus:outline-none focus:border-[#FF9933]"
                  />
                </div>

                <div className="rounded-xl bg-[#090605]/70 border border-[#2E2019] p-4 space-y-1.5 text-xs text-zinc-300">
                  <div><strong className="text-[#FF9933]">Lagna (Ascendant):</strong> {kundaliChart.lagna.name}</div>
                  <div><strong className="text-[#FF9933]">Chandra Rashi:</strong> {kundaliChart.moon.name}</div>
                  <div><strong className="text-[#FF9933]">Surya Rashi:</strong> {kundaliChart.sun.name}</div>
                  <div><strong className="text-[#2ED573]">Janma Nakshatra:</strong> {kundaliChart.nakshatra} (Pada {kundaliChart.pada})</div>
                  <div><strong className="text-[#5B9BFF]">Birth Dasha Lord:</strong> {kundaliChart.dashaLord} Mahadasha</div>
                </div>
              </div>

              {/* North-Indian Diamond Kundali Chart SVG */}
              <div className="lg:col-span-7 bg-[#140D09]/92 border border-[#2E2019] rounded-3xl p-6 sm:p-8 flex flex-col items-center space-y-5">
                <div className="w-full flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      Lagna Kundali — {kName || 'Native'}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {kDob} • {kTime} • {kPlace}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] border border-[#FF9933]/35">
                    North-Indian Style
                  </span>
                </div>

                <svg viewBox="0 0 360 360" className="w-full max-w-[340px] bg-[#090605] rounded-2xl border border-[#FF9933]/40 p-2">
                  {/* Outer Box & Diagonals */}
                  <rect x="10" y="10" width="340" height="340" fill="none" stroke="#FF9933" strokeWidth="1.5" />
                  <line x1="10" y1="10" x2="350" y2="350" stroke="#FF9933" strokeOpacity="0.65" strokeWidth="1.2" />
                  <line x1="350" y1="10" x2="10" y2="350" stroke="#FF9933" strokeOpacity="0.65" strokeWidth="1.2" />
                  <polygon points="180,10 350,180 180,350 10,180" fill="none" stroke="#FDE68A" strokeOpacity="0.8" strokeWidth="1.4" />

                  {/* 12 House Labels & Planets */}
                  {[
                    { h: 1, x: 180, y: 92 },
                    { h: 2, x: 95, y: 45 },
                    { h: 3, x: 45, y: 95 },
                    { h: 4, x: 92, y: 180 },
                    { h: 5, x: 45, y: 265 },
                    { h: 6, x: 95, y: 315 },
                    { h: 7, x: 180, y: 268 },
                    { h: 8, x: 265, y: 315 },
                    { h: 9, x: 315, y: 265 },
                    { h: 10, x: 268, y: 180 },
                    { h: 11, x: 315, y: 95 },
                    { h: 12, x: 265, y: 45 },
                  ].map((pos) => {
                    const rashiNo = ((kundaliChart.lagnaNum - 1 + (pos.h - 1)) % 12) + 1;
                    const planets = kundaliChart.houses[pos.h].join(' ');
                    return (
                      <g key={pos.h}>
                        <text
                          x={pos.x}
                          y={pos.y - 8}
                          textAnchor="middle"
                          fill="#94A3B8"
                          fontSize="10"
                          fontWeight="700"
                        >
                          {rashiNo}
                        </text>
                        <text
                          x={pos.x}
                          y={pos.y + 8}
                          textAnchor="middle"
                          fill="#FDE68A"
                          fontSize="11"
                          fontWeight="700"
                        >
                          {planets || '—'}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <a
                    href={buildWhatsAppUrl(
                      `Namaste Pt. Ashish Bhardwaj! I generated my Janam Kundali on Astro AV Service:\nName: ${kName}\nDOB: ${kDob}\nTime: ${kTime}\nPlace: ${kPlace}\nLagna: ${kundaliChart.lagna.name}\nMoon Rashi: ${kundaliChart.moon.name}\nNakshatra: ${kundaliChart.nakshatra}\nPlease share a complete LIVE Kundali Reading.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get Complete LIVE Kundali Reading
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handlePrintReport(`Janam Kundali Report — ${kName || 'Native'}`, [
                        ['Full Name', kName || 'Native'],
                        ['Birth Date & Time', `${kDob} at ${kTime}`],
                        ['Birth Place', kPlace],
                        ['Lagna (Ascendant)', kundaliChart.lagna.name],
                        ['Chandra (Moon) Rashi', kundaliChart.moon.name],
                        ['Surya (Sun) Rashi', kundaliChart.sun.name],
                        ['Janma Nakshatra', `${kundaliChart.nakshatra} (Pada ${kundaliChart.pada})`],
                        ['Birth Dasha Lord', `${kundaliChart.dashaLord} Mahadasha`],
                      ])
                    }
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#1F140E] border border-[#FF9933]/40 text-[#FDE68A] text-sm font-bold hover:bg-[#2E2019] cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Download PDF
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ENGINE 2: NUMEROLOGY & LO SHU GRID (HIGH CONTRAST) */}
          {activeTab === 'numerology' && (
            <motion.div
              key="numerology"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 bg-[#140D09]/92 border border-[#2E2019] rounded-3xl p-6 sm:p-8 space-y-5">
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
                    className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF9933]"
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
                    className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-white focus:outline-none focus:border-[#FF9933]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setDob('1995-08-15');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-[#FDE68A] text-xs font-bold hover:border-[#FF9933] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Sample
                </button>
              </div>

              {result && (
                <div className="lg:col-span-7 bg-[#140D09]/92 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#2E2019] space-y-6">
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-2xl bg-[#1F140E] border border-[#FF9933]/40 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#FF9933]">Mulank</div>
                      <div className="font-serif text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.mulank}
                      </div>
                      <div className="text-[11px] text-[#FDE68A] mt-0.5">Psychic No.</div>
                    </div>

                    <div className="rounded-2xl bg-[#1F140E] border border-[#2ED573]/40 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#2ED573]">Bhagyank</div>
                      <div className="font-serif text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.bhagyank}
                      </div>
                      <div className="text-[11px] text-zinc-300 mt-0.5">Destiny No.</div>
                    </div>

                    <div className="rounded-2xl bg-[#1F140E] border border-[#5B9BFF]/40 p-4 text-center">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#5B9BFF]">Name No.</div>
                      <div className="font-serif text-3xl sm:text-4xl font-extrabold text-white mt-1">
                        {result.nameNumber ?? '—'}
                      </div>
                      <div className="text-[11px] text-zinc-300 mt-0.5">Chaldean</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    <div>
                      <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-[#FDE68A] mb-3">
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
                              className={`h-16 rounded-xl flex flex-col items-center justify-center border font-serif ${
                                active
                                  ? 'bg-[#261811] text-[#FDE68A] border-[#FF9933] shadow-sm'
                                  : 'bg-[#090605] text-zinc-500 border-dashed border-[#2E2019]'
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
                        <span className="font-bold text-[#FDE68A]">Ruling Planet: </span>
                        <span className="text-[#FF9933] font-semibold">{result.info.planet}</span>
                      </div>
                      <p className="text-zinc-300 leading-relaxed">{result.info.traits}</p>
                      <div className="pt-1 space-y-1 text-xs text-zinc-300">
                        <div><strong>Lucky Colors:</strong> {result.info.luckyColor}</div>
                        <div><strong>Auspicious Day:</strong> {result.info.luckyDay}</div>
                        <div><strong>Suggested Ratna:</strong> {result.info.ratna}</div>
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
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send My Grid to Pt. Ashish Bhardwaj for Remedies
                  </a>
                </div>
              )}
            </motion.div>
          )}

          {/* ENGINE 3: KUNDALI MILAN */}
          {activeTab === 'kundali-milan' && (
            <motion.div
              key="kundali-milan"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto bg-[#140D09]/92 text-white rounded-3xl p-7 sm:p-10 shadow-2xl border border-[#2E2019] space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-2">
                    Partner A — Moon Rashi
                  </label>
                  <select
                    value={partnerARashi}
                    onChange={(e) => setPartnerARashi(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-white font-semibold focus:outline-none focus:border-[#FF9933]"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.lord})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-2">
                    Partner B — Moon Rashi
                  </label>
                  <select
                    value={partnerBRashi}
                    onChange={(e) => setPartnerBRashi(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-white font-semibold focus:outline-none focus:border-[#FF9933]"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} ({r.lord})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-[#090605] border border-[#2E2019] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#FDE68A] font-bold">
                    Estimated Ashtakoot Compatibility
                  </div>
                  <div className="font-serif text-3xl sm:text-4xl font-extrabold text-white mt-1">
                    {milanResult.totalGuna} / 36 Guna
                  </div>
                  <div className="text-sm text-[#FF9933] mt-1">{milanResult.verdict}</div>
                </div>
                <div className="text-xs sm:text-sm space-y-1 text-zinc-300">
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
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Get Full 36-Guna &amp; Manglik Report on WhatsApp
              </a>
            </motion.div>
          )}

          {/* ENGINE 4: PRASHNA & TAROT/KODI ORACLE */}
          {activeTab === 'prashna-oracle' && (
            <motion.div
              key="prashna-oracle"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-4xl mx-auto bg-[#140D09]/92 text-white rounded-3xl p-7 sm:p-10 shadow-2xl border border-[#2E2019] space-y-6"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-2">
                  Focus on Your Question (Career, Love, Marriage, Finance)
                </label>
                <input
                  type="text"
                  value={oracleQuestion}
                  onChange={(e) => setOracleQuestion(e.target.value)}
                  placeholder="e.g. Will my career transition succeed in the next 3 months?"
                  className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#2E2019] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF9933]"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FF9933] mb-3">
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
                            ? 'bg-[#1F140E] text-white border-[#FF9933] shadow-xl'
                            : 'bg-[#090605] text-white border-[#2E2019] hover:border-[#FF9933]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF9933]">
                            Card {idx + 1}
                          </span>
                          <Sparkles className="w-4 h-4 text-[#FF9933]" />
                        </div>
                        <div className="font-serif font-bold text-base text-white">
                          {picked ? card.title : 'Tap to Reveal Guidance'}
                        </div>
                        {picked && (
                          <div className="mt-3 space-y-2 text-xs text-[#FDE68A]">
                            <div className="font-bold text-[#FF9933]">{card.verdict}</div>
                            <p className="text-zinc-200 leading-relaxed">{card.insight}</p>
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
                  }" on Astro AV Service.${
                    oracleQuestion ? ` My Question: ${oracleQuestion}` : ''
                  } I want a full LIVE Prashna Kundali / Tarot / Kodi reading.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold shadow-md transition-all"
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
