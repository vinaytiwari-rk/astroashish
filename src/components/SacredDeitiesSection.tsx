import { motion } from 'framer-motion';

const DEITIES = [
  {
    id: 'shiva',
    name: 'Bhagwan Shiva',
    hindi: 'ॐ नमः शिवाय',
    role: 'Transformation, Meditation & Cosmic Balance',
    planet: 'Surya & Chandra Grace',
    image: '/images/deity-shiva.jpg',
    badgeColor: 'text-[#5B9BFF]',
    accent: 'border-[#5B9BFF]/35 hover:border-[#5B9BFF]',
  },
  {
    id: 'vishnu',
    name: 'Lord Vishnu',
    hindi: 'ॐ नमो भगवते वासुदेवाय',
    role: 'Dharma, Preservation & Divine Order',
    planet: 'Guru (Jupiter) Grace',
    image: '/images/deity-vishnu.jpg',
    badgeColor: 'text-[#FF9933]',
    accent: 'border-[#FF9933]/35 hover:border-[#FF9933]',
  },
  {
    id: 'laxmi',
    name: 'Maa Laxmi',
    hindi: 'ॐ श्रीं महालक्ष्म्यै नमः',
    role: 'Abundance, Harmony & Sacred Prosperity',
    planet: 'Shukra (Venus) Grace',
    image: '/images/deity-laxmi.jpg',
    badgeColor: 'text-[#FDE68A]',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
  },
  {
    id: 'durga',
    name: 'Maa Durga',
    hindi: 'ॐ दुं दुर्गायै नमः',
    role: 'Courage, Protection & Inner Strength',
    planet: 'Mangal & Rahu Balance',
    image: '/images/deity-durga.jpg',
    badgeColor: 'text-[#FF4D4D]',
    accent: 'border-[#FF4D4D]/35 hover:border-[#FF4D4D]',
  },
  {
    id: 'ganesh',
    name: 'Bhagwan Ganesh',
    hindi: 'ॐ गं गणपतये नमः',
    role: 'Auspicious Beginnings & Remover of Obstacles',
    planet: 'Ketu & Budh Grace',
    image: '/images/deity-ganesh.jpg',
    badgeColor: 'text-[#2ED573]',
    accent: 'border-[#2ED573]/35 hover:border-[#2ED573]',
  },
  {
    id: 'saraswati',
    name: 'Maa Saraswati',
    hindi: 'ॐ ऐं सरस्वत्यै नमः',
    role: 'Wisdom, Speech, Jyotish & Creative Clarity',
    planet: 'Budh (Mercury) Grace',
    image: '/images/deity-saraswati.jpg',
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
              className={`group rounded-2xl overflow-hidden bg-[#140D09]/92 border ${deity.accent} transition-all shadow-xl flex flex-col justify-between`}
            >
              <div className="relative h-64 overflow-hidden bg-[#090605] border-b border-[#2E2019]">
                <img
                  src={deity.image}
                  alt={deity.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#140D09] to-transparent" />
              </div>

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
