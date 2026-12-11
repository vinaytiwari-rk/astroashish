import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Heart, Briefcase, Compass, Hash, Sun, Layers, Flame,
  Gem, Coins, HelpCircle, BookOpen, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { SERVICES, buildWhatsAppUrl, type ServiceCategory, type ServiceItem } from '../data/astroData';

const ICON_MAP: Record<string, typeof Sparkles> = {
  'live-kundali': Sun,
  'prashna-kundali': HelpCircle,
  'tarot-reading': Layers,
  'reiki-healing': Flame,
  'crystal-healing': Gem,
  'kodi-vidya': Coins,
  'marriage-milan': Heart,
  'career-finance': Briefcase,
  'love-guidance': Sparkles,
  numerology: Hash,
  dowsing: Compass,
  'other-astrology': BookOpen,
};

const CORE_PILLARS_TOP = [
  {
    num: '01.',
    color: 'text-[#FF4D4D]',
    borderHover: 'hover:border-[#FF4D4D]/50',
    title: 'LIVE Kundali & Prashna Analysis',
    desc: 'In-depth birth chart (Lagna, D-9, Dasha) and instant Prashna Kundali readings for Career, Marriage, Love, and Finance—even without exact birth time.',
    image: '/images/cosmic-temple-bg.jpg',
    cta: 'Explore Jyotish & Prashna →',
    href: '#services-explorer',
  },
  {
    num: '02.',
    color: 'text-[#5B9BFF]',
    borderHover: 'hover:border-[#5B9BFF]/50',
    title: 'Tarot, Kodi & Lo Shu Numerology',
    desc: 'Intuitive Tarot spreads, traditional Kodi divination, and Chaldean / Lo Shu Numerology decoding to align your name, numbers, and life decisions.',
    image: '/images/tarot-mystic.jpg',
    cta: 'Explore Tarot & Numerology →',
    href: '#numerology-tool',
  },
];

const CORE_PILLARS_BOTTOM = [
  {
    num: '03.',
    color: 'text-[#2ED573]',
    title: 'Reiki & Crystal Healing',
    desc: 'Restorative distance Reiki, 7-Chakra alignment, and energized natural healing crystals.',
    image: '/images/reiki-crystals.jpg',
    href: '#spiritual-store',
  },
  {
    num: '04.',
    color: 'text-[#FF9933]',
    title: 'Handmade Vastu Paintings',
    desc: 'Sunrise Art, Yantra Art, 7 Horses & custom room-matched Vastu canvases.',
    image: '/images/vastu-sunrise-art.jpg',
    href: '#vastu-remedies',
  },
  {
    num: '05.',
    color: 'text-[#5B9BFF]',
    title: 'Aura & Dowsing Guidance',
    desc: 'Reflective L-Rod & pendulum dowsing for homes, offices, and personal energy.',
    image: '/images/kodi-prashna.jpg',
    href: '#services-explorer',
  },
];

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Vedic & Prashna',
  'Tarot & Kodi',
  'Reiki & Crystal Healing',
];

export default function ServicesSection({
  services = SERVICES,
}: {
  services?: ServiceItem[];
}) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [selectedId, setSelectedId] = useState<string>(services[0]?.id ?? '');

  const filteredServices =
    activeCategory === 'All'
      ? services
      : services.filter((s) => s.categoryGroup === activeCategory);

  const activeService =
    filteredServices.find((s) => s.id === selectedId) ?? filteredServices[0];

  const handleCategoryChange = (cat: ServiceCategory) => {
    setActiveCategory(cat);
    const nextList =
      cat === 'All' ? services : services.filter((s) => s.categoryGroup === cat);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const ActiveIcon = ICON_MAP[activeService.id] ?? Sparkles;

  return (
    <section id="services" className="py-24 lg:py-28 bg-cosmic-indigo text-white border-t border-[#2E2019]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section Header + 2+3 Bento Core Pillars (Matching localhost:3000) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-[#FF4D4D]" />
                <span>Our Areas of Work · Five Core Pillars</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                Sacred Sciences &amp; <em className="italic text-[#FF9933]">Practical Remedies</em>
              </h2>
            </div>
            <a
              href="#services-explorer"
              className="text-sm font-semibold text-[#FF9933] hover:text-[#FFB35C] transition-colors"
            >
              Explore All 12 Modalities →
            </a>
          </div>

          {/* Top 2 Large Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {CORE_PILLARS_TOP.map((card, idx) => (
              <motion.a
                key={card.num}
                href={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group rounded-2xl overflow-hidden bg-[#140D09]/92 border border-[#2E2019] ${card.borderHover} transition-all flex flex-col`}
              >
                <div className="h-56 sm:h-64 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className={`font-serif text-sm font-bold ${card.color}`}>
                      {card.num}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-white">{card.title}</h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">{card.desc}</p>
                  </div>
                  <span className={`pt-2 text-xs font-bold ${card.color}`}>{card.cta}</span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Bottom 3 Compact Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_PILLARS_BOTTOM.map((card, idx) => (
              <motion.a
                key={card.num}
                href={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-2xl overflow-hidden bg-[#140D09]/92 border border-[#2E2019] hover:border-[#FF9933]/50 transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className={`font-serif text-sm font-bold ${card.color}`}>
                    {card.num}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Interactive 12-Modality Explorer */}
        <div id="services-explorer" className="pt-4">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF9933]">
              Interactive Consultation Explorer
            </span>
            <h3 className="font-serif text-3xl font-bold text-white">
              Choose a Modality for Details &amp; Booking
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#090605]'
                      : 'text-zinc-300 bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933]/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#FF9933]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              {filteredServices.map((service) => {
                const Icon = ICON_MAP[service.id] ?? Sparkles;
                const isSelected = activeService.id === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedId(service.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1F140E] border-[#FF9933] shadow-lg'
                        : 'bg-[#140D09]/80 border-[#2E2019] hover:border-[#FF9933]/40'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#FF9933] text-[#090605]'
                            : 'bg-[#1E130D] text-[#FF9933]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FDE68A]">
                          {service.categoryGroup}
                        </div>
                        <div className="font-serif font-bold text-lg text-white truncate">
                          {service.title}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full shrink-0 bg-[#1E130D] text-zinc-300 border border-[#2E2019]">
                      {service.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl overflow-hidden border border-[#2E2019] bg-[#140D09] shadow-2xl"
                >
                  <div className="relative h-60 sm:h-72 overflow-hidden">
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#140D09] via-[#140D09]/25 to-transparent" />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#090605]/85 border border-[#FF9933]/40 text-xs font-bold text-[#FDE68A]">
                      <ActiveIcon className="w-3.5 h-3.5 text-[#FF9933]" />
                      {activeService.categoryGroup}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9933]">
                        {activeService.badge}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-white mt-1">
                        {activeService.title}
                      </h3>
                    </div>

                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                      {activeService.description}
                    </p>

                    <div className="text-xs text-zinc-300 bg-[#090605]/60 rounded-xl p-3 border border-[#2E2019]">
                      <strong className="text-[#FF9933]">Details Needed:</strong>{' '}
                      {activeService.bookingNeeds}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {activeService.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200 bg-[#090605]/60 border border-[#2E2019] rounded-xl px-3 py-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2ED573] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={buildWhatsAppUrl(activeService.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold shadow-lg transition-colors"
                    >
                      Book {activeService.title}
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
