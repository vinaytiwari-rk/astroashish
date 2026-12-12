import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, X, ShieldAlert, ExternalLink, Link2 } from 'lucide-react';
import {
  CONSULTATION_STEPS,
  KNOWLEDGE_ARTICLES,
  type KnowledgeArticle,
} from '../data/astroData';

export default function KnowledgeAndProcessSection({
  articles = KNOWLEDGE_ARTICLES,
}: {
  articles?: KnowledgeArticle[];
}) {
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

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
            {articles.map((art, idx) => (
              <motion.button
                key={art.id}
                type="button"
                onClick={() => setActiveArticle(art)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="text-left group bg-[#140D09] rounded-2xl overflow-hidden border border-[#2E2019] hover:border-[#FF9933] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {art.image && (
                    <div className="h-40 w-full overflow-hidden bg-[#090605] border-b border-[#2E2019]">
                      <img
                        src={art.image}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5 pb-0">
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
                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">{art.summary}</p>
                  </div>
                </div>

                <div className="p-5 pt-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF9933] group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  {art.links && art.links.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                      <Link2 className="w-3 h-3 text-[#FFB35C]" />
                      {art.links.length} link{art.links.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal (Portal above Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeArticle && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveArticle(null)}
                className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[88vh] flex flex-col bg-[#140D09] text-white rounded-3xl shadow-2xl border-2 border-[#FF9933] overflow-hidden"
                >
                  {/* Sticky Modal Header with Prominent Close Button */}
                  <div className="shrink-0 flex items-center justify-between gap-3 px-5 sm:px-7 py-3.5 bg-[#1A110C] border-b border-[#2E2019]">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#FF9933] truncate">
                      {activeArticle.category} • {activeArticle.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveArticle(null)}
                      aria-label="Close article"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#090605] border border-[#FF9933]/50 text-[#FDE68A] hover:bg-[#FF9933] hover:text-[#090605] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      <span>Close</span>
                    </button>
                  </div>

                  {/* Scrollable Body */}
                  <div className="flex-1 overflow-y-auto">
                    {activeArticle.image && (
                      <div className="w-full h-52 sm:h-72 overflow-hidden bg-[#090605] border-b border-[#2E2019]">
                        <img
                          src={activeArticle.image}
                          alt={activeArticle.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-6 sm:p-9 space-y-4">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                        {activeArticle.title}
                      </h3>
                      {activeArticle.summary && (
                        <p className="text-sm text-[#FDE68A]/90 italic border-l-2 border-[#FF9933] pl-3">
                          {activeArticle.summary}
                        </p>
                      )}

                      {activeArticle.content.length > 0 &&
                      /<[a-z][\s\S]*>/i.test(activeArticle.content[0]) ? (
                        <div
                          className="article-rich-content text-sm sm:text-base text-zinc-200 leading-relaxed pt-2"
                          dangerouslySetInnerHTML={{
                            __html: activeArticle.content.join(''),
                          }}
                        />
                      ) : (
                        <div className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed pt-2">
                          {activeArticle.content.map((block, i) => {
                            const trimmed = block.trim();
                            if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
                              return (
                                <h4
                                  key={i}
                                  className="font-display text-lg sm:text-xl font-bold text-[#FDE68A] pt-3"
                                >
                                  {trimmed.replace(/^#{2,3}\s+/, '')}
                                </h4>
                              );
                            }
                            if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
                              return (
                                <div key={i} className="flex items-start gap-2 pl-2 text-zinc-200">
                                  <span className="text-[#FF9933] font-bold">•</span>
                                  <span>{trimmed.replace(/^[-•]\s+/, '')}</span>
                                </div>
                              );
                            }
                            return <p key={i}>{trimmed}</p>;
                          })}
                        </div>
                      )}

                      {activeArticle.links && activeArticle.links.length > 0 && (
                        <div className="pt-5 mt-5 border-t border-[#2E2019] space-y-2.5">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#FF9933]">
                            Related Links &amp; References
                          </div>
                          <div className="flex flex-wrap gap-2.5">
                            {activeArticle.links.map((lnk, idx) => {
                              const isExternal = lnk.url.startsWith('http');
                              return (
                                <a
                                  key={idx}
                                  href={lnk.url}
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noopener noreferrer' : undefined}
                                  onClick={() => {
                                    if (!isExternal) setActiveArticle(null);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090605] border border-[#FF9933]/40 hover:border-[#FF9933] text-xs font-semibold text-[#FDE68A] transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5 text-[#FF9933]" />
                                  {lnk.label || lnk.url}
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(null)}
                          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] hover:border-[#FF9933] text-xs font-bold text-zinc-200 cursor-pointer"
                        >
                          Close Article
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
