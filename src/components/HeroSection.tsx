import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ArrowUpRight, Compass } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import HoroscopeWheel, { RASHI_INSIGHTS, type RashiInsight } from './HoroscopeWheel';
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
  const [activeRashi, setActiveRashi] = useState<RashiInsight>(RASHI_INSIGHTS[0]);
  const [quickName, setQuickName] = useState('');
  const [quickDob, setQuickDob] = useState('1995-08-15');
  const [quickTime, setQuickTime] = useState('07:30');
  const [quickPlace, setQuickPlace] = useState('New Delhi');

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const prevIdx = (slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
  const nextIdx = (slideIdx + 1) % HERO_SLIDES.length;

  const handleQuickKundali = (e: React.FormEvent) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('astroav:kundali', {
        detail: {
          name: quickName.trim() || 'Native',
          dob: quickDob || '1995-08-15',
          time: quickTime || '07:30',
          place: quickPlace.trim() || 'New Delhi, India',
        },
      })
    );
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-cosmic-hero text-white pt-10 pb-8 lg:pt-14 lg:pb-10 border-b border-[#2E2019]">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        {/* 3-COLUMN COMPOSITION: Texts | Interactive Wheel | Temple-Arch Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* 1. LEFT: Crisp Editorial Texts & CTAs */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`hero-text-${slideIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="space-y-3.5"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A110C]/90 border border-[#FF9933]/35 text-[10px] font-bold tracking-[0.15em] uppercase text-[#FDE68A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF9933] animate-pulse" />
                  <span>{CONTACT.brand} · {currentSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl xl:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-white">
                  {currentSlide.headlineEn}
                </h1>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {slideIdx === 0 && siteSettings?.heroSubtitle ? (
                    siteSettings.heroSubtitle
                  ) : (
                    <>
                      Guided by <strong className="text-white">{CONTACT.panditName}</strong> —{' '}
                      {currentSlide.description}
                    </>
                  )}
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 pt-1">
                  {currentSlide.pillars.map((pill) => (
                    <span
                      key={pill.label}
                      className={`px-2.5 py-1 rounded-full bg-[#140D09]/90 border border-[#2E2019] text-[10px] font-bold ${pill.color}`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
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
                Services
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

          {/* 2. CENTER: Interactive Rotating Horoscope Wheel + Live Rashi Insight */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative">
            <div
              className="pointer-events-none absolute top-4 w-[320px] h-[320px] rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,153,51,0.55) 0%, rgba(253,230,138,0.15) 55%, transparent 75%)',
              }}
            />
            <div className="relative z-10 flex items-center justify-center">
              <HoroscopeWheel
                className="w-[275px] h-[275px] sm:w-[325px] sm:h-[325px]"
                selectedRashi={activeRashi.name}
                onSelectRashi={setActiveRashi}
              />
            </div>

            {/* Interactive Rashi Insight Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRashi.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="relative z-10 mt-3 w-full max-w-[330px] rounded-2xl bg-[#140D09]/90 backdrop-blur-md border border-[#FF9933]/35 px-4 py-3 text-center shadow-lg"
              >
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#FF9933]">
                  <span>
                    {activeRashi.symbol} {activeRashi.name} ({activeRashi.english})
                  </span>
                  <span className="text-[#FDE68A]">{activeRashi.planet}</span>
                </div>
                <p className="text-[11px] text-zinc-200 mt-1 leading-snug">
                  {activeRashi.insight}
                </p>
                <div className="text-[10px] text-zinc-400 mt-1">
                  Tap any Rashi on the wheel for instant insight
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. RIGHT: Crisp Temple-Arch Showcase Frame */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="w-full max-w-[340px] p-2 rounded-t-[11rem] rounded-b-3xl bg-gradient-to-b from-[#FF9933]/40 via-[#2B1910]/90 to-[#090605] border border-[#FF9933]/45 shadow-[0_25px_60px_-15px_rgba(255,153,51,0.25)]">
              <div className="relative h-[375px] sm:h-[405px] rounded-t-[10.5rem] rounded-b-2xl overflow-hidden bg-[#090605]">
                <AnimatePresence mode="wait">
                  <motion.a
                    key={currentSlide.title}
                    href={currentSlide.href}
                    initial={{ opacity: 0, scale: 1.05 }}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090605] via-[#090605]/20 to-transparent" />

                    <div className="absolute top-6 inset-x-0 flex justify-center">
                      <span className="px-3 py-1 rounded-full bg-[#090605]/80 backdrop-blur-md border border-[#FF9933]/40 text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                        {currentSlide.tab}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 pb-11 text-center space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF9933]">
                        {currentSlide.tag}
                      </div>
                      <h2 className="font-serif italic text-xl sm:text-2xl font-bold text-white leading-snug">
                        {currentSlide.title}
                      </h2>
                    </div>
                  </motion.a>
                </AnimatePresence>

                <div className="absolute bottom-3.5 left-5 z-10 flex items-center gap-1.5">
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
                    className="p-1.5 rounded-full bg-[#090605]/80 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx(nextIdx)}
                    aria-label="Next slide"
                    className="p-1.5 rounded-full bg-[#090605]/80 hover:bg-[#FF9933] text-white hover:text-[#090605] border border-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM 1-LINE INSTANT LAHIRI KUNDALI LAUNCHER BAR */}
        <form
          onSubmit={handleQuickKundali}
          className="rounded-2xl bg-[#140D09]/90 backdrop-blur-md border border-[#FF9933]/35 p-3 sm:p-4 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center"
        >
          <div className="lg:col-span-3 flex items-center gap-2 text-xs font-bold text-[#FDE68A] px-1">
            <Compass className="w-4 h-4 text-[#FF9933] shrink-0" />
            <span>Instant Lahiri Kundali</span>
          </div>
          <input
            type="text"
            value={quickName}
            onChange={(e) => setQuickName(e.target.value)}
            placeholder="Your Name"
            className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-xs focus:outline-none focus:border-[#FF9933]"
          />
          <input
            type="date"
            value={quickDob}
            onChange={(e) => setQuickDob(e.target.value)}
            aria-label="Date of Birth"
            className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-xs focus:outline-none focus:border-[#FF9933]"
          />
          <input
            type="time"
            value={quickTime}
            onChange={(e) => setQuickTime(e.target.value)}
            aria-label="Birth Time"
            className="lg:col-span-1 px-2.5 py-2 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-xs focus:outline-none focus:border-[#FF9933]"
          />
          <input
            type="text"
            value={quickPlace}
            onChange={(e) => setQuickPlace(e.target.value)}
            placeholder="Birth City"
            className="lg:col-span-2 px-3 py-2 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-xs focus:outline-none focus:border-[#FF9933]"
          />
          <button
            type="submit"
            className="lg:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-xs transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Generate Chart
          </button>
        </form>
      </div>
    </section>
  );
}
