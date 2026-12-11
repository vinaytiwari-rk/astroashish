import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Compass,
  Sparkles,
  X,
  CheckCircle2,
  Upload,
  Ruler,
  Frame,
  Palette,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { VASTU_REMEDIES, CONTACT, buildWhatsAppUrl, type RemedyProduct } from '../data/astroData';
import { supabase, uploadAstroImage } from '../lib/supabase';

export default function VastuRemediesSection({
  paintings = VASTU_REMEDIES,
  showPaintings = true,
  showCustomRoom = true,
}: {
  paintings?: RemedyProduct[];
  showPaintings?: boolean;
  showCustomRoom?: boolean;
}) {
  const [selectedProduct, setSelectedProduct] = useState<RemedyProduct | null>(null);

  // Custom Room Vastu Painting Studio + Live Wall Previewer state
  const [roomPhotoFile, setRoomPhotoFile] = useState<File | null>(null);
  const [roomPhotoPreview, setRoomPhotoPreview] = useState<string | null>(null);
  const [roomPhotoName, setRoomPhotoName] = useState<string>('');
  const [wallWidth, setWallWidth] = useState('8 ft');
  const [wallHeight, setWallHeight] = useState('10 ft');
  const [wallDirection, setWallDirection] = useState('East (Purva)');
  const [artTheme, setArtTheme] = useState('Sunrise Art (New Beginnings)');
  const [roomNotes, setRoomNotes] = useState('');
  const [overlaySize, setOverlaySize] = useState(38);
  const [overlayX, setOverlayX] = useState(50);
  const [overlayY, setOverlayY] = useState(42);
  const [submittingRoom, setSubmittingRoom] = useState(false);

  const previewPaintingImg =
    artTheme.includes('Yantra')
      ? '/images/vastu-yantra-art.jpg'
      : artTheme.includes('Horses')
        ? '/images/vastu-seven-horses.jpg'
        : artTheme.includes('Waterfall')
          ? '/images/vastu-waterfall-wealth.jpg'
          : '/images/vastu-sunrise-art.jpg';

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRoomPhotoFile(file);
    setRoomPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRoomPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCustomRoomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingRoom(true);
    let uploadedUrl = '';
    try {
      if (supabase) {
        if (roomPhotoFile) {
          uploadedUrl = await uploadAstroImage(roomPhotoFile, 'room-enquiries').catch(() => '');
        }
        await supabase.from('enquiries').insert({
          type: 'custom_room',
          name: 'Custom Room Art Client',
          topic: artTheme,
          image_url: uploadedUrl,
          details: { wallWidth, wallHeight, wallDirection, roomNotes, roomPhotoName },
        });
      }
    } catch {
      // Proceed to WhatsApp even if offline
    } finally {
      setSubmittingRoom(false);
    }

    const msg = [
      `Namaste Pt. Ashish Bhardwaj (${CONTACT.brand})!`,
      `I want a *Custom Room Vastu Painting* experience:`,
      `• Preferred Art: ${artTheme}`,
      `• Wall Dimensions: ${wallWidth} × ${wallHeight}`,
      `• Wall Direction: ${wallDirection}`,
      uploadedUrl
        ? `• Room Photo URL: ${uploadedUrl}`
        : roomPhotoName
          ? `• Room Photo Selected: ${roomPhotoName} (I will attach it here in chat)`
          : '',
      roomNotes ? `• Room / Energy Notes: ${roomNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="vastu-remedies"
      className="py-20 sm:py-28 bg-gradient-to-b from-[#1A110C] via-[#140D09] to-[#1A110C] text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & 4 Vastu Painting Product Cards */}
        {showPaintings && (
        <>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white bg-[#FEE2E2]/70 px-4 py-1.5 rounded-full border border-[#090605]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9933]" />
              Handmade Vastu Paintings &amp; Sacred Art
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Sunrise Art, Yantra Art &amp;{' '}
              <span className="gold-gradient-text">Vastu Masterpieces</span>
            </h2>
            <p className="text-zinc-300 text-base sm:text-lg">
              Click any painting to inspect full handmade specifications—medium, size,
              pricing, framing, Vastu placement, and care instructions.
            </p>
          </div>

          <a
            href={CONTACT.whatsappVastuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF9933] hover:bg-[#92400E] text-white text-sm font-bold shadow-lg transition-all self-start md:self-auto"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Art Desk
          </a>
        </motion.div>

        {/* 4 Vastu Painting Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {paintings.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group bg-[#140D09] rounded-3xl overflow-hidden border border-[#2E2019] shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setSelectedProduct(item)}
                  className="relative h-60 overflow-hidden bg-[#090605] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#090605]/90 backdrop-blur-sm text-[#FFF3C4] text-[11px] font-bold border border-[#FF9933]/40">
                    {item.category}
                  </div>
                  <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#090605]/90 text-[#FDE68A] border border-[#FF9933]/50 text-xs font-bold shadow flex items-center gap-1 group-hover:bg-[#FF9933] group-hover:text-[#090605] transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Product Specs
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9933]">
                    <Compass className="w-3.5 h-3.5" />
                    {item.direction}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-white">{item.price}</p>
                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                    {item.benefit}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 space-y-2">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#090605] hover:bg-[#221610] text-[#FFF3C4] text-xs font-bold transition-colors cursor-pointer"
                >
                  View Full Details &amp; Frame Options
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        </>
        )}

        {/* Custom Room Photo & Wall Dimensions Studio */}
        {showCustomRoom && (
        <motion.div
          id="custom-room-art"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-gradient-to-br from-[#090605] via-[#140D09] to-[#140D09] text-white p-7 sm:p-12 shadow-2xl border-2 border-[#FF9933]/40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF3C4] bg-white/10 px-4 py-1.5 rounded-full border border-[#FFB35C]/40">
                <Palette className="w-3.5 h-3.5 text-[#FFB35C]" />
                Personalized Art Experience
              </span>
              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                Send Your Room Photo &amp; Wall Dimensions for a{' '}
                <span className="gold-light-text">Custom Vastu Painting</span>
              </h3>
              <p className="text-sm sm:text-base text-[#E5E7EB]/90 leading-relaxed">
                Don’t buy generic wall art. Upload a photo of your room wall and share its
                exact dimensions &amp; direction—Pt. Ashish Bhardwaj will design a
                custom-sized, Vastu-aligned handmade painting matched to your decor and
                Kundali.
              </p>

              {/* Interactive Live Wall Painting Previewer */}
              <div className="space-y-3">
                <div className="relative rounded-2xl border-2 border-dashed border-[#FFB35C]/60 bg-black/30 overflow-hidden h-56 flex items-center justify-center">
                  {roomPhotoPreview ? (
                    <img
                      src={roomPhotoPreview}
                      alt="Uploaded room wall preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-[#2A211B] to-[#1A130F] flex items-end justify-center pb-3">
                      <span className="text-[11px] text-zinc-400">
                        Sample Wall Preview (Upload your room photo below)
                      </span>
                    </div>
                  )}

                  <div
                    style={{
                      width: `${overlaySize}%`,
                      left: `${overlayX}%`,
                      top: `${overlayY}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute shadow-[0_14px_30px_rgba(0,0,0,0.75)] border-[4px] border-[#D4A24C] rounded-sm overflow-hidden pointer-events-none"
                  >
                    <img
                      src={previewPaintingImg}
                      alt="Painting Overlay"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[10px] text-zinc-300 bg-[#090605]/70 p-2.5 rounded-xl border border-[#2E2019]">
                  <label className="space-y-1">
                    <span>Size ({overlaySize}%)</span>
                    <input
                      type="range"
                      min={20}
                      max={65}
                      value={overlaySize}
                      onChange={(e) => setOverlaySize(Number(e.target.value))}
                      className="w-full accent-[#FF9933]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>Left / Right</span>
                    <input
                      type="range"
                      min={20}
                      max={80}
                      value={overlayX}
                      onChange={(e) => setOverlayX(Number(e.target.value))}
                      className="w-full accent-[#FF9933]"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>Up / Down</span>
                    <input
                      type="range"
                      min={22}
                      max={75}
                      value={overlayY}
                      onChange={(e) => setOverlayY(Number(e.target.value))}
                      className="w-full accent-[#FF9933]"
                    />
                  </label>
                </div>

                <label className="block cursor-pointer">
                  <div className="rounded-xl border border-[#FF9933]/50 bg-[#090605] hover:bg-[#1F140E] transition-colors py-2.5 px-4 text-center flex items-center justify-center gap-2 text-xs font-bold text-[#FFF3C4]">
                    <Upload className="w-4 h-4 text-[#FF9933]" />
                    <span>
                      {roomPhotoName
                        ? `Change Room Photo (${roomPhotoName})`
                        : 'Upload Your Room / Wall Photo'}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <form
              onSubmit={handleCustomRoomSubmit}
              className="lg:col-span-7 bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-1.5">
                  Wall Width (ft / in)
                </label>
                <div className="relative">
                  <Ruler className="w-4 h-4 text-[#FFB35C] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={wallWidth}
                    onChange={(e) => setWallWidth(e.target.value)}
                    placeholder="e.g. 8 ft"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090605] border border-[#FFB35C]/30 text-white text-sm focus:outline-none focus:border-[#FFB35C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-1.5">
                  Wall Height (ft / in)
                </label>
                <div className="relative">
                  <Ruler className="w-4 h-4 text-[#FFB35C] absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={wallHeight}
                    onChange={(e) => setWallHeight(e.target.value)}
                    placeholder="e.g. 10 ft"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090605] border border-[#FFB35C]/30 text-white text-sm focus:outline-none focus:border-[#FFB35C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-1.5">
                  Wall Direction (Vastu Zone)
                </label>
                <select
                  value={wallDirection}
                  onChange={(e) => setWallDirection(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#FFB35C]/30 text-white text-sm focus:outline-none focus:border-[#FFB35C]"
                >
                  <option>East (Purva)</option>
                  <option>North (Uttar)</option>
                  <option>North-East (Ishaan)</option>
                  <option>South (Dakshin)</option>
                  <option>West (Paschim)</option>
                  <option>Not Sure (Need Vastu Guidance)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-1.5">
                  Preferred Painting Theme
                </label>
                <select
                  value={artTheme}
                  onChange={(e) => setArtTheme(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#FFB35C]/30 text-white text-sm focus:outline-none focus:border-[#FFB35C]"
                >
                  <option>Sunrise Art (New Beginnings)</option>
                  <option>Yantra Art (Sacred Geometry)</option>
                  <option>7 Running Horses</option>
                  <option>Golden Waterfall &amp; Lotus</option>
                  <option>Custom Kundali-Based Art</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#FDE68A] mb-1.5">
                  Room Color / Goal Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={roomNotes}
                  onChange={(e) => setRoomNotes(e.target.value)}
                  placeholder="e.g. Living room beige wall, looking for career growth & positivity..."
                  className="w-full px-4 py-3 rounded-xl bg-[#090605] border border-[#FFB35C]/30 text-white text-sm placeholder:text-white/45 focus:outline-none focus:border-[#FFB35C]"
                />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  disabled={submittingRoom}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-[#FF9933] via-[#FFB35C] to-[#FF9933] text-[#1A050A] font-bold text-sm sm:text-base shadow-xl hover:brightness-105 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  {submittingRoom
                    ? 'Saving & Opening WhatsApp...'
                    : 'Save & Send Room Specs on WhatsApp'}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
        )}
      </div>

      {/* Product Detail Page Modal (All 8 Required Specs) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#140D09] text-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#FF9933] my-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-white hover:bg-[#090605] hover:text-white shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 bg-[#090605]">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full h-72 md:h-full object-cover"
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 space-y-4 max-h-[82vh] overflow-y-auto">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF9933]">
                      {selectedProduct.category} • {selectedProduct.subtitle}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                      {selectedProduct.title}
                    </h3>
                    <div className="text-lg font-extrabold text-white mt-1">
                      {selectedProduct.price}
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {selectedProduct.benefit}
                  </p>

                  {/* All 8 Required Painting Specifications */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#140D09] p-4 rounded-2xl border border-[#2E2019]">
                    <div>
                      <span className="font-bold text-white flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF9933]" />
                        Authenticity
                      </span>
                      <p className="text-zinc-300 mt-0.5">{selectedProduct.craftType}</p>
                    </div>
                    <div>
                      <span className="font-bold text-white flex items-center gap-1">
                        <Palette className="w-3.5 h-3.5 text-[#FF9933]" />
                        Medium
                      </span>
                      <p className="text-zinc-300 mt-0.5">{selectedProduct.medium}</p>
                    </div>
                    <div>
                      <span className="font-bold text-white flex items-center gap-1">
                        <Ruler className="w-3.5 h-3.5 text-[#FF9933]" />
                        Size &amp; Orientation
                      </span>
                      <p className="text-zinc-300 mt-0.5">
                        {selectedProduct.sizeOrientation}
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-white flex items-center gap-1">
                        <Frame className="w-3.5 h-3.5 text-[#FF9933]" />
                        Framing
                      </span>
                      <p className="text-zinc-300 mt-0.5">{selectedProduct.frameOption}</p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-bold text-white">
                        Customization Option
                      </span>
                      <p className="text-zinc-300 mt-0.5">
                        {selectedProduct.customization}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-bold text-white flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-[#FF9933]" />
                        Traditional Vastu Placement
                      </span>
                      <p className="text-zinc-300 mt-0.5">
                        {selectedProduct.vastuPlacement}
                      </p>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-bold text-white flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#FF9933]" />
                        Care Instructions
                      </span>
                      <p className="text-zinc-300 mt-0.5">
                        {selectedProduct.careInstructions}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(selectedProduct.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#FF9933] hover:bg-[#92400E] text-white text-sm font-bold shadow-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order / Enquire on WhatsApp
                    </a>
                    <a
                      href="#custom-room-art"
                      onClick={() => setSelectedProduct(null)}
                      className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#090605] text-[#FFF3C4] text-sm font-bold"
                    >
                      Customize for My Room
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
