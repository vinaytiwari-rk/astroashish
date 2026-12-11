import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import HoroscopeWheel from './HoroscopeWheel';
import { CONTACT, type SiteSettings } from '../data/astroData';

const HERO_SLIDES = [
  {
    tab: 'Vastu',
    eyebrow: 'Ancient Wisdom · Balanced Living',
    headlineEn: (
      <>
        Align Your <em className="italic text-[#FF9933]">Energy,</em>{' '}
        Balance Your <em className="italic text-[#2ED573]">Space.</em>
      </>
    ),
    description:
      'Jyotish, Prashna, Tarot, Reiki, Crystal Healing, Dowsing & Handmade Vastu Art.',
    pillars: [
      { label: 'LIVE Kundali', color: 'text-[#FF9933]' },
      { label: 'Tarot & Kodi', color: 'text-[#5B9BFF]' },
      { label: 'Reiki & Vastu Art', color: 'text-[#2ED573]' },
    ],
    title: 'Sunrise Art — New Beginnings',
    tag: 'Handmade Vastu Art · Positivity',
    image: '/images/vastu-sunrise-art.jpg',
    href: '#vastu-remedies',
  },
  {
    tab: 'Jyotish',
    eyebrow: 'Lahiri Jyotish · Practical Remedies',
    headlineEn: (
      <>
        Decode Your <em className="italic text-[#FF9933]">Destiny</em>{' '}
        With <em className="italic text-[#2ED573]">Clarity.</em>
      </>
    ),
    description:
      '1-on-1 Janam Kundali, Marriage Milan, Career Guidance & Lo Shu Numerology.',
    pillars: [
      { label: 'Kundali Reading', color: 'text-[#FF9933]' },
      { label: 'Marriage Milan', color: 'text-[#5B9BFF]' },
      { label: 'Vedic & Lo Shu', color: 'text-[#2ED573]' },
    ],
    title: 'Sacred Yantra — Cosmic Alignment',
    tag: 'Jyotish & Sacred Geometry',
    image: '/images/vastu-yantra-art.jpg',
    href: '#numerology-tool',
  },
  {
    tab: 'Tarot',
    eyebrow: 'Intuitive Oracle · Tarot & Kodi',
    headlineEn: (
      <>
        Clear <em className="italic text-[#FF9933]">Answers</em> For{' '}
        Every <em className="italic text-[#2ED573]">Step.</em>
      </>
    ),
    description:
      'No birth time needed — Tarot Card Reading, Prashna Kundali & Kodi guidance.',
    pillars: [
      { label: 'Tarot Reading', color: 'text-[#FF9933]' },
      { label: 'Prashna Kundali', color: 'text-[#5B9BFF]' },
      { label: 'Kodi Divination', color: 'text-[#2ED573]' },
    ],
    title: 'Tarot, Prashna & Kodi Guidance',
    tag: 'Intuitive Readings · Clarity',
    image: '/images/tarot-mystic.jpg',
    href: '#services',
  },
  {
    tab: 'Healing',
    eyebrow: 'Aura · Dowsing · Sacred Art',
    headlineEn: (
      <>
        Purify Your <em className="italic text-[#FF9933]">Aura,</em>{' '}
        Energize <em className="italic text-[#2ED573]">Home.</em>
      </>
    ),
    description:
      'Reiki Healing, Crystal Therapy, Aura Dowsing & Custom Vastu Canvas Art.',
    pillars: [
      { label: 'Reiki & Crystals', color: 'text-[#FF9933]' },
      { label: 'Aura & Dowsing', color: 'text-[#5B9BFF]' },
      { label: 'Tantra & Ratna', color: 'text-[#2ED573]' },
    ],
    title: 'Reiki, Chakra & Crystal Healing',
    tag: 'Energy Balance · Calm Living',
    image: '/images/reiki-crystals.jpg',
    href: '#services',
  },
];

export default function HeroSection({
  siteSettings,
}: {
  siteSettings?: SiteSettings;
}) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const prevIdx = (slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
  const nextIdx = (slideIdx + 1) % HERO_SLIDES.length;

  return (
    <section className="relative overflow-hidden bg-transparent text-white pt-8 pb-10 lg:pt-10 lg:pb-12 border-b border-[#2E2019]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />

      {/* Giant Half-Visible Glowing Rotating Horoscope Wheel on Left Edge */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2]">
        <HoroscopeWheel className="w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] lg:w-[620px] lg:h-[620px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Starts right at the Wheel's outer edge: Heading Above -> Enlarged Image Carousel -> Subheading Below */}
        <div className="lg:pl-[260px] xl:pl-[280px] space-y-5">
          {/* 1. HEADING TEXT ABOVE IMAGES */}
          <div className="space-y-2.5 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-heading-${slideIdx}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="space-y-2"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A110C]/90 border border-[#FF9933]/35 text-[10px] font-bold tracking-[0.15em] uppercase text-[#FDE68A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF9933] animate-pulse" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.08] tracking-tight text-white">
                  {currentSlide.headlineEn}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 2. ENLARGED IMAGE CAROUSEL (Reaching up to the Wheel Edge) */}
          <div className="w-full p-2 rounded-2xl bg-[#140D09]/85 backdrop-blur-md border border-[#FF9933]/40 shadow-[0_25px_60px_-15px_rgba(255,153,51,0.22)]">
            <div className="relative h-[270px] sm:h-[340px] lg:h-[390px] rounded-xl overflow-hidden bg-[#090605]">
              <AnimatePresence mode="wait">
                <motion.a
                  key={currentSlide.title}
                  href={currentSlide.href}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="block relative w-full h-full group"
                >
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="w-full h-full object-cover object-center animate-ken-burns"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090605]/90 via-[#090605]/15 to-transparent" />

                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-lg bg-[#090605]/80 backdrop-blur-md border border-[#FF9933]/40 text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                      {currentSlide.tab}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 pb-10 space-y-0.5">
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9933]">
                      {currentSlide.tag}
                    </div>
                    <h2 className="font-serif italic text-lg sm:text-2xl font-bold text-white leading-snug">
                      {currentSlide.title}
                    </h2>
                  </div>
                </motion.a>
              </AnimatePresence>

              <div className="absolute bottom-3 left-5 z-10 flex items-center gap-1.5">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.tab}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show ${s.tab}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx
                        ? 'w-6 bg-[#FF9933]'
                        : 'w-1.5 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                ))}
              </div>

              <div className="absolute bottom-2.5 right-3.5 z-10 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSlideIdx(prevIdx)}
                  aria-label="Previous slide"
                  className="p-1.5 rounded-lg bg-[#090605]/80 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx(nextIdx)}
                  aria-label="Next slide"
                  className="p-1.5 rounded-lg bg-[#090605]/80 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 3. SUB-HEADING & CTAS BELOW IMAGES */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.p
                key={`hero-sub-${slideIdx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35 }}
                className="text-xs sm:text-sm text-zinc-200 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                  siteSettings.heroSubtitle
                ) : (
                  <>
                    Guided by <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                    {currentSlide.description}
                  </>
                )}
              </motion.p>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
              <a
                href="#book"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FFB35C] hover:brightness-110 text-[#090605] font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#FF9933]/25"
              >
                Book LIVE Session
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#1A110C]/90 hover:bg-[#261811] border border-[#FF9933]/30 text-zinc-100 font-semibold text-xs sm:text-sm transition-colors"
              >
                Explore Services
              </a>
              <a
                href={siteSettings?.instagramUrl || CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-xl bg-[#1A110C]/90 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteSettings?.youtubeUrl || CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2.5 rounded-xl bg-[#1A110C]/90 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
