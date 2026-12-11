import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ChevronDown, ShoppingBag } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { CONTACT, buildWhatsAppUrl } from '../data/astroData';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavMenu {
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

const NAV_MENUS: NavMenu[] = [
  { label: 'Home', href: '#' },
  {
    label: 'Services',
    href: '#services',
    subItems: [
      { label: 'Live Kundali Reading', href: '#services' },
      { label: 'Prashna Kundali', href: '#services' },
      { label: 'Tarot Card Reading', href: '#services' },
      { label: 'Reiki Energy Healing', href: '#services' },
      { label: 'Energy Crystal Healing', href: '#services' },
      { label: 'Marriage and Kundali Milan', href: '#services' },
      { label: 'Career Finance Guidance', href: '#services' },
      { label: 'Love and Compatibility', href: '#services' },
      { label: 'Vedic and Lo Shu Compatibility', href: '#services' },
      { label: 'Aura Assessment and Dousing', href: '#services' },
      { label: 'Tantra, Mantra and Ratna', href: '#services' },
    ],
  },
  {
    label: 'Vastu Art',
    href: '#vastu-remedies',
    subItems: [
      { label: 'Sunrise Art (New Beginnings)', href: '#vastu-remedies' },
      { label: 'Yantra Art (Sacred Geometry)', href: '#vastu-remedies' },
      { label: '7 Running Horses Painting', href: '#vastu-remedies' },
      { label: 'Waterfall & Lotus Art', href: '#vastu-remedies' },
      { label: 'Custom Room Photo Painting', href: '#custom-room-art' },
    ],
  },
  {
    label: 'Store',
    href: '#spiritual-store',
    subItems: [
      { label: 'Gemstone Bracelets', href: '#spiritual-store' },
      { label: 'Nepali Rudraksha', href: '#spiritual-store' },
      { label: 'Yantras & Kodi Kits', href: '#spiritual-store' },
      { label: 'Vastu Crystal Trees', href: '#spiritual-store' },
    ],
  },
  { label: 'Tools', href: '#numerology-tool' },
  { label: 'Philosophy', href: '#about' },
];

const HEADER_MARQUEE_ITEMS = [
  `${CONTACT.brand} — ${CONTACT.tagline}`,
  'Ancient Wisdom. Spiritual Awareness. Balanced Living.',
  'LIVE Kundali • Prashna Kundali • Tarot • Reiki • Crystal Healing • Kodi • Dowsing',
  `WhatsApp Consultation: ${CONTACT.phoneDisplay}`,
];

export default function Navbar({
  cartCount = 0,
  onOpenCart,
  marqueeText,
  lang = 'en',
  onToggleLang,
}: {
  cartCount?: number;
  onOpenCart?: () => void;
  marqueeText?: string;
  lang?: 'en' | 'hi';
  onToggleLang?: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const marqueeList = marqueeText
    ? [marqueeText, ...HEADER_MARQUEE_ITEMS.slice(1)]
    : HEADER_MARQUEE_ITEMS;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#090605]/95 backdrop-blur-md border-b border-[#2E2019]">
      {/* 3px Top Saffron-Gold Accent Bar */}
      <div className="h-[3px] w-full saffron-bar" />

      {/* Moving Marquee Header Strip */}
      <div className="bg-[#120B08] text-[#FDE68A] text-[11px] py-1.5 border-b border-[#2E2019] overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...marqueeList, ...marqueeList].map((txt, idx) => (
            <div key={idx} className="flex items-center gap-4 px-6 whitespace-nowrap font-semibold tracking-wider">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF9933]" />
              <span>{txt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Sticky Nav Row */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Animated Chakra/Om Brand Mark */}
        <a href="#" className="flex items-center gap-3 group">
          <BrandLogo size="md" />
          <div>
            <div className="font-serif font-bold text-xl tracking-wide text-white leading-none">
              {CONTACT.brand}
            </div>
            <div className="text-[10px] font-medium text-zinc-400 tracking-widest uppercase mt-0.5">
              {CONTACT.panditName}
            </div>
          </div>
        </a>

        {/* Center Nav Links */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_MENUS.map((menu) => (
            <div key={menu.label} className="relative group">
              <a
                href={menu.href}
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-zinc-300 hover:text-[#FF9933] transition-colors"
              >
                <span>{menu.label}</span>
                {menu.subItems && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform" />
                )}
              </a>

              {menu.subItems && (
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-xl bg-[#120B08] border border-[#2E2019] shadow-2xl p-2 space-y-0.5">
                    {menu.subItems.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="block px-3.5 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:bg-[#FF9933] hover:text-[#090605] transition-colors"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Bag + Language + Solid Saffron CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              className="px-2.5 py-1.5 rounded-lg bg-[#1A110C] text-[#FDE68A] hover:border-[#FF9933] border border-[#2E2019] text-xs font-bold cursor-pointer"
              title="Switch Language (English / हिंदी)"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
          )}
          {onOpenCart && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="relative inline-flex items-center justify-center p-2 rounded-lg bg-[#1A110C] text-zinc-200 hover:text-[#FF9933] border border-[#2E2019] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF9933] text-[#090605] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )}
          <a
            href={buildWhatsAppUrl(
              `Namaste Pt. Ashish Bhardwaj! I would like to book a consultation with ${CONTACT.brand}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] text-sm font-bold transition-colors"
          >
            Book Session ↗
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg text-zinc-300 hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Bottom Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-[#FF9933] via-[#FDE68A] to-[#2ED573] origin-left"
      />

      {mobileOpen && (
        <div className="lg:hidden bg-[#120B08] border-t border-[#2E2019] px-4 py-4 space-y-3 shadow-2xl max-h-[80vh] overflow-y-auto">
          {NAV_MENUS.map((menu) => (
            <div key={menu.label} className="border-b border-[#2E2019] pb-2 last:border-b-0">
              <a
                href={menu.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-bold text-white"
              >
                {menu.label}
              </a>
              {menu.subItems && (
                <div className="pl-3 space-y-1 mt-1">
                  {menu.subItems.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-xs font-medium text-zinc-400 hover:text-[#FF9933]"
                    >
                      • {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
