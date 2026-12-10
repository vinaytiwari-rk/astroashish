const DEFAULT_ITEMS = [
  'LIVE Kundali Reading',
  'Prashna Kundali (Horary)',
  'Tarot Card Reading',
  'Reiki Energy Healing',
  'Energy Crystal Healing',
  'Kodi Reading & Remedies',
  'Vedic & Lo Shu Numerology',
  'Aura Assessment & Dowsing',
  'Sunrise Art • Yantra Art',
  'Gemstones & Rudraksha',
];

const STAR_COLORS = ['text-[#FF9933]', 'text-[#5B9BFF]', 'text-[#2ED573]', 'text-[#FF4D4D]'];

export default function SacredMarquee({
  items = DEFAULT_ITEMS,
  reverse = false,
}: {
  items?: string[];
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden border-y border-[#2E2019] py-3.5 bg-gradient-to-r from-[#090605] via-[#1C100B] to-[#090605] text-zinc-200">
      <div className={`flex w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 px-6 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap"
          >
            <span className={STAR_COLORS[idx % STAR_COLORS.length]}>✦</span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
