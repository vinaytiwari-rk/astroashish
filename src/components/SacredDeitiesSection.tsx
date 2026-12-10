import { motion } from 'framer-motion';

const DEITIES = [
  {
    name: 'Bhagwan Shiva',
    hindi: 'ॐ नमः शिवाय',
    role: 'Transformation, Meditation & Cosmic Balance',
    planet: 'Surya & Chandra Grace',
    symbol: '🔱',
    accent: 'border-[#5B9BFF]/35 hover:border-[#5B9BFF]',
    badgeColor: 'text-[#5B9BFF]',
  },
  {
    name: 'Lord Vishnu',
    hindi: 'ॐ नमो भगवते वासुदेवाय',
    role: 'Dharma, Preservation & Divine Order',
    planet: 'Guru (Jupiter) Grace',
    symbol: '🪷',
    accent: 'border-[#FF9933]/35 hover:border-[#FF9933]',
    badgeColor: 'text-[#FF9933]',
  },
  {
    name: 'Maa Laxmi',
    hindi: 'ॐ श्रीं महालक्ष्म्यै नमः',
    role: 'Abundance, Harmony & Sacred Prosperity',
    planet: 'Shukra (Venus) Grace',
    symbol: '✨',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
    badgeColor: 'text-[#FDE68A]',
  },
  {
    name: 'Maa Durga',
    hindi: 'ॐ दुं दुर्गायै नमः',
    role: 'Courage, Protection & Inner Strength',
    planet: 'Mangal & Rahu Balance',
    symbol: '🪔',
    accent: 'border-[#FF4D4D]/35 hover:border-[#FF4D4D]',
    badgeColor: 'text-[#FF4D4D]',
  },
  {
    name: 'Bhagwan Ganesh',
    hindi: 'ॐ गं गणपतये नमः',
    role: 'Auspicious Beginnings & Remover of Obstacles',
    planet: 'Ketu & Budh Grace',
    symbol: '🕉️',
    accent: 'border-[#2ED573]/35 hover:border-[#2ED573]',
    badgeColor: 'text-[#2ED573]',
  },
  {
    name: 'Maa Saraswati',
    hindi: 'ॐ ऐं सरस्वत्यै नमः',
    role: 'Wisdom, Speech, Jyotish & Creative Clarity',
    planet: 'Budh (Mercury) Grace',
    symbol: '📿',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
    badgeColor: 'text-[#FDE68A]',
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEITIES.map((deity, idx) => (
            <motion.div
              key={deity.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-2xl bg-[#140D09]/92 border ${deity.accent} p-6 transition-all shadow-lg flex flex-col justify-between gap-3`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${deity.badgeColor}`}>
                    {deity.planet}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-0.5">
                    {deity.name}
                  </h3>
                </div>
                <span className="text-2xl w-11 h-11 rounded-xl bg-[#090605] border border-[#2E2019] flex items-center justify-center shrink-0">
                  {deity.symbol}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{deity.role}</p>

              <div className="pt-3 border-t border-[#2E2019] font-hindi text-sm font-semibold text-[#FDE68A]">
                {deity.hindi}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
