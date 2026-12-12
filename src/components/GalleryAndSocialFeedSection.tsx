import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, PlayCircle, X, ExternalLink, RefreshCw } from 'lucide-react';
import { InstagramIcon, YoutubeIcon } from './SocialIcons';
import { CONTACT } from '../data/astroData';
import type { GalleryPhoto, SocialPostItem } from '../hooks/useSiteData';

function extractYouTubeId(url: string): string | null {
  const m =
    url.match(/[?&]v=([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function getInstagramEmbedUrl(url: string): string | null {
  const m = url.match(/instagram\.com\/(?:p|reel|tv)\/([a-zA-Z0-9_-]+)/);
  return m ? `https://www.instagram.com/p/${m[1]}/embed/` : null;
}

interface RssFeedItem {
  title: string;
  link: string;
  thumbnail?: string;
  pubDate?: string;
}

export default function GalleryAndSocialFeedSection({
  galleryPhotos,
  socialPosts,
  showGallery = true,
  showSocialFeed = true,
  youtubeChannelId = '',
  instagramFeedUrl = '',
}: {
  galleryPhotos: GalleryPhoto[];
  socialPosts: SocialPostItem[];
  showGallery?: boolean;
  showSocialFeed?: boolean;
  youtubeChannelId?: string;
  instagramFeedUrl?: string;
}) {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [activeYouTubeId, setActiveYouTubeId] = useState<string | null>(null);
  const [activeShortId, setActiveShortId] = useState<string | null>(null);
  const [ytMode, setYtMode] = useState<'all' | 'shorts' | 'videos'>('all');
  const [ytRssItems, setYtRssItems] = useState<RssFeedItem[]>([]);
  const [igRssItems, setIgRssItems] = useState<RssFeedItem[]>([]);
  const [feedTab, setFeedTab] = useState<'youtube' | 'instagram'>('youtube');

  const effectiveChannelId = (youtubeChannelId || 'UCGHoE--UyhdOAk0E5lp86Ag').trim();
  const channelSuffix = effectiveChannelId.startsWith('UC') ? effectiveChannelId.slice(2) : '';
  const uploadsPlaylistId = channelSuffix ? `UU${channelSuffix}` : '';
  const shortsPlaylistId = channelSuffix ? `UUSH${channelSuffix}` : '';
  const videosPlaylistId = channelSuffix ? `UULF${channelSuffix}` : '';

  useEffect(() => {
    if (!effectiveChannelId) return;
    const rssTarget = effectiveChannelId.startsWith('http')
      ? effectiveChannelId
      : `https://www.youtube.com/feeds/videos.xml?channel_id=${effectiveChannelId}`;

    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssTarget)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.items && Array.isArray(data.items)) {
          setYtRssItems(
            data.items.slice(0, 6).map((it: Record<string, string>) => ({
              title: it.title || 'YouTube Video',
              link: it.link || '',
              thumbnail: it.thumbnail || '',
              pubDate: it.pubDate || '',
            }))
          );
        }
      })
      .catch(() => {});
  }, [effectiveChannelId]);

  useEffect(() => {
    if (!instagramFeedUrl) return;
    const url = instagramFeedUrl.includes('.json')
      ? instagramFeedUrl
      : `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(instagramFeedUrl)}`;

    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        const items = data?.items || data?.posts || [];
        if (Array.isArray(items)) {
          setIgRssItems(
            items.slice(0, 6).map((it: Record<string, string>) => ({
              title: it.title || it.caption || 'Instagram Post',
              link: it.link || it.permalink || '',
              thumbnail: it.thumbnail || it.mediaUrl || '',
            }))
          );
        }
      })
      .catch(() => {});
  }, [instagramFeedUrl]);

  const manualYt = socialPosts.filter((p) => p.platform === 'youtube');
  const manualIg = socialPosts.filter((p) => p.platform === 'instagram');

  const defaultChannelVideos = [
    {
      title: 'Pt. Ashish Bhardwaj — Astro AV Guidance Video 1',
      link: 'https://www.youtube.com/watch?v=int5VjLJvN8',
      videoId: 'int5VjLJvN8',
    },
    {
      title: 'Pt. Ashish Bhardwaj — Astro AV Guidance Video 2',
      link: 'https://www.youtube.com/watch?v=9Wz4RWeS-Y4',
      videoId: '9Wz4RWeS-Y4',
    },
    {
      title: 'Pt. Ashish Bhardwaj — Astro AV Guidance Video 3',
      link: 'https://www.youtube.com/watch?v=sq3-win5HKw',
      videoId: 'sq3-win5HKw',
    },
  ];

  const defaultChannelShorts = [
    { title: 'Astro AV Short 1', videoId: 'b5BjYIw2rnw' },
    { title: 'Astro AV Short 2', videoId: 'O5IQWPY7l7M' },
    { title: 'Astro AV Short 3', videoId: 'vvTzk8H2ImU' },
    { title: 'Astro AV Short 4', videoId: 'IKM7KkswBps' },
  ];

  const rawCombinedYt = [
    ...manualYt.map((m) => ({
      title: m.title || 'YouTube Video',
      link: m.url,
      videoId: extractYouTubeId(m.url),
    })),
    ...ytRssItems.map((r) => ({
      title: r.title,
      link: r.link,
      videoId: extractYouTubeId(r.link),
    })),
  ].filter((v) => v.videoId);

  const combinedYt = rawCombinedYt.length > 0 ? rawCombinedYt : defaultChannelVideos;

  const combinedIg = [
    ...manualIg.map((m) => ({
      title: m.title || 'Instagram Reel / Post',
      link: m.url,
      embedUrl: getInstagramEmbedUrl(m.url),
    })),
    ...igRssItems.map((r) => ({
      title: r.title,
      link: r.link,
      embedUrl: getInstagramEmbedUrl(r.link),
    })),
  ];

  return (
    <>
      {/* PHOTO GALLERY WITH CAPTIONS */}
      {showGallery && galleryPhotos.length > 0 && (
        <section
          id="gallery"
          className="py-20 sm:py-24 bg-cosmic-deep text-white border-t border-[#2E2019]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#FDE68A]">
                <Camera className="w-4 h-4 text-[#FF9933]" />
                <span>Sacred Moments &amp; Studio Gallery</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                Pt. Ashish Bhardwaj <em className="italic text-[#FF9933]">Gallery</em>
              </h2>
              <p className="text-sm text-zinc-300">
                Click any photo to view full size with its story and caption.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group text-left rounded-2xl overflow-hidden bg-[#140D09]/92 border border-[#2E2019] hover:border-[#FF9933]/60 shadow-xl transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090605]">
                    <img
                      src={photo.image}
                      alt={photo.caption || 'Astro AV Service Gallery'}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#090605]/85 text-[#FDE68A] text-[11px] font-bold border border-[#FF9933]/40">
                      {photo.category}
                    </span>
                  </div>
                  <div className="p-4 text-xs sm:text-sm text-zinc-200 font-medium leading-relaxed">
                    {photo.caption || 'Astro AV Service Studio'}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LIVE YOUTUBE & INSTAGRAM FEED (PLAYS INSIDE WEBSITE) */}
      {showSocialFeed && (
        <section
          id="live-feed"
          className="py-20 sm:py-24 bg-cosmic-indigo text-white border-t border-[#2E2019]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#FDE68A]">
                  <RefreshCw className="w-3.5 h-3.5 text-[#2ED573] animate-spin-slow" />
                  <span>Live Social Feed • Plays Inside Website</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
                  YouTube &amp; Instagram <em className="italic text-[#FF9933]">Live Stream</em>
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setFeedTab('youtube')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                    feedTab === 'youtube'
                      ? 'bg-[#DC2626] text-white shadow-lg'
                      : 'bg-[#140D09] text-zinc-300 border border-[#2E2019]'
                  }`}
                >
                  <YoutubeIcon className="w-4 h-4" />
                  YouTube (@astroaashish)
                </button>
                <button
                  type="button"
                  onClick={() => setFeedTab('instagram')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                    feedTab === 'instagram'
                      ? 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white shadow-lg'
                      : 'bg-[#140D09] text-zinc-300 border border-[#2E2019]'
                  }`}
                >
                  <InstagramIcon className="w-4 h-4" />
                  Instagram ({CONTACT.handle})
                </button>
              </div>
            </div>

            {/* YOUTUBE AUTO-UPDATING REELS & VIDEOS FEED */}
            {feedTab === 'youtube' && (
              <div className="space-y-8">
                {/* Auto-Updating Mode Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex flex-wrap items-center gap-2 p-1 rounded-full bg-[#140D09] border border-[#2E2019]">
                    {[
                      { id: 'all', label: 'All Uploads (Auto)' },
                      { id: 'shorts', label: 'Shorts Reels (Auto)' },
                      { id: 'videos', label: 'Full Videos (Auto)' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setYtMode(m.id as 'all' | 'shorts' | 'videos');
                          setActiveYouTubeId(null);
                        }}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          ytMode === m.id
                            ? 'bg-[#DC2626] text-white shadow'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#2ED573] inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#2ED573] animate-pulse" />
                    Auto-syncs with @astroaashish
                  </span>
                </div>

                {/* Main Embedded Auto-Updating YouTube Player */}
                <div className="rounded-2xl overflow-hidden border-2 border-[#FF9933]/55 bg-black shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#140D09] border-b border-[#2E2019]">
                    <span className="text-xs font-bold text-[#FDE68A] inline-flex items-center gap-2">
                      <YoutubeIcon className="w-4 h-4 text-[#DC2626]" />
                      {activeYouTubeId
                        ? 'Now Playing Inside Astro AV Service'
                        : ytMode === 'shorts'
                          ? 'Auto-Updated Shorts Playlist (@astroaashish)'
                          : ytMode === 'videos'
                            ? 'Auto-Updated Full Videos Playlist (@astroaashish)'
                            : 'Latest Uploads from @astroaashish (Auto-Updated)'}
                    </span>
                    <div className="flex items-center gap-3">
                      {activeYouTubeId && (
                        <button
                          type="button"
                          onClick={() => setActiveYouTubeId(null)}
                          className="text-xs text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-4 h-4" /> Back to Auto Playlist
                        </button>
                      )}
                      <a
                        href={CONTACT.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#FF9933] hover:text-[#FDE68A] inline-flex items-center gap-1"
                      >
                        Open Channel <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className={ytMode === 'shorts' && !activeYouTubeId ? 'max-w-[380px] mx-auto aspect-[9/16] bg-black' : 'aspect-video w-full'}>
                    <iframe
                      key={`${activeYouTubeId || ytMode}`}
                      src={
                        activeYouTubeId
                          ? `https://www.youtube.com/embed/${activeYouTubeId}?autoplay=1&rel=0`
                          : ytMode === 'shorts' && shortsPlaylistId
                            ? `https://www.youtube.com/embed/videoseries?list=${shortsPlaylistId}&rel=0`
                            : ytMode === 'videos' && videosPlaylistId
                              ? `https://www.youtube.com/embed/videoseries?list=${videosPlaylistId}&rel=0`
                              : uploadsPlaylistId
                                ? `https://www.youtube.com/embed/videoseries?list=${uploadsPlaylistId}&rel=0`
                                : `https://www.youtube.com/embed/${combinedYt[0].videoId}?rel=0`
                      }
                      title="Pt. Ashish Bhardwaj — @astroaashish YouTube Auto Feed"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>

                {/* Swipeable Reels-Style Strip (Vertical 9:16 Auto-Updated Shorts & Videos) */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9933]">
                        Swipe &amp; Play Inside Website
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                        Reels &amp; <em className="italic text-[#DC2626]">Shorts</em> Feed (@astroaashish)
                      </h3>
                    </div>
                    <a
                      href={`${CONTACT.youtubeUrl}/shorts`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#140D09] border border-[#DC2626]/50 text-xs font-bold text-[#FDE68A] hover:bg-[#DC2626] hover:text-white transition-colors"
                    >
                      All Shorts on YouTube <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="relative flex items-center justify-center gap-4">
                    {/* Vertical Phone-Style Reels Scroller (Snap Y — Just like Instagram Reels / YouTube Shorts) */}
                    <div
                      id="vertical-reels-scroller"
                      className="w-full max-w-[360px] h-[580px] sm:h-[620px] overflow-y-scroll snap-y snap-mandatory rounded-[2rem] border-2 border-[#FF9933]/55 bg-black shadow-[0_25px_70px_-15px_rgba(255,153,51,0.28)]"
                    >
                      {[
                        ...defaultChannelShorts.map((s) => ({ ...s, kind: 'Short' })),
                        ...combinedYt.map((v) => ({
                          title: v.title,
                          videoId: v.videoId!,
                          kind: 'Video',
                        })),
                      ]
                        .filter(
                          (item, idx, arr) =>
                            arr.findIndex((x) => x.videoId === item.videoId) === idx
                        )
                        .map((sh) => {
                          const isPlaying = activeShortId === sh.videoId;
                          return (
                            <div
                              key={sh.videoId}
                              className="relative w-full h-full snap-start snap-always shrink-0 bg-black overflow-hidden"
                            >
                              {isPlaying ? (
                                <iframe
                                  src={`https://www.youtube.com/embed/${sh.videoId}?autoplay=1&rel=0&playsinline=1`}
                                  title={sh.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="w-full h-full border-0"
                                />
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setActiveShortId(sh.videoId)}
                                  className="w-full h-full relative group cursor-pointer text-left"
                                >
                                  <img
                                    src={`https://i.ytimg.com/vi/${sh.videoId}/hqdefault.jpg`}
                                    alt={sh.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />
                                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                                    <span
                                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                                        sh.kind === 'Short'
                                          ? 'bg-[#DC2626] text-white'
                                          : 'bg-[#FF9933] text-[#090605]'
                                      }`}
                                    >
                                      {sh.kind} • @astroaashish
                                    </span>
                                  </div>
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <PlayCircle className="w-16 h-16 text-white drop-shadow-xl group-hover:scale-110 transition-transform" />
                                  </div>
                                  <div className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
                                    <p className="font-serif text-lg font-bold text-white leading-snug line-clamp-2">
                                      {sh.title}
                                    </p>
                                    <p className="text-[11px] font-semibold text-[#FDE68A]">
                                      Tap to Play • Scroll up/down for next reel ↑↓
                                    </p>
                                  </div>
                                </button>
                              )}
                            </div>
                          );
                        })}
                    </div>

                    {/* Side Up / Down Scroll Buttons (Desktop Helper) */}
                    <div className="hidden sm:flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const el = document.getElementById('vertical-reels-scroller');
                          el?.scrollBy({ top: -el.clientHeight, behavior: 'smooth' });
                        }}
                        aria-label="Previous Reel"
                        className="w-11 h-11 rounded-full bg-[#140D09] border border-[#FF9933]/40 hover:bg-[#FF9933] text-[#FDE68A] hover:text-[#090605] font-bold text-lg transition-colors cursor-pointer"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const el = document.getElementById('vertical-reels-scroller');
                          el?.scrollBy({ top: el.clientHeight, behavior: 'smooth' });
                        }}
                        aria-label="Next Reel"
                        className="w-11 h-11 rounded-full bg-[#140D09] border border-[#FF9933]/40 hover:bg-[#FF9933] text-[#FDE68A] hover:text-[#090605] font-bold text-lg transition-colors cursor-pointer"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* INSTAGRAM IN-PAGE EMBEDS + RSS FEED */}
            {feedTab === 'instagram' && (
              <div className="space-y-6">
                {combinedIg.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {combinedIg.map((post, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl overflow-hidden bg-[#140D09] border border-[#2E2019] p-3 space-y-2"
                      >
                        {post.embedUrl ? (
                          <iframe
                            src={post.embedUrl}
                            title={post.title}
                            className="w-full h-[460px] rounded-xl bg-white"
                            allowTransparency
                          />
                        ) : (
                          <a
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-4 text-sm text-[#FDE68A] hover:underline"
                          >
                            {post.title} ↗
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#140D09]/92 border border-[#2E2019] p-8 text-center space-y-4">
                    <InstagramIcon className="w-10 h-10 text-[#F77737] mx-auto" />
                    <h3 className="font-serif text-2xl font-bold text-white">
                      Instagram Live Feed Ready ({CONTACT.handle})
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
                      Paste any Instagram Post or Reel URL in{' '}
                      <strong>/admin → YouTube &amp; IG Feed</strong> (or connect an
                      Instagram RSS/JSON feed URL in Website Controls) to play Reels &amp;
                      Posts right inside this page.
                    </p>
                    <a
                      href={CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white text-xs font-bold"
                    >
                      Open {CONTACT.handle} on Instagram <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#140D09] border border-[#FF9933]/50 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#090605]/85 text-white hover:bg-[#FF9933] hover:text-[#090605] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxPhoto.image}
                alt={lightboxPhoto.caption}
                className="w-full max-h-[75vh] object-contain bg-[#090605]"
              />
              <div className="p-5 border-t border-[#2E2019]">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF9933]">
                  {lightboxPhoto.category}
                </span>
                <p className="text-sm sm:text-base text-white mt-1">
                  {lightboxPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
