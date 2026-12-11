import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import { CONTACT, EXPERTISE_AREAS, TESTIMONIALS, buildWhatsAppUrl } from '../data/astroData';
import type { TestimonialItem } from '../hooks/useSiteData';

export default function AboutAndMediaSection({
  testimonials = TESTIMONIALS,
  showAbout = true,
  showTestimonials = true,
  philosophyQuote,
  gurujiPhotoUrl,
}: {
  testimonials?: TestimonialItem[];
  showAbout?: boolean;
  showTestimonials?: boolean;
  philosophyQuote?: string;
  gurujiPhotoUrl?: string;
}) {
  return (
    <>
      {showAbout && (
      <section id="about" className="py-24 lg:py-28 bg-cosmic-deep text-white border-t border-[#2E2019]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Philosophy & Narrative */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
                <span>From {CONTACT.panditName}’s Desk · Philosophy</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-white">
                Ancient Wisdom.{' '}
                <em className="italic text-[#FF9933]">Spiritual Awareness.</em>{' '}
                Balanced Living.
              </h2>

              <blockquote className="border-y border-[#2E2019] py-4 font-serif italic text-xl sm:text-2xl text-[#FDE68A] leading-relaxed">
                “{philosophyQuote || CONTACT.philosophy}”
              </blockquote>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                {CONTACT.aboutSummary}
              </p>

              {/* Areas of Expertise */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EXPERTISE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl bg-[#140D09]/90 border border-[#2E2019] px-3.5 py-2.5 text-xs font-semibold text-zinc-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FF9933] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(`Namaste Pt. Ashish Bhardwaj! I want to book a consultation with ${CONTACT.brand}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold transition-colors"
                >
                  Book LIVE Session ↗
                </a>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] text-xs font-semibold"
                >
                  <InstagramIcon className="w-4 h-4" />
                  {CONTACT.handle}
                </a>
                <a
                  href={CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-300 hover:text-[#FF9933] text-xs font-semibold"
                >
                  <YoutubeIcon className="w-4 h-4" />
                  @astroaashish
                </a>
              </div>
            </motion.div>

            {/* Right: Single Well-Positioned Portrait with Corner Brackets */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-sm p-2 rounded-2xl bg-[#140D09] border border-[#2E2019] shadow-2xl">
                <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[#FF9933]" />
                <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[#2ED573]" />
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={gurujiPhotoUrl || '/images/pt-ashish-namaste.jpg'}
                    alt="Pt. Ashish Bhardwaj - Astro AV Service"
                    className="w-full h-[430px] object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090605] via-[#090605]/80 to-transparent p-5 pt-14 text-center">
                    <div className="font-hindi text-lg font-bold text-[#FDE68A]">
                      {CONTACT.panditNameHindi}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-zinc-300 mt-0.5">
                      {CONTACT.panditName} · {CONTACT.brand}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      )}

      {showTestimonials && testimonials.length > 0 && (
      <section className="py-24 bg-cosmic-indigo text-white border-t border-[#2E2019]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-[#2ED573]" />
              <span>Voices of Progress · Client Experiences</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Trusted Guidance, <em className="italic text-[#FF9933]">Real Balance.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Tall Featured Quote Left */}
            <div className="lg:col-span-5 bg-[#140D09]/92 border border-[#2E2019] rounded-2xl p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF9933]">
                  01 · {testimonials[0]?.topic}
                </span>
                <p className="font-serif italic text-2xl text-zinc-100 leading-relaxed">
                  “{testimonials[0]?.quote}”
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#2E2019]">
                <div className="font-bold text-white text-sm">{testimonials[0]?.name}</div>
                <div className="text-xs text-zinc-400">{testimonials[0]?.city}</div>
              </div>
            </div>

            {/* 2 Stacked Quotes Right */}
            <div className="lg:col-span-7 space-y-6">
              {testimonials.slice(1).map((t, i) => (
                <div
                  key={t.name}
                  className="bg-[#140D09]/92 border border-[#2E2019] rounded-2xl p-7 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#2ED573]">
                      0{i + 2} · {t.topic}
                    </span>
                    <p className="font-serif italic text-xl text-zinc-200 leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#2E2019] flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{t.name}</span>
                    <span className="text-zinc-400">{t.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
