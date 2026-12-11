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
    <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-cosmic-hero text-white py-14 lg:py-16 border-b border-[#2E2019]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Clean Uncluttered Editorial Typography (No overlap on wheel) */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-text-${slideIdx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A110C]/90 border border-[#FF9933]/35 text-[11px] font-bold tracking-[0.16em] uppercase text-[#FDE68A]">
                  <span className="h-2 w-2 rounded-full bg-[#FF9933] animate-pulse" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.06] tracking-tight text-white">
                  {currentSlide.headlineEn}
                </h1>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-md">
                  {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                    siteSettings.heroSubtitle
                  ) : (
                    <>
                      Guided by <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                      {currentSlide.description}
                    </>
                  )}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {currentSlide.pillars.map((pill) => (
                    <span
                      key={pill.label}
                      className={`px-3 py-1 rounded-full bg-[#140D09]/90 border border-[#2E2019] text-[11px] font-bold ${pill.color}`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#book"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FFB35C] hover:brightness-110 text-[#090605] font-bold text-sm transition-all shadow-lg shadow-[#FF9933]/25"
              >
                Book LIVE Session
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1A110C]/90 hover:bg-[#261811] border border-[#FF9933]/30 text-zinc-100 font-semibold text-sm transition-colors"
              >
                Explore Services
              </a>
              <a
                href={siteSettings?.instagramUrl || CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-3 rounded-xl bg-[#1A110C]/90 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] hover:border-[#FF9933]/40 transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteSettings?.youtubeUrl || CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-3 rounded-xl bg-[#1A110C]/90 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] hover:border-[#FF9933]/40 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[11px] font-semibold text-zinc-400 border-t border-[#2E2019]/70">
              <span className="inline-flex items-center gap-1.5 text-[#FDE68A]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
                Lahiri Chitrapaksha Jyotish
              </span>
              <span>• Handmade Vastu Art</span>
              <span>• 1-on-1 Live Video</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Full Celestial Horoscope Wheel Halo + 3-Card Perspective Depth Carousel */}
          <div className="lg:col-span-7 relative flex flex-col items-center justify-center py-6">
            {/* Ambient Gold & Saffron Halo */}
            <div
              className="pointer-events-none absolute w-[480px] h-[480px] sm:w-[560px] sm:h-[560px] rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,153,51,0.5) 0%, rgba(46,213,115,0.12) 48%, transparent 72%)',
              }}
            />

            {/* Full Visible Rotating Horoscope Wheel Centered Behind Showcase */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-75">
              <HoroscopeWheel className="w-[380px] h-[380px] sm:w-[510px] sm:h-[510px]" />
            </div>

            {/* 3-Card Depth Perspective Carousel */}
            <div className="relative z-10 w-full max-w-[540px] h-[390px] sm:h-[430px] flex items-center justify-center">
              {/* Previous Card (Left Peek) */}
              <button
                type="button"
                onClick={() => setSlideIdx(prevIdx)}
                aria-label={`Previous: ${HERO_SLIDES[prevIdx].title}`}
                className="hidden sm:block absolute left-0 w-[190px] h-[290px] rounded-2xl overflow-hidden border border-[#FF9933]/30 bg-[#140D09] shadow-xl -rotate-6 -translate-x-2 opacity-60 hover:opacity-90 transition-all cursor-pointer"
              >
                <img
                  src={HERO_SLIDES[prevIdx].image}
                  alt={HERO_SLIDES[prevIdx].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#090605]/45" />
              </button>

              {/* Next Card (Right Peek) */}
              <button
                type="button"
                onClick={() => setSlideIdx(nextIdx)}
                aria-label={`Next: ${HERO_SLIDES[nextIdx].title}`}
                className="hidden sm:block absolute right-0 w-[190px] h-[290px] rounded-2xl overflow-hidden border border-[#2ED573]/30 bg-[#140D09] shadow-xl rotate-6 translate-x-2 opacity-60 hover:opacity-90 transition-all cursor-pointer"
              >
                <img
                  src={HERO_SLIDES[nextIdx].image}
                  alt={HERO_SLIDES[nextIdx].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#090605]/45" />
              </button>

              {/* Center Active Arch-Framed Card */}
              <div className="relative z-20 w-[290px] sm:w-[340px] h-[375px] sm:h-[415px] p-2 rounded-[2rem] bg-gradient-to-b from-[#2E1C12]/95 via-[#140D09]/95 to-[#090605] border-2 border-[#FF9933]/55 shadow-[0_25px_70px_-10px_rgba(0,0,0,0.85)]">
                <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-[#090605]">
                  <AnimatePresence mode="wait">
                    <motion.a
                      key={currentSlide.title}
                      href={currentSlide.href}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55 }}
                      className="block relative w-full h-full group"
                    >
                      <img
                        src={currentSlide.image}
                        alt={currentSlide.title}
                        className="w-full h-full object-cover animate-ken-burns"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090605] via-[#090605]/25 to-black/20" />

                      <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full bg-[#090605]/80 backdrop-blur-md border border-[#FF9933]/40 text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                          {currentSlide.tab}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#090605]/80 text-[10px] font-bold text-zinc-300">
                          0{slideIdx + 1} / 0{HERO_SLIDES.length}
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF9933]">
                          {currentSlide.tag}
                        </div>
                        <h2 className="font-serif italic text-xl sm:text-2xl font-bold text-white leading-snug">
                          {currentSlide.title}
                        </h2>
                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FDE68A] group-hover:translate-x-1 transition-transform pt-0.5">
                          Explore <ArrowUpRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </motion.a>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Clean Controls Below Showcase */}
            <div className="relative z-20 mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSlideIdx(prevIdx)}
                aria-label="Previous slide"
                className="p-2 rounded-full bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-zinc-200 hover:text-[#FF9933] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.tab}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show ${s.tab}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx
                        ? 'w-8 bg-[#FF9933]'
                        : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSlideIdx(nextIdx)}
                aria-label="Next slide"
                className="p-2 rounded-full bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-zinc-200 hover:text-[#FF9933] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
