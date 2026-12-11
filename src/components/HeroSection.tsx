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

  return (
    <section className="relative min-h-[84vh] flex items-center overflow-hidden bg-cosmic-hero text-white py-12 lg:py-16 border-b border-[#2E2019]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55" />

      {/* Warm Saffron Aura behind Left Horoscope Wheel */}
      <div
        className="pointer-events-none absolute -left-36 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,153,51,0.55) 0%, transparent 70%)' }}
      />

      {/* Giant Half-Visible Rotating Horoscope Wheel on Left Edge (580x580px) */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] opacity-95"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 38%, rgba(0,0,0,0.98) 52%, rgba(0,0,0,0.48) 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 38%, rgba(0,0,0,0.98) 52%, rgba(0,0,0,0.48) 88%, transparent 100%)',
        }}
      >
        <HoroscopeWheel className="w-[460px] h-[460px] sm:w-[590px] sm:h-[590px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* LEFT COLUMN (Over Half-Wheel Sweep — Compact Rotating Hero Carousel) */}
          <div className="lg:col-span-6 space-y-6 lg:pl-36 xl:pl-44">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-text-${slideIdx}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-4 max-w-md"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A110C]/85 border border-[#FF9933]/35 text-[11px] font-bold tracking-[0.15em] uppercase text-[#FDE68A] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#FF9933] animate-pulse" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.15rem] font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm">
                  {currentSlide.headlineEn}
                </h1>

                <p className="text-sm text-zinc-200 leading-relaxed">
                  {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                    siteSettings.heroSubtitle
                  ) : (
                    <>
                      By <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                      {currentSlide.description}
                    </>
                  )}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {currentSlide.pillars.map((pill) => (
                    <span
                      key={pill.label}
                      className={`px-3 py-1 rounded-lg bg-[#140D09]/85 border border-[#2E2019] text-[11px] font-bold ${pill.color}`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FFB35C] hover:brightness-110 text-[#090605] font-bold text-sm transition-all shadow-lg shadow-[#FF9933]/25"
              >
                Explore Services
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#1A110C]/90 hover:bg-[#261811] border border-[#FF9933]/25 text-zinc-100 font-semibold text-sm transition-colors"
              >
                Meet {CONTACT.panditName}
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

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[11px] font-semibold text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
                Lahiri Chitrapaksha Jyotish
              </span>
              <span>• Handmade Vastu Art</span>
              <span>• 1-on-1 Live Guidance</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Luxury Multi-Layered Cinematic Showcase */}
          <div className="lg:col-span-6 relative">
            {/* Ambient Saffron Glow behind Card */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(255,153,51,0.45) 0%, rgba(46,213,115,0.12) 45%, transparent 72%)',
              }}
            />

            <div className="relative p-2.5 rounded-3xl bg-gradient-to-br from-[#2B1910]/90 via-[#140D09]/95 to-[#0B0604] border border-[#FF9933]/35 shadow-[0_25px_70px_-15px_rgba(255,153,51,0.25)]">
              <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-5 h-5 border-t-2 border-l-2 border-[#FF9933] rounded-tl-md" />
              <span className="pointer-events-none absolute -top-1.5 -right-1.5 w-5 h-5 border-t-2 border-r-2 border-[#FDE68A]/70 rounded-tr-md" />
              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-5 h-5 border-b-2 border-l-2 border-[#FDE68A]/70 rounded-bl-md" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-2 border-r-2 border-[#2ED573] rounded-br-md" />

              <div className="relative h-[370px] sm:h-[430px] rounded-2xl overflow-hidden bg-[#090605]">
                <AnimatePresence mode="wait">
                  <motion.a
                    key={currentSlide.title}
                    href={currentSlide.href}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65 }}
                    className="block relative w-full h-full group"
                  >
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      className="w-full h-full object-cover animate-ken-burns"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090605] via-[#090605]/30 to-black/25" />

                    {/* Top Floating Overlay */}
                    <div className="absolute inset-x-0 top-0 p-4 sm:p-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#090605]/75 backdrop-blur-md border border-[#FF9933]/40 text-[11px] font-bold text-[#FDE68A]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2ED573] animate-pulse" />
                        {currentSlide.tab} Showcase
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#090605]/75 backdrop-blur-md border border-white/10 text-[11px] font-bold text-zinc-300">
                        0{slideIdx + 1} / 0{HERO_SLIDES.length}
                      </span>
                    </div>

                    {/* Bottom Glass Caption */}
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 pb-12">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF9933]">
                        {currentSlide.tag}
                      </span>
                      <div className="flex items-end justify-between gap-4 mt-1">
                        <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-white leading-tight">
                          {currentSlide.title}
                        </h2>
                        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#FDE68A] group-hover:translate-x-1 transition-transform shrink-0">
                          Explore <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.a>
                </AnimatePresence>

                {/* Sleek Carousel Dots inside Bottom Bar */}
                <div className="absolute bottom-4 left-5 sm:left-6 z-10 flex items-center gap-2">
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
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#090605]/75 backdrop-blur-md hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#090605]/75 backdrop-blur-md hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
