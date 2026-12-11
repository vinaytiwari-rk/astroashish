import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import HoroscopeWheel from './HoroscopeWheel';
import { CONTACT, type SiteSettings } from '../data/astroData';

const HERO_SLIDES = [
  {
    tab: 'Vastu & Energy',
    eyebrow: 'Ancient Wisdom & Balanced Living',
    headlineEn: (
      <>
        Align Your <em className="italic text-[#FF9933]">Energy,</em>{' '}
        Balance Your <em className="italic text-[#2ED573]">Space.</em>
      </>
    ),
    headlineHi: (
      <>
        अपनी <em className="italic text-[#FF9933]">ऊर्जा</em> संरेखित करें,{' '}
        अपना <em className="italic text-[#2ED573]">स्थान</em> संतुलित करें।
      </>
    ),
    description:
      'exploring Jyotish, Prashna Kundali, Tarot, Reiki, Crystal Healing, Kodi, Dowsing, and Handmade Vastu Paintings with clarity and spiritual positivity.',
    pillars: [
      { label: 'LIVE Kundali & Prashna', color: 'text-[#FF9933]' },
      { label: 'Tarot & Kodi', color: 'text-[#5B9BFF]' },
      { label: 'Reiki, Crystals & Vastu Art', color: 'text-[#2ED573]' },
    ],
    title: 'Sunrise Art — New Beginnings',
    tag: 'Handmade Vastu Art · Positivity',
    image: '/images/vastu-sunrise-art.jpg',
    href: '#vastu-remedies',
  },
  {
    tab: 'Jyotish & Kundali',
    eyebrow: 'Vedic Jyotish · Accurate Predictions & Remedies',
    headlineEn: (
      <>
        Decode Your <em className="italic text-[#FF9933]">Destiny,</em>{' '}
        Walk With <em className="italic text-[#2ED573]">Clarity.</em>
      </>
    ),
    headlineHi: (
      <>
        अपनी <em className="italic text-[#FF9933]">कुंडली</em> समझें,{' '}
        स्पष्टता से <em className="italic text-[#2ED573]">आगे बढ़ें।</em>
      </>
    ),
    description:
      '1-on-1 LIVE Janam Kundali Reading, Marriage & Kundali Milan, Career Finance Guidance, and Vedic & Lo Shu Compatibility grounded in Lahiri Jyotish.',
    pillars: [
      { label: 'LIVE Kundali Reading', color: 'text-[#FF9933]' },
      { label: 'Marriage & Career', color: 'text-[#5B9BFF]' },
      { label: 'Vedic & Lo Shu', color: 'text-[#2ED573]' },
    ],
    title: 'Sacred Yantra — Cosmic Alignment',
    tag: 'Jyotish & Sacred Geometry',
    image: '/images/vastu-yantra-art.jpg',
    href: '#tools',
  },
  {
    tab: 'Tarot & Prashna',
    eyebrow: 'Intuitive Oracle · Tarot, Prashna & Kodi',
    headlineEn: (
      <>
        Clear <em className="italic text-[#FF9933]">Answers</em> When{' '}
        Decisions <em className="italic text-[#2ED573]">Matter.</em>
      </>
    ),
    headlineHi: (
      <>
        जब निर्णय <em className="italic text-[#FF9933]">महत्वपूर्ण</em> हों,{' '}
        पाएं सटीक <em className="italic text-[#2ED573]">मार्गदर्शन।</em>
      </>
    ),
    description:
      'No birth time needed — receive focused insight for love, relationships, business, and urgent questions through Tarot Card Reading, Prashna Kundali & Kodi.',
    pillars: [
      { label: 'Tarot Card Reading', color: 'text-[#FF9933]' },
      { label: 'Prashna Kundali', color: 'text-[#5B9BFF]' },
      { label: 'Kodi & Compatibility', color: 'text-[#2ED573]' },
    ],
    title: 'Tarot, Prashna & Kodi Guidance',
    tag: 'Intuitive Readings · Clarity',
    image: '/images/tarot-mystic.jpg',
    href: '#services',
  },
  {
    tab: 'Reiki & Crystals',
    eyebrow: 'Energy Healing · Aura, Dowsing & Sacred Art',
    headlineEn: (
      <>
        Purify Your <em className="italic text-[#FF9933]">Aura,</em>{' '}
        Energize Your <em className="italic text-[#2ED573]">Home.</em>
      </>
    ),
    headlineHi: (
      <>
        अपनी <em className="italic text-[#FF9933]">आभा</em> शुद्ध करें,{' '}
        घर में <em className="italic text-[#2ED573]">सकारात्मकता</em> लाएं।
      </>
    ),
    description:
      'Balance chakras and living spaces with Reiki Energy Healing, Crystal Therapy, Aura Assessment & Dowsing, Tantra-Mantra-Ratna, and Custom Vastu Canvas Art.',
    pillars: [
      { label: 'Reiki & Crystal Healing', color: 'text-[#FF9933]' },
      { label: 'Aura & Dowsing', color: 'text-[#5B9BFF]' },
      { label: 'Tantra, Mantra & Ratna', color: 'text-[#2ED573]' },
    ],
    title: 'Reiki, Chakra & Crystal Healing',
    tag: 'Energy Balance · Calm Living',
    image: '/images/reiki-crystals.jpg',
    href: '#services',
  },
];

export default function HeroSection({
  siteSettings,
  lang = 'en',
}: {
  siteSettings?: SiteSettings;
  lang?: 'en' | 'hi';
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
    <section className="relative min-h-[80vh] flex flex-col justify-between overflow-hidden bg-cosmic-hero text-white">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-65" />

      {/* Giant Half-Visible Rotating Horoscope Wheel on Left Edge (580x580px) */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] opacity-85"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent 40%, rgba(0,0,0,0.95) 54%, rgba(0,0,0,0.22) 86%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 40%, rgba(0,0,0,0.95) 54%, rgba(0,0,0,0.22) 86%, transparent 100%)',
        }}
      >
        <HoroscopeWheel className="w-[460px] h-[460px] sm:w-[580px] sm:h-[580px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* LEFT COLUMN (Over Half-Wheel Sweep — Rotating Hero Carousel) */}
          <div className="lg:col-span-6 space-y-6 lg:pl-28 xl:pl-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-text-${slideIdx}-${lang}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-5"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-300">
                  <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-bold leading-[1.08] tracking-tight text-white">
                  {lang === 'hi' ? currentSlide.headlineHi : currentSlide.headlineEn}
                </h1>

                <p className="text-sm sm:text-base text-zinc-200 max-w-xl leading-relaxed">
                  {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                    siteSettings.heroSubtitle
                  ) : (
                    <>
                      Guided by <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                      {currentSlide.description}
                    </>
                  )}
                </p>

                <div className="text-xs font-semibold tracking-wide text-zinc-300">
                  {currentSlide.pillars.map((pill, i) => (
                    <span key={pill.label}>
                      {i > 0 && ' · '}
                      <span className={pill.color}>{pill.label}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Carousel Slide Switcher Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.tab}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'bg-[#FF9933]/20 text-[#FF9933] border border-[#FF9933]/60'
                      : 'bg-[#140D09]/70 text-zinc-400 border border-[#2E2019] hover:text-white'
                  }`}
                >
                  {s.tab}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm transition-colors shadow-lg shadow-[#FF9933]/20"
              >
                Explore Services ↗
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1A110C]/85 hover:bg-[#261811] border border-[#2E2019] text-zinc-200 font-semibold text-sm transition-colors"
              >
                Meet {CONTACT.panditName}
              </a>
              <a
                href={siteSettings?.instagramUrl || CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg bg-[#1A110C]/85 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteSettings?.youtubeUrl || CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2.5 rounded-lg bg-[#1A110C]/85 border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Framed Cinematic Carousel */}
          <div className="lg:col-span-6">
            <div className="relative p-2 rounded-2xl bg-[#140D09]/85 border border-[#2E2019] shadow-2xl">
              <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#FF9933]" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#2ED573]" />

              <div className="relative h-[340px] sm:h-[400px] rounded-xl overflow-hidden bg-[#090605]">
                <AnimatePresence mode="wait">
                  <motion.a
                    key={currentSlide.title}
                    href={currentSlide.href}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65 }}
                    className="block relative w-full h-full"
                  >
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      className="w-full h-full object-cover animate-ken-burns"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090605] via-[#090605]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9933]">
                        {currentSlide.tag}
                      </span>
                      <h2 className="font-serif italic text-2xl sm:text-3xl font-bold text-white mt-1">
                        {currentSlide.title}
                      </h2>
                    </div>
                  </motion.a>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#090605]/70 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-[#2E2019] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#090605]/70 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-[#2E2019] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Hero Story Tabs */}
      <div className="relative z-10 border-t border-[#2E2019] bg-[#090605]/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 divide-x divide-[#2E2019]">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === slideIdx;
            return (
              <button
                key={slide.tab}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className="relative py-3.5 px-4 text-left transition-colors hover:bg-white/[0.03] cursor-pointer"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                  0{idx + 1}
                </div>
                <div
                  className={`font-serif text-sm sm:text-base font-bold truncate ${
                    active ? 'text-[#FF9933]' : 'text-zinc-300'
                  }`}
                >
                  {slide.tab}
                </div>
                {active && (
                  <motion.div
                    key={slideIdx}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4.8, ease: 'linear' }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF9933] origin-left"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
