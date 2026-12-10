import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  STORE_PRODUCTS,
  buildWhatsAppUrl,
  type StoreCollection,
  type StoreItem,
} from '../data/astroData';

const COLLECTIONS: StoreCollection[] = [
  'All',
  'Gemstone Bracelets',
  'Rudraksha',
  'Yantra & Spiritual',
  'Vastu / Feng Shui',
];

export interface CartEntry {
  item: StoreItem;
  qty: number;
}

export default function StoreAndCartSection({
  products = STORE_PRODUCTS,
  cart,
  setCart,
  cartOpen,
  setCartOpen,
}: {
  products?: StoreItem[];
  cart: CartEntry[];
  setCart: React.Dispatch<React.SetStateAction<CartEntry[]>>;
  cartOpen: boolean;
  setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [activeCollection, setActiveCollection] = useState<StoreCollection>('All');

  const filtered =
    activeCollection === 'All'
      ? products
      : products.filter((p) => p.collection === activeCollection);

  const addToCart = (product: StoreItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === product.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { item: product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.item.id === id ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const totalAmount = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const handleCheckoutWhatsApp = () => {
    const itemsText = cart
      .map(
        (c, i) =>
          `${i + 1}. ${c.item.name} × ${c.qty} = ₹${(
            c.item.price * c.qty
          ).toLocaleString('en-IN')}`
      )
      .join('\n');
    const msg = `Namaste Pt. Ashish Bhardwaj (Astro AV Service)!\nI would like to order the following spiritual items:\n${itemsText}\n\nTotal: ₹${totalAmount.toLocaleString(
      'en-IN'
    )}\nPlease share UPI / payment & dispatch details.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="spiritual-store"
      className="py-20 sm:py-24 bg-[#140D09] text-white border-t border-[#2E2019]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white bg-[#090605]/10 px-4 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
              Astro AV Service Spiritual Store
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Gemstones, Rudraksha, Yantras &amp;{' '}
              <span className="gold-gradient-text">Sacred Decor</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300">
              Authentic natural crystals, Nepali Rudraksha, copper Shri Yantras, and
              energized Kodi kits with origin &amp; care transparency.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#090605] text-[#FFF3C4] text-sm font-bold shadow-md hover:brightness-110 transition-all self-start md:self-auto cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#FFB35C]" />
            View Bag ({cart.reduce((s, c) => s + c.qty, 0)})
          </button>
        </div>

        {/* Collection Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {COLLECTIONS.map((col) => {
            const active = activeCollection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => setActiveCollection(col)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#090605] text-[#FFF3C4] shadow-md'
                    : 'bg-[#140D09] text-zinc-300 border border-[#2E2019] hover:border-[#FF9933]'
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>

        {/* Store Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group bg-[#140D09] rounded-3xl overflow-hidden border border-[#2E2019] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-[#090605]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#090605]/90 text-[#FFF3C4] text-[11px] font-bold border border-[#FF9933]/40">
                    {product.collection}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {product.name}
                    </h3>
                    <span className="text-base font-extrabold text-[#FF9933] shrink-0">
                      {product.priceFormatted}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-zinc-300">{product.specs}</p>
                  <p className="text-[11px] text-zinc-400 leading-relaxed flex items-start gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF9933] shrink-0 mt-0.5" />
                    <span>{product.careAndOrigin}</span>
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#090605] hover:bg-[#221610] text-[#FFF3C4] text-xs font-bold transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#FFB35C]" />
                  Add to Bag
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Namaste! I want to enquire about ${product.name} (${product.priceFormatted}) from Astro AV Service.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3.5 py-3 rounded-xl border border-[#FF9933]/50 text-white hover:bg-[#FFF3C4]/50 text-xs font-bold transition-colors"
                  title="Enquire on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 text-[#FF9933]" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Slide-out Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#140D09] text-white h-full flex flex-col justify-between shadow-2xl border-l-2 border-[#FF9933]"
            >
              <div className="p-6 border-b border-[#2E2019] flex items-center justify-between bg-[#090605] text-[#FFF3C4]">
                <div className="flex items-center gap-2 font-display font-bold text-lg">
                  <ShoppingBag className="w-5 h-5 text-[#FFB35C]" />
                  Your Astro AV Service Bag
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-3 text-zinc-300">
                    <ShoppingBag className="w-10 h-10 mx-auto text-[#FF9933]/60" />
                    <p className="text-sm font-semibold">Your sacred bag is empty.</p>
                    <p className="text-xs">
                      Add bracelets, Rudraksha, Yantras, or Vastu items to order via
                      WhatsApp / UPI.
                    </p>
                  </div>
                ) : (
                  cart.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 bg-[#140D09] p-3.5 rounded-2xl border border-[#2E2019]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-display font-bold text-xs text-white line-clamp-2">
                          {item.name}
                        </div>
                        <div className="text-xs font-bold text-[#FF9933] mt-0.5">
                          ₹{(item.price * qty).toLocaleString('en-IN')}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="p-1 rounded-md bg-[#1A110C] text-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-1">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="p-1 rounded-md bg-[#1A110C] text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -qty)}
                            className="ml-auto p-1 text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-[#2E2019] bg-[#140D09] space-y-3">
                  <div className="flex items-center justify-between text-base font-bold text-white">
                    <span>Total Estimate</span>
                    <span>₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCheckoutWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FF9933] text-white text-sm font-bold shadow-lg hover:brightness-105 transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp &amp; UPI
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
