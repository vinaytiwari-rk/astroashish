import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, X, ShieldAlert } from 'lucide-react';
import {
  CONSULTATION_STEPS,
  KNOWLEDGE_ARTICLES,
  type KnowledgeArticle,
} from '../data/astroData';

export default function KnowledgeAndProcessSection() {
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  return (
    <>
      {/* 06 How Consultation Works */}
      <section className="py-16 sm:py-20 bg-[#090605] text-[#FFF3C4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFB35C]">
              Simple &amp; Transparent Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              How Your Consultation Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CONSULTATION_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-white/5 border border-[#FFB35C]/30 p-5 space-y-2"
              >
                <div className="font-display text-2xl font-extrabold text-[#FFB35C]">
                  {item.step}
                </div>
                <div className="font-display font-bold text-base text-white">
                  {item.title}
                </div>
                <p className="text-xs text-[#F5E6D3]/80 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Trust, Safety & Transparency Banner from Blueprint Page 5 */}
          <div className="mt-8 rounded-2xl bg-[#140D09] border border-[#FF9933]/35 p-4 sm:p-5 flex items-start gap-3 text-xs text-[#F5E6D3]/85">
            <ShieldAlert className="w-5 h-5 text-[#FFB35C] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#FFF3C4]">Trust &amp; Transparency:</strong> Aura
              checking, dowsing, Reiki, and chakra awareness are offered as spiritual,
              wellness, and reflective practices—not medical diagnosis. We do not promise
              guaranteed outcomes, cures, wealth, or marriage.
            </p>
          </div>
        </div>
      </section>

      {/* 07 Knowledge Centre */}
      <section
        id="knowledge-centre"
        className="py-16 sm:py-24 bg-[#1A110C] text-white border-b border-[#2E2019]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF9933]">
                <BookOpen className="w-3.5 h-3.5" />
                Astro AV Service Knowledge Centre
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
                Jyotish, Vastu &amp; Shastra Explainers
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-md">
              Source-based educational articles designed to build awareness and clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KNOWLEDGE_ARTICLES.map((art, idx) => (
              <motion.button
                key={art.id}
                type="button"
                onClick={() => setActiveArticle(art)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="text-left group bg-[#140D09] rounded-2xl p-6 border border-[#2E2019] hover:border-[#FF9933] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FFF3C4] text-[#FF9933]">
                      {art.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#8C522B]">
                      <Clock className="w-3 h-3" />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white leading-snug mb-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">{art.summary}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#FF9933] group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#140D09] text-white rounded-3xl p-7 sm:p-9 shadow-2xl border-2 border-[#FF9933] space-y-4"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#140D09] text-white hover:bg-[#090605] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF9933]">
                {activeArticle.category} • {activeArticle.readTime}
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                {activeArticle.title}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {activeArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
