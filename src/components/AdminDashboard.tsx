import { useState, useEffect } from 'react';
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Upload,
  ArrowLeft,
  Database,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import {
  supabase,
  isSupabaseConfigured,
  uploadAstroImage,
  SUPABASE_URL,
} from '../lib/supabase';
import {
  VASTU_REMEDIES,
  STORE_PRODUCTS,
  SERVICES,
  TESTIMONIALS,
  type RemedyProduct,
  type StoreItem,
  type ServiceItem,
} from '../data/astroData';
import type { TestimonialItem } from '../hooks/useSiteData';

type AdminTab = 'paintings' | 'store' | 'services' | 'testimonials';

export default function AdminDashboard({
  paintings,
  storeProducts,
  services,
  testimonials,
  onRefresh,
  onExit,
}: {
  paintings: RemedyProduct[];
  storeProducts: StoreItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  onRefresh: () => Promise<void>;
  onExit: () => void;
}) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [tab, setTab] = useState<AdminTab>('paintings');
  const [busy, setBusy] = useState(false);

  // Painting Form State
  const [pEditId, setPEditId] = useState<string | null>(null);
  const [pTitle, setPTitle] = useState('');
  const [pSubtitle, setPSubtitle] = useState('');
  const [pCategory, setPCategory] = useState('Handmade Vastu Art');
  const [pDirection, setPDirection] = useState('East Wall (Purva)');
  const [pImage, setPImage] = useState('');
  const [pMedium, setPMedium] = useState('Acrylic & Gold-Leaf on Canvas');
  const [pSize, setPSize] = useState('24" × 36" (Landscape)');
  const [pPrice, setPPrice] = useState('₹5,999 (Unframed) • ₹7,499 (Framed)');
  const [pFrame, setPFrame] = useState('Available — Teakwood / Antique Gold Frame');
  const [pCustom, setPCustom] = useState('Custom size & Vastu energy tuning available');
  const [pPlacement, setPPlacement] = useState('');
  const [pCare, setPCare] = useState('Dust gently with a dry microfiber cloth.');
  const [pBenefit, setPBenefit] = useState('');

  // Store Product Form State
  const [sEditId, setSEditId] = useState<string | null>(null);
  const [sName, setSName] = useState('');
  const [sCollection, setSCollection] = useState<StoreItem['collection']>('Gemstone Bracelets');
  const [sPrice, setSPrice] = useState('1499');
  const [sImage, setSImage] = useState('');
  const [sSpecs, setSSpecs] = useState('');
  const [sCare, setSCare] = useState('');

  // Service Form State
  const [svEditId, setSvEditId] = useState<string | null>(null);
  const [svTitle, setSvTitle] = useState('');
  const [svHindi, setSvHindi] = useState('');
  const [svBadge, setSvBadge] = useState('Consultation');
  const [svGroup, setSvGroup] = useState<ServiceItem['categoryGroup']>('Vedic & Prashna');
  const [svImage, setSvImage] = useState('/images/cosmic-temple-bg.jpg');
  const [svDesc, setSvDesc] = useState('');
  const [svNeeds, setSvNeeds] = useState('Date, time & place of birth');

  // Testimonial Form State
  const [tName, setTName] = useState('');
  const [tCity, setTCity] = useState('');
  const [tTopic, setTTopic] = useState('');
  const [tQuote, setTQuote] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (url: string) => void,
    folder: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setStatusMsg('Uploading image to Supabase Storage...');
    try {
      const url = await uploadAstroImage(file, folder);
      setter(url);
      setStatusMsg('Image uploaded successfully!');
    } catch (err) {
      setStatusMsg(`Upload error: ${(err as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleSeedDefaults = async () => {
    if (!supabase) return;
    setBusy(true);
    setStatusMsg('Seeding default paintings, store items, services & testimonials...');
    try {
      await supabase.from('paintings').upsert(
        VASTU_REMEDIES.map((p) => ({
          id: p.id,
          title: p.title,
          subtitle: p.subtitle,
          category: p.category,
          direction: p.direction,
          image: p.image,
          benefit: p.benefit,
          craft_type: p.craftType,
          medium: p.medium,
          size_orientation: p.sizeOrientation,
          price: p.price,
          price_num: p.priceNum,
          frame_option: p.frameOption,
          customization: p.customization,
          vastu_placement: p.vastuPlacement,
          care_instructions: p.careInstructions,
          whatsapp_text: p.whatsappText,
        }))
      );
      await supabase.from('store_products').upsert(
        STORE_PRODUCTS.map((sp) => ({
          id: sp.id,
          name: sp.name,
          collection: sp.collection,
          price: sp.price,
          price_formatted: sp.priceFormatted,
          image: sp.image,
          specs: sp.specs,
          care_and_origin: sp.careAndOrigin,
        }))
      );
      await supabase.from('services').upsert(
        SERVICES.map((s) => ({
          id: s.id,
          title: s.title,
          hindi_tag: s.hindiTag,
          badge: s.badge,
          category_group: s.categoryGroup,
          image: s.image,
          description: s.description,
          highlights: s.highlights,
          booking_needs: s.bookingNeeds,
          whatsapp_text: s.whatsappText,
        }))
      );
      await supabase.from('testimonials').insert(TESTIMONIALS);
      await onRefresh();
      setStatusMsg('Default website data synced to Supabase!');
    } catch (err) {
      setStatusMsg(`Seed error: ${(err as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const savePainting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const id = pEditId || `painting-${Date.now()}`;
    const numMatch = pPrice.replace(/,/g, '').match(/\d+/);
    const { error } = await supabase.from('paintings').upsert({
      id,
      title: pTitle,
      subtitle: pSubtitle,
      category: pCategory,
      direction: pDirection,
      image: pImage || '/images/vastu-sunrise-art.jpg',
      benefit: pBenefit,
      craft_type: 'Original handmade & custom-made',
      medium: pMedium,
      size_orientation: pSize,
      price: pPrice,
      price_num: numMatch ? Number(numMatch[0]) : 5999,
      frame_option: pFrame,
      customization: pCustom,
      vastu_placement: pPlacement,
      care_instructions: pCare,
      whatsapp_text: `Namaste! I want to enquire about ${pTitle} from Astro AV Service.`,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Error: ${error.message}`);
    } else {
      setPEditId(null);
      setPTitle('');
      setPSubtitle('');
      setPImage('');
      setPBenefit('');
      setPPlacement('');
      await onRefresh();
      setStatusMsg('Painting saved live!');
    }
  };

  const deleteItem = async (table: string, id: string) => {
    if (!supabase || !confirm('Delete this item permanently?')) return;
    setBusy(true);
    await supabase.from(table).delete().eq('id', id);
    await onRefresh();
    setBusy(false);
    setStatusMsg('Item deleted.');
  };

  const saveStoreItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const numPrice = Number(sPrice) || 1499;
    const id = sEditId || `store-${Date.now()}`;
    const { error } = await supabase.from('store_products').upsert({
      id,
      name: sName,
      collection: sCollection,
      price: numPrice,
      price_formatted: `₹${numPrice.toLocaleString('en-IN')}`,
      image: sImage || '/images/product-gemstone-bracelet.jpg',
      specs: sSpecs,
      care_and_origin: sCare,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Error: ${error.message}`);
    } else {
      setSEditId(null);
      setSName('');
      setSImage('');
      setSSpecs('');
      setSCare('');
      await onRefresh();
      setStatusMsg('Store product saved live!');
    }
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const id = svEditId || `service-${Date.now()}`;
    const { error } = await supabase.from('services').upsert({
      id,
      title: svTitle,
      hindi_tag: svHindi,
      badge: svBadge,
      category_group: svGroup,
      image: svImage,
      description: svDesc,
      highlights: ['1-on-1 Session', 'Practical Remedies', 'Confidential'],
      booking_needs: svNeeds,
      whatsapp_text: `Namaste! I want to book ${svTitle} with Astro AV Service.`,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Error: ${error.message}`);
    } else {
      setSvEditId(null);
      setSvTitle('');
      setSvHindi('');
      setSvDesc('');
      await onRefresh();
      setStatusMsg('Service saved live!');
    }
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.from('testimonials').insert({
      name: tName,
      city: tCity,
      topic: tTopic,
      quote: tQuote,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Error: ${error.message}`);
    } else {
      setTName('');
      setTCity('');
      setTTopic('');
      setTQuote('');
      await onRefresh();
      setStatusMsg('Testimonial added live!');
    }
  };

  return (
    <div className="min-h-screen bg-[#090605] text-white p-4 sm:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#140D09] border border-[#2E2019] rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#FDE68A]">
                Astro AV Service — Admin Studio
              </h1>
              <p className="text-xs text-zinc-400">
                Add, edit, delete paintings, store products, services &amp; reviews
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F140E] border border-[#2E2019] text-xs font-bold text-zinc-200 hover:border-[#FF9933] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </button>
            {userEmail && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-950/60 border border-red-700/40 text-xs font-bold text-red-200 hover:bg-red-900/60 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        {/* Setup Warning if VITE_SUPABASE_ANON_KEY not yet added */}
        {!isSupabaseConfigured && (
          <div className="rounded-2xl bg-[#1F140E] border border-[#FF9933]/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#FF9933] font-bold">
              <AlertCircle className="w-5 h-5" />
              Supabase Anon Key Needed to Activate Live Admin
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Your Supabase URL (<code>{SUPABASE_URL}</code>) is already wired in. To
              enable live login &amp; uploads:
            </p>
            <ol className="list-decimal list-inside text-xs sm:text-sm text-zinc-300 space-y-1">
              <li>
                Run <code>supabase_setup.sql</code> in your Supabase{' '}
                <strong>SQL Editor</strong>.
              </li>
              <li>
                Create an admin user in Supabase <strong>Authentication → Users</strong>.
              </li>
              <li>
                Copy your <strong>anon / publishable key</strong> from Supabase{' '}
                <strong>Project Settings → API</strong> and add{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> in Vercel Environment Variables (and{' '}
                <code>.env.local</code> for local testing).
              </li>
            </ol>
          </div>
        )}

        {/* Login Screen */}
        {isSupabaseConfigured && !userEmail && (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto bg-[#140D09] border border-[#2E2019] rounded-2xl p-7 space-y-4 shadow-2xl"
          >
            <div className="flex items-center gap-2 text-[#FF9933] font-serif text-xl font-bold">
              <Lock className="w-5 h-5" />
              Admin Sign In
            </div>
            {authError && (
              <div className="text-xs text-red-300 bg-red-950/60 border border-red-800 rounded-lg p-3">
                {authError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@astroav.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm cursor-pointer"
            >
              {busy ? 'Signing in...' : 'Sign In to Admin Studio'}
            </button>
          </form>
        )}

        {/* Authenticated Admin Controls */}
        {isSupabaseConfigured && userEmail && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['paintings', `Vastu Paintings (${paintings.length})`],
                    ['store', `Spiritual Store (${storeProducts.length})`],
                    ['services', `Services (${services.length})`],
                    ['testimonials', `Reviews (${testimonials.length})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                      tab === key
                        ? 'bg-[#FF9933] text-[#090605]'
                        : 'bg-[#140D09] text-zinc-300 border border-[#2E2019]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSeedDefaults}
                disabled={busy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F140E] border border-[#FF9933]/40 text-xs font-bold text-[#FDE68A] hover:bg-[#2E2019] cursor-pointer"
              >
                <Database className="w-4 h-4 text-[#FF9933]" />
                Sync Default Data to Supabase
              </button>
            </div>

            {statusMsg && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2ED573] bg-[#140D09] border border-[#2ED573]/40 rounded-xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4" />
                {statusMsg}
              </div>
            )}

            {/* TAB 1: PAINTINGS MANAGER */}
            {tab === 'paintings' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={savePainting}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    {pEditId ? 'Edit Painting' : 'Post New Handmade Painting'}
                  </h2>

                  <label className="block cursor-pointer rounded-xl border border-dashed border-[#FF9933]/60 bg-[#090605] p-3 text-center text-xs text-[#FDE68A]">
                    <Upload className="w-5 h-5 mx-auto mb-1 text-[#FF9933]" />
                    <span>Upload Painting Photo (from Phone / PC)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setPImage, 'paintings')}
                      className="hidden"
                    />
                  </label>

                  <input
                    type="text"
                    required
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    placeholder="Or paste Image URL (/images/...)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    required
                    value={pTitle}
                    onChange={(e) => setPTitle(e.target.value)}
                    placeholder="Painting Title *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <input
                    type="text"
                    value={pSubtitle}
                    onChange={(e) => setPSubtitle(e.target.value)}
                    placeholder="Subtitle (e.g. New beginnings & positivity)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value)}
                      placeholder="Category"
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                    <input
                      type="text"
                      value={pDirection}
                      onChange={(e) => setPDirection(e.target.value)}
                      placeholder="Vastu Direction"
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    placeholder="Price (e.g. ₹5,999 Unframed • ₹7,499 Framed)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pMedium}
                    onChange={(e) => setPMedium(e.target.value)}
                    placeholder="Medium (Acrylic / Canvas / Mixed Media)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pSize}
                    onChange={(e) => setPSize(e.target.value)}
                    placeholder="Size & Orientation"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pFrame}
                    onChange={(e) => setPFrame(e.target.value)}
                    placeholder="Frame Availability"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pCustom}
                    onChange={(e) => setPCustom(e.target.value)}
                    placeholder="Customization Option"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={2}
                    value={pPlacement}
                    onChange={(e) => setPPlacement(e.target.value)}
                    placeholder="Suggested Vastu Placement"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={2}
                    value={pBenefit}
                    onChange={(e) => setPBenefit(e.target.value)}
                    placeholder="Benefit / Story"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pCare}
                    onChange={(e) => setPCare(e.target.value)}
                    placeholder="Care Instructions"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {pEditId ? 'Update Painting' : 'Publish Painting Live'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {paintings.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 bg-[#140D09] border border-[#2E2019] rounded-2xl p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-serif font-bold text-base text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#FF9933] font-semibold">{item.price}</div>
                        <div className="text-[11px] text-zinc-400">{item.direction}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPEditId(item.id);
                            setPTitle(item.title);
                            setPSubtitle(item.subtitle);
                            setPCategory(item.category);
                            setPDirection(item.direction);
                            setPImage(item.image);
                            setPMedium(item.medium);
                            setPSize(item.sizeOrientation);
                            setPPrice(item.price);
                            setPFrame(item.frameOption);
                            setPCustom(item.customization);
                            setPPlacement(item.vastuPlacement);
                            setPCare(item.careInstructions);
                            setPBenefit(item.benefit);
                          }}
                          className="p-2 rounded-lg bg-[#1F140E] text-[#FDE68A] hover:bg-[#FF9933] hover:text-[#090605] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem('paintings', item.id)}
                          className="p-2 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-800 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: STORE MANAGER */}
            {tab === 'store' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={saveStoreItem}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    {sEditId ? 'Edit Product' : 'Add Store Product'}
                  </h2>
                  <label className="block cursor-pointer rounded-xl border border-dashed border-[#FF9933]/60 bg-[#090605] p-3 text-center text-xs text-[#FDE68A]">
                    <Upload className="w-5 h-5 mx-auto mb-1 text-[#FF9933]" />
                    <span>Upload Product Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setSImage, 'store')}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    required
                    value={sImage}
                    onChange={(e) => setSImage(e.target.value)}
                    placeholder="Image URL"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    required
                    value={sName}
                    onChange={(e) => setSName(e.target.value)}
                    placeholder="Product Name *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <select
                    value={sCollection}
                    onChange={(e) => setSCollection(e.target.value as StoreItem['collection'])}
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  >
                    <option>Gemstone Bracelets</option>
                    <option>Rudraksha</option>
                    <option>Yantra &amp; Spiritual</option>
                    <option>Vastu / Feng Shui</option>
                  </select>
                  <input
                    type="number"
                    required
                    value={sPrice}
                    onChange={(e) => setSPrice(e.target.value)}
                    placeholder="Price in INR (e.g. 1499)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={sSpecs}
                    onChange={(e) => setSSpecs(e.target.value)}
                    placeholder="Specs (bead size, material, dimensions)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={2}
                    value={sCare}
                    onChange={(e) => setSCare(e.target.value)}
                    placeholder="Origin, care & return notes"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    {sEditId ? 'Update Product' : 'Publish Product Live'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {storeProducts.map((sp) => (
                    <div
                      key={sp.id}
                      className="flex items-center gap-4 bg-[#140D09] border border-[#2E2019] rounded-2xl p-4"
                    >
                      <img
                        src={sp.image}
                        alt={sp.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-serif font-bold text-sm text-white truncate">
                          {sp.name}
                        </div>
                        <div className="text-xs text-[#FF9933] font-bold">
                          {sp.priceFormatted} • {sp.collection}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSEditId(sp.id);
                            setSName(sp.name);
                            setSCollection(sp.collection);
                            setSPrice(String(sp.price));
                            setSImage(sp.image);
                            setSSpecs(sp.specs);
                            setSCare(sp.careAndOrigin);
                          }}
                          className="p-2 rounded-lg bg-[#1F140E] text-[#FDE68A] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem('store_products', sp.id)}
                          className="p-2 rounded-lg bg-red-950/60 text-red-300 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: SERVICES MANAGER */}
            {tab === 'services' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={saveService}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    {svEditId ? 'Edit Service' : 'Add Consultation Service'}
                  </h2>
                  <input
                    type="text"
                    required
                    value={svTitle}
                    onChange={(e) => setSvTitle(e.target.value)}
                    placeholder="Service Title *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <input
                    type="text"
                    value={svHindi}
                    onChange={(e) => setSvHindi(e.target.value)}
                    placeholder="Hindi Tag"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={svBadge}
                      onChange={(e) => setSvBadge(e.target.value)}
                      placeholder="Badge"
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                    <select
                      value={svGroup}
                      onChange={(e) => setSvGroup(e.target.value as ServiceItem['categoryGroup'])}
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    >
                      <option>Vedic &amp; Prashna</option>
                      <option>Tarot &amp; Kodi</option>
                      <option>Reiki &amp; Crystal Healing</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={svNeeds}
                    onChange={(e) => setSvNeeds(e.target.value)}
                    placeholder="Details Needed"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={3}
                    required
                    value={svDesc}
                    onChange={(e) => setSvDesc(e.target.value)}
                    placeholder="Service Description *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    {svEditId ? 'Update Service' : 'Save Service'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-2.5">
                  {services.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-4 bg-[#140D09] border border-[#2E2019] rounded-xl p-4"
                    >
                      <div className="min-w-0">
                        <div className="font-serif font-bold text-base text-white truncate">
                          {s.title}
                        </div>
                        <div className="text-xs text-zinc-400">{s.categoryGroup}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSvEditId(s.id);
                            setSvTitle(s.title);
                            setSvHindi(s.hindiTag);
                            setSvBadge(s.badge);
                            setSvGroup(s.categoryGroup);
                            setSvImage(s.image);
                            setSvDesc(s.description);
                            setSvNeeds(s.bookingNeeds);
                          }}
                          className="p-2 rounded-lg bg-[#1F140E] text-[#FDE68A] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem('services', s.id)}
                          className="p-2 rounded-lg bg-red-950/60 text-red-300 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: TESTIMONIALS */}
            {tab === 'testimonials' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={saveTestimonial}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    Add Client Review
                  </h2>
                  <input
                    type="text"
                    required
                    value={tName}
                    onChange={(e) => setTName(e.target.value)}
                    placeholder="Client Name *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <input
                    type="text"
                    value={tCity}
                    onChange={(e) => setTCity(e.target.value)}
                    placeholder="City"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={tTopic}
                    onChange={(e) => setTTopic(e.target.value)}
                    placeholder="Topic (e.g. Vastu Painting)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={3}
                    required
                    value={tQuote}
                    onChange={(e) => setTQuote(e.target.value)}
                    placeholder="Client Review Quote *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    Publish Review
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {testimonials.map((t, idx) => (
                    <div
                      key={t.id || idx}
                      className="flex items-start justify-between gap-4 bg-[#140D09] border border-[#2E2019] rounded-xl p-4"
                    >
                      <div>
                        <div className="font-bold text-sm text-white">
                          {t.name} <span className="text-xs text-zinc-400">({t.city})</span>
                        </div>
                        <p className="text-xs text-zinc-300 italic mt-1">“{t.quote}”</p>
                      </div>
                      {t.id && (
                        <button
                          type="button"
                          onClick={() => deleteItem('testimonials', t.id!)}
                          className="p-2 rounded-lg bg-red-950/60 text-red-300 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
