import { motion } from 'framer-motion';

function DeityArt({ id }: { id: string }) {
  switch (id) {
    case 'shiva':
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#1A1328] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(91,155,255,0.22),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            <circle cx="90" cy="68" r="46" stroke="#5B9BFF" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
            <path d="M20 126 L62 72 L90 98 L118 72 L160 126 Z" fill="#140D09" stroke="#5B9BFF" strokeOpacity="0.5" strokeWidth="1.2" />
            {/* Trishul & Damru */}
            <line x1="90" y1="20" x2="90" y2="118" stroke="#FDE68A" strokeWidth="2.5" />
            <path d="M72 34 C72 56, 108 56, 108 34" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M90 16 L86 26 L94 26 Z" fill="#FF9933" />
            <polygon points="78,70 102,70 90,78 102,86 78,86 90,78" fill="#FF9933" fillOpacity="0.85" stroke="#FDE68A" strokeWidth="1" />
            {/* Crescent Moon */}
            <path d="M126 30 A14 14 0 1 1 114 48 A11 11 0 1 0 126 30 Z" fill="#FDE68A" />
          </svg>
        </div>
      );
    case 'vishnu':
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#26190B] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,153,51,0.26),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            {/* Sudarshan Chakra */}
            <circle cx="90" cy="70" r="40" stroke="#FF9933" strokeWidth="2" />
            <circle cx="90" cy="70" r="28" stroke="#FDE68A" strokeWidth="1.2" strokeDasharray="4 3" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const r = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={90 + 14 * Math.cos(r)}
                  y1={70 + 14 * Math.sin(r)}
                  x2={90 + 46 * Math.cos(r)}
                  y2={70 + 46 * Math.sin(r)}
                  stroke="#FDE68A"
                  strokeWidth="1.5"
                />
              );
            })}
            <circle cx="90" cy="70" r="12" fill="#140D09" stroke="#FF9933" strokeWidth="2" />
            <circle cx="90" cy="70" r="5" fill="#FDE68A" />
          </svg>
        </div>
      );
    case 'laxmi':
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#2C1418] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(253,230,138,0.25),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            {/* Sacred Blooming Lotus */}
            <path d="M90 28 C104 52, 104 76, 90 92 C76 76, 76 52, 90 28 Z" fill="#FDE68A" fillOpacity="0.28" stroke="#FDE68A" strokeWidth="1.8" />
            <path d="M62 44 C78 58, 84 78, 86 92 C68 84, 58 66, 62 44 Z" fill="#FF9933" fillOpacity="0.25" stroke="#FF9933" strokeWidth="1.6" />
            <path d="M118 44 C102 58, 96 78, 94 92 C112 84, 122 66, 118 44 Z" fill="#FF9933" fillOpacity="0.25" stroke="#FF9933" strokeWidth="1.6" />
            <path d="M40 68 C62 72, 74 84, 82 94 C60 96, 44 86, 40 68 Z" stroke="#FDE68A" strokeWidth="1.4" />
            <path d="M140 68 C118 72, 106 84, 98 94 C120 96, 136 86, 140 68 Z" stroke="#FDE68A" strokeWidth="1.4" />
            {/* Gold Coins / Kalash Base */}
            <circle cx="74" cy="110" r="6" fill="#FF9933" />
            <circle cx="90" cy="112" r="7" fill="#FDE68A" />
            <circle cx="106" cy="110" r="6" fill="#FF9933" />
          </svg>
        </div>
      );
    case 'durga':
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#2E0F12] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,77,77,0.24),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            <circle cx="90" cy="68" r="44" stroke="#FF4D4D" strokeOpacity="0.6" strokeWidth="1.5" />
            <polygon points="90,26 126,90 54,90" stroke="#FDE68A" strokeWidth="1.6" fill="#FF4D4D" fillOpacity="0.14" />
            <polygon points="90,110 126,46 54,46" stroke="#FF9933" strokeWidth="1.6" />
            <line x1="90" y1="18" x2="90" y2="118" stroke="#FDE68A" strokeWidth="2.2" />
            <circle cx="90" cy="68" r="7" fill="#FF4D4D" stroke="#FDE68A" strokeWidth="1.5" />
          </svg>
        </div>
      );
    case 'ganesh':
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#2B190B] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(46,213,115,0.20),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            <circle cx="90" cy="68" r="44" stroke="#2ED573" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="90" cy="68" r="34" stroke="#FF9933" strokeWidth="1.8" />
            <text x="90" y="82" textAnchor="middle" className="font-hindi" fontSize="42" fontWeight="bold" fill="#FDE68A">
              ॐ
            </text>
            <circle cx="90" cy="24" r="4" fill="#FF9933" />
          </svg>
        </div>
      );
    default:
      return (
        <div className="relative h-44 w-full bg-gradient-to-b from-[#241E14] via-[#1C120D] to-[#140D09] flex items-center justify-center overflow-hidden border-b border-[#2E2019]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(253,230,138,0.24),transparent_65%)]" />
          <svg viewBox="0 0 180 140" className="w-40 h-32 relative z-10" fill="none">
            {/* Sacred Veena & Lotus */}
            <circle cx="90" cy="68" r="44" stroke="#FDE68A" strokeOpacity="0.5" strokeWidth="1.4" />
            <line x1="56" y1="102" x2="124" y2="34" stroke="#FF9933" strokeWidth="3" strokeLinecap="round" />
            <circle cx="62" cy="96" r="14" fill="#140D09" stroke="#FDE68A" strokeWidth="2" />
            <circle cx="118" cy="40" r="10" fill="#140D09" stroke="#FDE68A" strokeWidth="2" />
            <line x1="54" y1="90" x2="112" y2="32" stroke="#FDE68A" strokeWidth="1" />
            <line x1="68" y1="104" x2="126" y2="46" stroke="#FDE68A" strokeWidth="1" />
          </svg>
        </div>
      );
  }
}

const DEITIES = [
  {
    id: 'shiva',
    name: 'Bhagwan Shiva',
    hindi: 'ॐ नमः शिवाय',
    role: 'Transformation, Meditation & Cosmic Balance',
    planet: 'Surya & Chandra Grace',
    badgeColor: 'text-[#5B9BFF]',
    accent: 'border-[#5B9BFF]/35 hover:border-[#5B9BFF]',
  },
  {
    id: 'vishnu',
    name: 'Lord Vishnu',
    hindi: 'ॐ नमो भगवते वासुदेवाय',
    role: 'Dharma, Preservation & Divine Order',
    planet: 'Guru (Jupiter) Grace',
    badgeColor: 'text-[#FF9933]',
    accent: 'border-[#FF9933]/35 hover:border-[#FF9933]',
  },
  {
    id: 'laxmi',
    name: 'Maa Laxmi',
    hindi: 'ॐ श्रीं महालक्ष्म्यै नमः',
    role: 'Abundance, Harmony & Sacred Prosperity',
    planet: 'Shukra (Venus) Grace',
    badgeColor: 'text-[#FDE68A]',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
  },
  {
    id: 'durga',
    name: 'Maa Durga',
    hindi: 'ॐ दुं दुर्गायै नमः',
    role: 'Courage, Protection & Inner Strength',
    planet: 'Mangal & Rahu Balance',
    badgeColor: 'text-[#FF4D4D]',
    accent: 'border-[#FF4D4D]/35 hover:border-[#FF4D4D]',
  },
  {
    id: 'ganesh',
    name: 'Bhagwan Ganesh',
    hindi: 'ॐ गं गणपतये नमः',
    role: 'Auspicious Beginnings & Remover of Obstacles',
    planet: 'Ketu & Budh Grace',
    badgeColor: 'text-[#2ED573]',
    accent: 'border-[#2ED573]/35 hover:border-[#2ED573]',
  },
  {
    id: 'saraswati',
    name: 'Maa Saraswati',
    hindi: 'ॐ ऐं सरस्वत्यै नमः',
    role: 'Wisdom, Speech, Jyotish & Creative Clarity',
    planet: 'Budh (Mercury) Grace',
    badgeColor: 'text-[#FDE68A]',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
  },
];

export default function SacredDeitiesSection() {
  return (
    <section className="py-20 bg-cosmic-deep text-white border-t border-[#2E2019] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
            <span>Divine Grace &amp; Sacred Lineage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
            Guided by <em className="italic text-[#FF9933]">Sanatana</em> Blessings
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            Every Jyotish reading, Mantra, Yantra, and Vastu practice is anchored in
            reverence for the Divine energies of Sanatana Dharma.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEITIES.map((deity, idx) => (
            <motion.div
              key={deity.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-2xl overflow-hidden bg-[#140D09]/92 border ${deity.accent} transition-all shadow-xl flex flex-col justify-between`}
            >
              <DeityArt id={deity.id} />
              <div className="p-6 space-y-2.5">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${deity.badgeColor}`}>
                  {deity.planet}
                </span>
                <h3 className="font-serif text-2xl font-bold text-white">{deity.name}</h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{deity.role}</p>
                <div className="pt-3 border-t border-[#2E2019] font-hindi text-sm font-semibold text-[#FDE68A]">
                  {deity.hindi}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
