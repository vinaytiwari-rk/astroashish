import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-react';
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
    href: '#tools',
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
    <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-[#090605] text-white py-14 lg:py-20 border-b border-[#2E2019]">
      {/* Full-Bleed Cinematic Background Image Carousel */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`hero-bg-${slideIdx}`}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="w-full h-full object-cover animate-ken-burns opacity-45"
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark Brown Cosmic Vignette Overlay for High Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#090605]/92 via-[#120A07]/70 to-[#090605]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090605] via-transparent to-[#090605]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* FRONT LEFT: Full Rotating Horoscope Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div
              className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,153,51,0.55) 0%, rgba(253,230,138,0.18) 55%, transparent 75%)',
              }}
            />
            <div className="relative z-10 flex items-center justify-center drop-shadow-[0_0_40px_rgba(255,153,51,0.25)]">
              <HoroscopeWheel className="w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[420px] lg:h-[420px]" />
            </div>
          </div>

          {/* FRONT RIGHT: Crisp Foreground Texts, CTAs & Minimal Controls */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-text-${slideIdx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140D09]/85 backdrop-blur-md border border-[#FF9933]/40 text-[11px] font-bold tracking-[0.16em] uppercase text-[#FDE68A]">
                  <span className="h-2 w-2 rounded-full bg-[#FF9933] animate-pulse" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-white drop-shadow-md">
                  {currentSlide.headlineEn}
                </h1>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                    siteSettings.heroSubtitle
                  ) : (
                    <>
                      Guided by <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                      {currentSlide.description}
                    </>
                  )}
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
                  {currentSlide.pillars.map((pill) => (
                    <span
                      key={pill.label}
                      className={`px-3 py-1 rounded-full bg-[#140D09]/85 backdrop-blur-md border border-[#FF9933]/25 text-xs font-bold ${pill.color}`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FFB35C] hover:brightness-110 text-[#090605] font-bold text-sm transition-all shadow-lg shadow-[#FF9933]/25"
              >
                Book LIVE Session
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#140D09]/85 backdrop-blur-md hover:bg-[#261811] border border-[#FF9933]/35 text-zinc-100 font-semibold text-sm transition-colors"
              >
                Explore Services
              </a>
              <a
                href={siteSettings?.instagramUrl || CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-3 rounded-xl bg-[#140D09]/85 backdrop-blur-md border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteSettings?.youtubeUrl || CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-3 rounded-xl bg-[#140D09]/85 backdrop-blur-md border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Subtle Background Theme Switcher + Trust Line (No 1/2/4 numbers) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4 pt-3 border-t border-[#2E2019]/80">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-zinc-300">
                <span className="inline-flex items-center gap-1.5 text-[#FDE68A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
                  {currentSlide.title}
                </span>
                <span className="text-zinc-500">•</span>
                <span>Lahiri Jyotish</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx(prevIdx)}
                  aria-label="Previous slide"
                  className="p-1.5 rounded-full bg-[#140D09]/85 border border-[#2E2019] hover:border-[#FF9933] text-zinc-200 hover:text-[#FF9933] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.tab}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show ${s.tab}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-7 bg-[#FF9933]'
                          : 'w-2 bg-white/35 hover:bg-white/65'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSlideIdx(nextIdx)}
                  aria-label="Next slide"
                  className="p-1.5 rounded-full bg-[#140D09]/85 border border-[#2E2019] hover:border-[#FF9933] text-zinc-200 hover:text-[#FF9933] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
