import { motion } from 'framer-motion';
import { QUICK_CATEGORIES } from '../data/astroData';

function GraphicalCategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'jyotish':
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <circle cx="24" cy="24" r="19" stroke="#FFB35C" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="11" stroke="#FFF3C4" strokeWidth="1.2" strokeDasharray="2 3" />
          <path d="M24 5v38M5 24h38M10.5 10.5l27 27M37.5 10.5l-27 27" stroke="#FF9933" strokeWidth="1.1" />
          <circle cx="24" cy="24" r="3.5" fill="#FFB35C" />
        </svg>
      );
    case 'vastu':
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="3" stroke="#FFB35C" strokeWidth="1.8" />
          <polygon points="24,10 38,24 24,38 10,24" stroke="#FFF3C4" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="4" fill="#FF9933" />
        </svg>
      );
    case 'tantra':
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <polygon points="24,7 41,36 7,36" stroke="#FFB35C" strokeWidth="1.8" />
          <polygon points="24,41 41,12 7,12" stroke="#FFF3C4" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="3" fill="#FFB35C" />
        </svg>
      );
    case 'healing':
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <path d="M24 8C29 16 29 24 24 30C19 24 19 16 24 8Z" fill="#FFB35C" fillOpacity="0.35" stroke="#FFB35C" strokeWidth="1.6" />
          <path d="M12 28C17 22 22 25 24 31C18 33 14 31 12 28Z" stroke="#FFF3C4" strokeWidth="1.5" />
          <path d="M36 28C31 22 26 25 24 31C30 33 34 31 36 28Z" stroke="#FFF3C4" strokeWidth="1.5" />
          <circle cx="24" cy="36" r="2.5" fill="#FF9933" />
        </svg>
      );
    case 'gemstones':
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <polygon points="15,11 33,11 41,21 24,40 7,21" stroke="#FFB35C" strokeWidth="1.8" fill="#FF9933" fillOpacity="0.2" />
          <path d="M7 21h34M15 11l4 10 5 19 5-19 4-10" stroke="#FFF3C4" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-7 h-7" fill="none">
          <circle cx="24" cy="24" r="17" stroke="#FFB35C" strokeWidth="1.8" />
          <path d="M24 7a8.5 8.5 0 0 0 0 17 8.5 8.5 0 0 1 0 17" stroke="#FFF3C4" strokeWidth="1.6" />
          <circle cx="24" cy="15.5" r="2" fill="#FFB35C" />
          <circle cx="24" cy="32.5" r="2" fill="#FFF3C4" />
        </svg>
      );
  }
}

export default function QuickCategoryStrip() {
  return (
    <section className="py-8 bg-[#140D09] border-y border-[#FF9933]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {QUICK_CATEGORIES.map((cat, idx) => (
            <motion.a
              key={cat.id}
              href={cat.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
              className="group bg-[#140D09] rounded-2xl p-4 border border-[#FF9933]/30 hover:border-[#FFB35C] shadow-md transition-all text-center flex flex-col items-center justify-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-[#140D09] border border-[#FF9933]/45 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                <GraphicalCategoryIcon id={cat.id} />
              </div>
              <div className="font-display font-bold text-xs sm:text-sm text-[#FFF3C4] leading-tight">
                {cat.title}
              </div>
              <div className="text-[11px] font-medium text-[#E5C9A3]">{cat.sub}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
