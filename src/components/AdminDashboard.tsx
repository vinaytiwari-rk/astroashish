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
  Eye,
  EyeOff,
  Sliders,
  Shield,
  Link2,
  Printer,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import RichArticleEditor from './RichArticleEditor';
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
  KNOWLEDGE_ARTICLES,
  type RemedyProduct,
  type StoreItem,
  type ServiceItem,
  type KnowledgeArticle,
  type ArticleLink,
  type SiteSettings,
} from '../data/astroData';
import type { TestimonialItem, GalleryPhoto, SocialPostItem, EnquiryItem } from '../hooks/useSiteData';

type AdminTab =
  | 'paintings'
  | 'store'
  | 'services'
  | 'articles'
  | 'testimonials'
  | 'gallery'
  | 'social'
  | 'enquiries'
  | 'controls'
  | 'security';

const SECTION_TOGGLES: { key: keyof SiteSettings; label: string }[] = [
  { key: 'showQuickStrip', label: '6-Category Quick Strip' },
  { key: 'showDeities', label: 'Sacred Deities (Shiva, Vishnu, Laxmi, Durga, Ganesh, Saraswati)' },
  { key: 'showAbout', label: 'About Pt. Ashish & Philosophy' },
  { key: 'showServices', label: 'Services & 12-Modality Explorer' },
  { key: 'showPaintings', label: 'Handmade Vastu Paintings Gallery' },
  { key: 'showCustomRoom', label: 'Custom Room Photo & Wall Dimensions Studio' },
  { key: 'showStore', label: 'Spiritual Store & Shopping Bag' },
  { key: 'showGallery', label: 'Photo Gallery (with Captions)' },
  { key: 'showSocialFeed', label: 'Live YouTube & Instagram Feed (In-Page Player)' },
  { key: 'showKnowledge', label: 'Consultation Process & Knowledge Centre' },
  { key: 'showTools', label: 'Astrology Software Engine (Kundali, Lo Shu, Milan, Oracle)' },
  { key: 'showTestimonials', label: 'Client Reviews / Testimonials' },
  { key: 'showBooking', label: 'Direct WhatsApp Booking Form' },
];

export default function AdminDashboard({
  paintings,
  storeProducts,
  services,
  testimonials,
  galleryPhotos,
  socialPosts,
  articles,
  siteSettings,
  onRefresh,
  onExit,
}: {
  paintings: RemedyProduct[];
  storeProducts: StoreItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  galleryPhotos: GalleryPhoto[];
  socialPosts: SocialPostItem[];
  articles: KnowledgeArticle[];
  siteSettings: SiteSettings;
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

  // Gallery Form State
  const [gEditId, setGEditId] = useState<string | null>(null);
  const [gImage, setGImage] = useState('');
  const [gCaption, setGCaption] = useState('');
  const [gCategory, setGCategory] = useState('Studio & Events');

  // Enquiries Inbox State
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);

  // Social Feed Form State
  const [smPlatform, setSmPlatform] = useState<'youtube' | 'instagram'>('youtube');
  const [smTitle, setSmTitle] = useState('');
  const [smUrl, setSmUrl] = useState('');

  // Articles Form State
  const [aEditId, setAEditId] = useState<string | null>(null);
  const [aTitle, setATitle] = useState('');
  const [aCategory, setACategory] = useState('Jyotish');
  const [aReadTime, setAReadTime] = useState('4 min read');
  const [aImage, setAImage] = useState('');
  const [aSummary, setASummary] = useState('');
  const [aBody, setABody] = useState('');
  const [aLinks, setALinks] = useState<ArticleLink[]>([]);
  const [aLinkLabel, setALinkLabel] = useState('');
  const [aLinkUrl, setALinkUrl] = useState('');

  // Website Controls State
  const [cfg, setCfg] = useState<SiteSettings>(siteSettings);

  // Account Security State
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');

  useEffect(() => {
    setCfg(siteSettings);
  }, [siteSettings]);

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

  const loadEnquiries = async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) {
      setEnquiries(
        data.map((r) => ({
          id: r.id,
          type: r.type,
          name: r.name,
          topic: r.topic || '',
          details: r.details || {},
          imageUrl: r.image_url || '',
          status: r.status || 'New',
          createdAt: r.created_at,
        }))
      );
    }
  };

  useEffect(() => {
    if (userEmail) loadEnquiries();
  }, [userEmail]);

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

  const toggleVisibility = async (table: string, id: string, currentVisible?: boolean) => {
    if (!supabase) return;
    setBusy(true);
    const nextVisible = currentVisible === false;
    const { error } = await supabase
      .from(table)
      .update({ is_visible: nextVisible })
      .eq('id', id);
    await onRefresh();
    setBusy(false);
    setStatusMsg(
      error
        ? `Error: ${error.message}`
        : nextVisible
          ? 'Item is now visible on website.'
          : 'Item hidden from website (not deleted).'
    );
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
          is_visible: true,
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
          is_visible: true,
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
          is_visible: true,
        }))
      );
      await supabase.from('testimonials').insert(TESTIMONIALS);
      await supabase.from('articles').upsert(
        KNOWLEDGE_ARTICLES.map((art) => ({
          id: art.id,
          title: art.title,
          category: art.category,
          read_time: art.readTime,
          image: art.image || '',
          summary: art.summary,
          content: art.content,
          links: art.links || [],
          is_visible: true,
        }))
      );
      await supabase.from('site_settings').upsert({ id: 'main', settings: cfg });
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
      is_visible: true,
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
      is_visible: true,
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
      is_visible: true,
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

  const dismissDefaultGalleryPhoto = async (defaultId: string, hideOnly = false) => {
    if (!supabase) return;
    setBusy(true);
    if (hideOnly) {
      const remaining = galleryPhotos.map((item) => ({
        image: item.image,
        caption: item.caption,
        category: item.category,
        is_visible: item.id === defaultId ? false : item.isVisible !== false,
      }));
      const { error } = await supabase.from('gallery_photos').insert(remaining);
      await onRefresh();
      setBusy(false);
      setStatusMsg(error ? `Gallery error: ${error.message}` : 'Photo hidden from website.');
      return;
    }
    const prevDismissed = cfg.dismissedDefaultGalleryIds || [];
    const nextCfg: SiteSettings = {
      ...cfg,
      dismissedDefaultGalleryIds: Array.from(new Set([...prevDismissed, defaultId])),
    };
    const { error } = await supabase
      .from('site_settings')
      .upsert({ id: 'main', settings: nextCfg, updated_at: new Date().toISOString() });
    if (!error) setCfg(nextCfg);
    await onRefresh();
    setBusy(false);
    setStatusMsg(error ? `Gallery error: ${error.message}` : 'Gallery photo deleted.');
  };

  const saveGalleryPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !gImage) return;
    setBusy(true);
    const { error } = gEditId
      ? await supabase
          .from('gallery_photos')
          .update({
            image: gImage,
            caption: gCaption,
            category: gCategory,
          })
          .eq('id', gEditId)
      : await supabase.from('gallery_photos').insert({
          image: gImage,
          caption: gCaption,
          category: gCategory,
          is_visible: true,
        });
    setBusy(false);
    if (error) {
      setStatusMsg(`Gallery error: ${error.message}`);
    } else {
      setGEditId(null);
      setGImage('');
      setGCaption('');
      setGCategory('Studio & Events');
      await onRefresh();
      setStatusMsg(gEditId ? 'Gallery photo updated live!' : 'Gallery photo published live!');
    }
  };

  const saveSocialPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !smUrl) return;
    setBusy(true);
    const { error } = await supabase.from('social_posts').insert({
      platform: smPlatform,
      title: smTitle,
      url: smUrl,
      is_visible: true,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Feed error: ${error.message}`);
    } else {
      setSmTitle('');
      setSmUrl('');
      await onRefresh();
      setStatusMsg('Added to Live YouTube/Instagram Feed!');
    }
  };

  const saveSiteControls = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase
      .from('site_settings')
      .upsert({ id: 'main', settings: cfg, updated_at: new Date().toISOString() });
    await onRefresh();
    setBusy(false);
    setStatusMsg(error ? `Error: ${error.message}` : 'Website Controls & Visibility saved live!');
  };

  const addArticleLink = () => {
    const cleanUrl = aLinkUrl.trim();
    if (!cleanUrl) return;
    setALinks((prev) => [
      ...prev,
      { label: aLinkLabel.trim() || cleanUrl, url: cleanUrl },
    ]);
    setALinkLabel('');
    setALinkUrl('');
  };

  const saveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !aTitle.trim()) return;
    setBusy(true);
    const id = aEditId || `article-${Date.now()}`;
    const isHtml = /<[a-z][\s\S]*>/i.test(aBody);
    const contentPayload = isHtml
      ? [aBody]
      : aBody
          .split(/\n+/)
          .map((line) => line.trim())
          .filter(Boolean);
    const finalLinks = [...aLinks];
    if (aLinkUrl.trim()) {
      finalLinks.push({
        label: aLinkLabel.trim() || aLinkUrl.trim(),
        url: aLinkUrl.trim(),
      });
    }
    const { error } = await supabase.from('articles').upsert({
      id,
      title: aTitle.trim(),
      category: aCategory.trim() || 'Jyotish',
      read_time: aReadTime.trim() || '4 min read',
      image: aImage.trim(),
      summary: aSummary.trim(),
      content: contentPayload,
      links: finalLinks,
      is_visible: true,
    });
    setBusy(false);
    if (error) {
      setStatusMsg(`Article error: ${error.message}`);
    } else {
      setAEditId(null);
      setATitle('');
      setACategory('Jyotish');
      setAReadTime('4 min read');
      setAImage('');
      setASummary('');
      setABody('');
      setALinks([]);
      setALinkLabel('');
      setALinkUrl('');
      await onRefresh();
      setStatusMsg('Article published live!');
    }
  };

  const resetArticleForm = () => {
    setAEditId(null);
    setATitle('');
    setACategory('Jyotish');
    setAReadTime('4 min read');
    setAImage('');
    setASummary('');
    setABody('');
    setALinks([]);
    setALinkLabel('');
    setALinkUrl('');
  };

  const handlePrintArticle = (art?: {
    title: string;
    category: string;
    readTime: string;
    image?: string;
    summary?: string;
    htmlBody: string;
    links?: { label: string; url: string }[];
  }) => {
    const data = art || {
      title: aTitle || 'Untitled Article',
      category: aCategory,
      readTime: aReadTime,
      image: aImage,
      summary: aSummary,
      htmlBody: aBody,
      links: aLinks,
    };
    const win = window.open('', '_blank', 'width=860,height=900');
    if (!win) return;
    const linksHtml =
      data.links && data.links.length > 0
        ? `<hr/><h3>Related Links</h3><ul>${data.links
            .map((l) => `<li><a href="${l.url}">${l.label || l.url}</a></li>`)
            .join('')}</ul>`
        : '';
    win.document.write(`<!doctype html><html><head><title>${data.title}</title>
      <style>
        body { font-family: Georgia, serif; color: #1c1917; max-width: 760px; margin: 36px auto; padding: 0 20px; line-height: 1.65; }
        .meta { color: #b45309; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; }
        h1 { margin: 6px 0 12px; font-size: 28px; }
        .summary { font-style: italic; color: #57534e; border-left: 3px solid #d97706; padding-left: 12px; }
        img { max-width: 100%; border-radius: 10px; margin: 12px 0; }
        .cover { width: 100%; max-height: 360px; object-fit: cover; }
        .footer { margin-top: 28px; font-size: 11px; color: #78716c; border-top: 1px solid #e7e5e4; padding-top: 10px; }
      </style></head><body>
      <div class="meta">Astro AV Service • ${data.category} • ${data.readTime}</div>
      <h1>${data.title}</h1>
      ${data.summary ? `<p class="summary">${data.summary}</p>` : ''}
      ${data.image ? `<img class="cover" src="${data.image}" alt="${data.title}" />` : ''}
      <div>${data.htmlBody}</div>
      ${linksHtml}
      <div class="footer">Printed from Astro AV Service Admin Studio • Pt. Ashish Bhardwaj</div>
      </body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 300);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    if (newPassword.length < 6) {
      setStatusMsg('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatusMsg('Passwords do not match.');
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setBusy(false);
    if (error) {
      setStatusMsg(`Password error: ${error.message}`);
    } else {
      setNewPassword('');
      setConfirmPassword('');
      setStatusMsg('Admin password updated successfully!');
    }
  };

  const handleUpdateEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !newAdminEmail) return;
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ email: newAdminEmail });
    setBusy(false);
    if (error) {
      setStatusMsg(`Email error: ${error.message}`);
    } else {
      setStatusMsg(
        `Confirmation link sent to ${newAdminEmail}. Click it to complete the email change.`
      );
      setNewAdminEmail('');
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
                {userEmail
                  ? `Signed in as ${userEmail}`
                  : 'Add, edit, hide, or delete website content'}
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

        {!isSupabaseConfigured && (
          <div className="rounded-2xl bg-[#1F140E] border border-[#FF9933]/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#FF9933] font-bold">
              <AlertCircle className="w-5 h-5" />
              Supabase Anon Key Needed
            </div>
            <p className="text-sm text-zinc-300">
              Add <code>VITE_SUPABASE_ANON_KEY</code> (from <code>{SUPABASE_URL}</code>) in
              Vercel Environment Variables and redeploy.
            </p>
          </div>
        )}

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

        {isSupabaseConfigured && userEmail && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['paintings', `Vastu Paintings (${paintings.length})`],
                    ['store', `Spiritual Store (${storeProducts.length})`],
                    ['services', `Services (${services.length})`],
                    ['articles', `Articles (${articles.length})`],
                    ['gallery', `Gallery (${galleryPhotos.length})`],
                    ['social', `YouTube & IG (${socialPosts.length})`],
                    ['enquiries', `Enquiries (${enquiries.length})`],
                    ['testimonials', `Reviews (${testimonials.length})`],
                    ['controls', 'Website Controls'],
                    ['security', 'Account & Security'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                      tab === key
                        ? 'bg-[#FF9933] text-[#090605]'
                        : 'bg-[#140D09] text-zinc-300 border border-[#2E2019] hover:border-[#FF9933]/50'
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
                Sync Default Data
              </button>
            </div>

            {statusMsg && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2ED573] bg-[#140D09] border border-[#2ED573]/40 rounded-xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMsg}</span>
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
                    placeholder="Price"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={pMedium}
                    onChange={(e) => setPMedium(e.target.value)}
                    placeholder="Medium"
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
                  {paintings.map((item) => {
                    const visible = item.isVisible !== false;
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center gap-4 bg-[#140D09] border rounded-2xl p-4 ${
                          visible ? 'border-[#2E2019]' : 'border-zinc-700 opacity-60'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-serif font-bold text-base text-white truncate">
                            {item.title} {!visible && <span className="text-xs text-amber-400">(Hidden)</span>}
                          </div>
                          <div className="text-xs text-[#FF9933] font-semibold">{item.price}</div>
                          <div className="text-[11px] text-zinc-400">{item.direction}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            title={visible ? 'Hide from website' : 'Show on website'}
                            onClick={() => toggleVisibility('paintings', item.id, item.isVisible)}
                            className="p-2 rounded-lg bg-[#1F140E] text-zinc-200 hover:border-[#FF9933] cursor-pointer"
                          >
                            {visible ? <Eye className="w-4 h-4 text-[#2ED573]" /> : <EyeOff className="w-4 h-4 text-zinc-400" />}
                          </button>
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
                    );
                  })}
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
                    placeholder="Price in INR"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={sSpecs}
                    onChange={(e) => setSSpecs(e.target.value)}
                    placeholder="Specs"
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
                  {storeProducts.map((sp) => {
                    const visible = sp.isVisible !== false;
                    return (
                      <div
                        key={sp.id}
                        className={`flex items-center gap-4 bg-[#140D09] border rounded-2xl p-4 ${
                          visible ? 'border-[#2E2019]' : 'border-zinc-700 opacity-60'
                        }`}
                      >
                        <img
                          src={sp.image}
                          alt={sp.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-serif font-bold text-sm text-white truncate">
                            {sp.name} {!visible && <span className="text-xs text-amber-400">(Hidden)</span>}
                          </div>
                          <div className="text-xs text-[#FF9933] font-bold">
                            {sp.priceFormatted} • {sp.collection}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            title={visible ? 'Hide from store' : 'Show in store'}
                            onClick={() => toggleVisibility('store_products', sp.id, sp.isVisible)}
                            className="p-2 rounded-lg bg-[#1F140E] cursor-pointer"
                          >
                            {visible ? <Eye className="w-4 h-4 text-[#2ED573]" /> : <EyeOff className="w-4 h-4 text-zinc-400" />}
                          </button>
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
                    );
                  })}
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
                  {services.map((s) => {
                    const visible = s.isVisible !== false;
                    return (
                      <div
                        key={s.id}
                        className={`flex items-center justify-between gap-4 bg-[#140D09] border rounded-xl p-4 ${
                          visible ? 'border-[#2E2019]' : 'border-zinc-700 opacity-60'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-serif font-bold text-base text-white truncate">
                            {s.title} {!visible && <span className="text-xs text-amber-400">(Hidden)</span>}
                          </div>
                          <div className="text-xs text-zinc-400">{s.categoryGroup}</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            title={visible ? 'Hide service' : 'Show service'}
                            onClick={() => toggleVisibility('services', s.id, s.isVisible)}
                            className="p-2 rounded-lg bg-[#1F140E] cursor-pointer"
                          >
                            {visible ? <Eye className="w-4 h-4 text-[#2ED573]" /> : <EyeOff className="w-4 h-4 text-zinc-400" />}
                          </button>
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
                    );
                  })}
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
                    placeholder="Topic"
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

            {/* TAB: GALLERY MANAGER */}
            {tab === 'gallery' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={saveGalleryPhoto}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                      {gEditId ? 'Edit Gallery Photo' : 'Add Photo to Gallery (with Caption)'}
                    </h2>
                    {gEditId && (
                      <button
                        type="button"
                        onClick={() => {
                          setGEditId(null);
                          setGImage('');
                          setGCaption('');
                          setGCategory('Studio & Events');
                        }}
                        className="text-xs text-zinc-400 hover:text-white cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>
                  <label className="block cursor-pointer rounded-xl border border-dashed border-[#FF9933]/60 bg-[#090605] p-4 text-center text-xs text-[#FDE68A]">
                    <Upload className="w-5 h-5 mx-auto mb-1 text-[#FF9933]" />
                    <span>Upload Photo from Phone / PC</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setGImage, 'gallery')}
                      className="hidden"
                    />
                  </label>
                  {gImage && (
                    <img
                      src={gImage}
                      alt="Gallery preview"
                      className="w-full h-36 object-cover rounded-xl border border-[#2E2019]"
                    />
                  )}
                  <input
                    type="text"
                    required
                    value={gImage}
                    onChange={(e) => setGImage(e.target.value)}
                    placeholder="Or paste Image URL *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <input
                    type="text"
                    value={gCategory}
                    onChange={(e) => setGCategory(e.target.value)}
                    placeholder="Category (e.g. Puja, Event, Studio)"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <textarea
                    rows={3}
                    required
                    value={gCaption}
                    onChange={(e) => setGCaption(e.target.value)}
                    placeholder="Write Photo Caption *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    {gEditId ? 'Update Photo Live' : 'Publish Photo to Gallery'}
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {galleryPhotos.map((g) => {
                    const visible = g.isVisible !== false;
                    const isDefault = g.id.startsWith('default-');
                    return (
                      <div
                        key={g.id}
                        className="flex items-center gap-4 bg-[#140D09] border border-[#2E2019] rounded-2xl p-4"
                      >
                        <img
                          src={g.image}
                          alt={g.caption}
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF9933]">
                            {g.category}
                          </span>
                          <p className="text-xs sm:text-sm text-white line-clamp-2">{g.caption}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setGEditId(isDefault ? null : g.id);
                              setGImage(g.image);
                              setGCaption(g.caption);
                              setGCategory(g.category);
                              if (isDefault) {
                                setStatusMsg(
                                  'Loaded starter photo into form — click Publish Photo to Gallery to save your own copy.'
                                );
                              }
                            }}
                            title="Edit Photo & Caption"
                            className="p-2 rounded-lg bg-[#1F140E] text-[#FDE68A] hover:bg-[#2E2019] cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isDefault) {
                                dismissDefaultGalleryPhoto(g.id, true);
                                return;
                              }
                              toggleVisibility('gallery_photos', g.id, g.isVisible);
                            }}
                            title={visible ? 'Hide from Website' : 'Show on Website'}
                            className="p-2 rounded-lg bg-[#1F140E] cursor-pointer"
                          >
                            {visible ? (
                              <Eye className="w-4 h-4 text-[#2ED573]" />
                            ) : (
                              <EyeOff className="w-4 h-4 text-zinc-400" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isDefault) {
                                dismissDefaultGalleryPhoto(g.id, false);
                                return;
                              }
                              deleteItem('gallery_photos', g.id);
                            }}
                            title="Delete Photo"
                            className="p-2 rounded-lg bg-red-950/60 text-red-300 hover:bg-red-900/70 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB: YOUTUBE & INSTAGRAM LIVE FEED */}
            {tab === 'social' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <form
                  onSubmit={saveSocialPost}
                  className="lg:col-span-5 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3"
                >
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    Add YouTube Video or Instagram Reel/Post
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Videos &amp; Reels added here play directly inside the website. (For
                    automatic YouTube RSS updates, also paste your Channel ID in Website
                    Controls.)
                  </p>
                  <select
                    value={smPlatform}
                    onChange={(e) => setSmPlatform(e.target.value as 'youtube' | 'instagram')}
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  >
                    <option value="youtube">YouTube Video / Short</option>
                    <option value="instagram">Instagram Post / Reel</option>
                  </select>
                  <input
                    type="text"
                    value={smTitle}
                    onChange={(e) => setSmTitle(e.target.value)}
                    placeholder="Title / Caption"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-sm text-white"
                  />
                  <input
                    type="url"
                    required
                    value={smUrl}
                    onChange={(e) => setSmUrl(e.target.value)}
                    placeholder="Paste YouTube or Instagram URL *"
                    className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    Add to Live Website Player
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {socialPosts.map((sp) => (
                    <div
                      key={sp.id}
                      className="flex items-center justify-between gap-4 bg-[#140D09] border border-[#2E2019] rounded-xl p-4"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF9933]">
                          {sp.platform}
                        </span>
                        <div className="font-bold text-sm text-white truncate">
                          {sp.title || sp.url}
                        </div>
                        <div className="text-xs text-zinc-400 truncate">{sp.url}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteItem('social_posts', sp.id)}
                        className="p-2 rounded-lg bg-red-950/60 text-red-300 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: ENQUIRIES & ORDERS INBOX */}
            {tab === 'enquiries' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    Consultation Bookings &amp; Custom Room Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={loadEnquiries}
                    className="px-3 py-1.5 rounded-lg bg-[#1F140E] border border-[#2E2019] text-xs font-bold text-[#FDE68A] cursor-pointer"
                  >
                    Refresh Inbox
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <div className="rounded-2xl bg-[#140D09] border border-[#2E2019] p-8 text-center text-sm text-zinc-400">
                    No enquiries yet. Bookings and Custom Room uploads submitted on the site
                    will appear here automatically.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-[#140D09] border border-[#2E2019] rounded-2xl p-5 flex flex-col sm:flex-row gap-4 justify-between"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FF9933]/15 text-[#FF9933]">
                              {enq.type === 'custom_room' ? 'Custom Room Art' : 'Consultation'}
                            </span>
                            <span className="font-bold text-sm text-white">{enq.name}</span>
                            <span className="text-xs text-zinc-400">
                              • {new Date(enq.createdAt).toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-[#FDE68A]">
                            Topic: {enq.topic}
                          </div>
                          <div className="text-xs text-zinc-300 flex flex-wrap gap-x-4 gap-y-1">
                            {Object.entries(enq.details || {}).map(([k, v]) =>
                              v ? (
                                <span key={k}>
                                  <strong className="text-zinc-400">{k}:</strong> {String(v)}
                                </span>
                              ) : null
                            )}
                          </div>
                          {enq.imageUrl && (
                            <a
                              href={enq.imageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block text-xs text-[#2ED573] underline pt-1"
                            >
                              View Uploaded Room Photo ↗
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-start">
                          <select
                            value={enq.status}
                            onChange={async (e) => {
                              if (!supabase) return;
                              await supabase
                                .from('enquiries')
                                .update({ status: e.target.value })
                                .eq('id', enq.id);
                              loadEnquiries();
                            }}
                            className="px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-xs font-bold text-[#FDE68A]"
                          >
                            <option>New</option>
                            <option>Scheduled</option>
                            <option>Completed</option>
                          </select>
                          <button
                            type="button"
                            onClick={async () => {
                              if (!supabase) return;
                              await supabase.from('enquiries').delete().eq('id', enq.id);
                              loadEnquiries();
                            }}
                            className="p-2 rounded-lg bg-red-950/60 text-red-300 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: WEBSITE CONTROLS (SHOW/HIDE SECTIONS & EDIT TEXT/LINKS) */}
            {tab === 'controls' && (
              <form
                onSubmit={saveSiteControls}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-6 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#FDE68A] font-serif text-xl font-bold mb-2">
                    <Sliders className="w-5 h-5 text-[#FF9933]" />
                    Show / Hide Website Sections
                  </div>
                  {SECTION_TOGGLES.map((item) => {
                    const checked = Boolean(cfg[item.key]);
                    return (
                      <label
                        key={item.key}
                        className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#090605] border border-[#2E2019] cursor-pointer"
                      >
                        <span className="text-xs sm:text-sm font-medium text-zinc-200">
                          {item.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setCfg((prev) => ({ ...prev, [item.key]: e.target.checked }))
                          }
                          className="w-5 h-5 accent-[#FF9933] cursor-pointer"
                        />
                      </label>
                    );
                  })}
                </div>

                <div className="lg:col-span-6 bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-4">
                  <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                    Guruji Photo, Text &amp; Live Feed Settings
                  </h2>

                  {/* Upload Guruji's Own Profile Photo */}
                  <div className="rounded-xl bg-[#090605] border border-[#2E2019] p-4 flex items-center gap-4">
                    <img
                      src={cfg.gurujiPhotoUrl || '/images/pt-ashish-namaste.jpg'}
                      alt="Guruji Portrait"
                      className="w-16 h-20 rounded-lg object-cover object-top border border-[#FF9933]/40 shrink-0"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="text-xs font-bold text-[#FDE68A]">
                        Pt. Ashish Bhardwaj Profile Photo
                      </div>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF9933] text-[#090605] text-xs font-bold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        Change Guruji Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleFileUpload(
                              e,
                              (url) => setCfg((prev) => ({ ...prev, gurujiPhotoUrl: url })),
                              'guruji'
                            )
                          }
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      YouTube Channel ID / RSS URL (for Auto-Updating RSS Feed)
                    </label>
                    <input
                      type="text"
                      value={cfg.youtubeChannelId}
                      onChange={(e) => setCfg({ ...cfg, youtubeChannelId: e.target.value })}
                      placeholder="e.g. UCxxxxxxxxxxxxxxxxxxxxxx"
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Instagram RSS / JSON Feed URL (Optional Auto-Feed)
                    </label>
                    <input
                      type="url"
                      value={cfg.instagramFeedUrl}
                      onChange={(e) => setCfg({ ...cfg, instagramFeedUrl: e.target.value })}
                      placeholder="https://rss.app/feeds/..."
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Header Marquee Text
                    </label>
                    <input
                      type="text"
                      value={cfg.marqueeText}
                      onChange={(e) => setCfg({ ...cfg, marqueeText: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Hero Description
                    </label>
                    <textarea
                      rows={3}
                      value={cfg.heroSubtitle}
                      onChange={(e) => setCfg({ ...cfg, heroSubtitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Philosophy Quote
                    </label>
                    <textarea
                      rows={2}
                      value={cfg.philosophyQuote}
                      onChange={(e) => setCfg({ ...cfg, philosophyQuote: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        WhatsApp Display Number
                      </label>
                      <input
                        type="text"
                        value={cfg.whatsappDisplay}
                        onChange={(e) => setCfg({ ...cfg, whatsappDisplay: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        Instagram URL
                      </label>
                      <input
                        type="url"
                        value={cfg.instagramUrl}
                        onChange={(e) => setCfg({ ...cfg, instagramUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      YouTube Channel URL
                    </label>
                    <input
                      type="url"
                      value={cfg.youtubeUrl}
                      onChange={(e) => setCfg({ ...cfg, youtubeUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#090605] border border-[#2E2019] text-xs text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3.5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    Save Website Controls Live
                  </button>
                </div>
              </form>
            )}

            {/* TAB 6: ACCOUNT & SECURITY (CHANGE PASSWORD / EMAIL) */}
            {tab === 'security' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <form
                  onSubmit={handleUpdatePassword}
                  className="bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 font-serif text-xl font-bold text-[#FDE68A]">
                    <Shield className="w-5 h-5 text-[#FF9933]" />
                    Change Admin Password
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      New Password (min 6 chars)
                    </label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm cursor-pointer"
                  >
                    Update Password
                  </button>
                </form>

                <form
                  onSubmit={handleUpdateEmail}
                  className="bg-[#140D09] border border-[#2E2019] rounded-2xl p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 font-serif text-xl font-bold text-[#FDE68A]">
                    <Lock className="w-5 h-5 text-[#FF9933]" />
                    Change Admin Email (User ID)
                  </div>
                  <p className="text-xs text-zinc-400">
                    Current Email: <strong className="text-white">{userEmail}</strong>
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      New Admin Email
                    </label>
                    <input
                      type="email"
                      required
                      value={newAdminEmail}
                      onChange={(e) => setNewAdminEmail(e.target.value)}
                      placeholder="newadmin@astroav.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#1F140E] border border-[#FF9933]/50 hover:bg-[#FF9933] hover:text-[#090605] text-[#FDE68A] font-bold text-sm transition-colors cursor-pointer"
                  >
                    Send Email Change Confirmation
                  </button>
                </form>
              </div>
            )}

            {/* ARTICLES / KNOWLEDGE CENTRE MANAGER */}
            {tab === 'articles' && (
              <div className="space-y-8">
                <form
                  onSubmit={saveArticle}
                  className="bg-[#140D09] border border-[#2E2019] rounded-3xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E2019] pb-3">
                    <h2 className="font-serif text-xl font-bold text-[#FDE68A]">
                      {aEditId ? 'Edit Article' : 'Publish New Article'}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePrintArticle()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2ED573]/40 text-xs font-bold text-[#2ED573] hover:bg-[#2ED573]/15 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Print (Admin Only)
                      </button>
                      <button
                        type="button"
                        onClick={resetArticleForm}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-xs font-bold text-zinc-300 hover:border-[#FF9933] cursor-pointer"
                      >
                        Cancel / Clear
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetArticleForm();
                          setTab('paintings');
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#090605] border border-[#FF4D4D]/40 text-xs font-bold text-[#FF6B6B] hover:bg-[#3A1212] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Close
                      </button>
                    </div>
                  </div>

                  {/* Cover Photo Upload */}
                  <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-[#FF9933]/50 bg-[#090605] text-xs font-semibold text-[#FDE68A] cursor-pointer hover:border-[#FF9933]">
                    <Upload className="w-4 h-4" />
                    Upload Article Cover Photo (Phone / PC)
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, setAImage, 'articles')}
                    />
                  </label>
                  <input
                    value={aImage}
                    onChange={(e) => setAImage(e.target.value)}
                    placeholder="Or paste Cover Photo URL (/images/...)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                  />
                  {aImage && (
                    <img
                      src={aImage}
                      alt="Article cover preview"
                      className="w-full h-32 object-cover rounded-xl border border-[#2E2019]"
                    />
                  )}

                  {/* Main Heading */}
                  <input
                    required
                    value={aTitle}
                    onChange={(e) => setATitle(e.target.value)}
                    placeholder="Article Heading / Title *"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm font-semibold"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={aCategory}
                      onChange={(e) => setACategory(e.target.value)}
                      placeholder="Category (e.g. Jyotish, Vastu)"
                      className="px-3.5 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                    />
                    <input
                      value={aReadTime}
                      onChange={(e) => setAReadTime(e.target.value)}
                      placeholder="Read Time (e.g. 5 min read)"
                      className="px-3.5 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                    />
                  </div>

                  {/* Short Summary */}
                  <textarea
                    rows={2}
                    value={aSummary}
                    onChange={(e) => setASummary(e.target.value)}
                    placeholder="Short Summary (shown on card preview)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090605] border border-[#2E2019] text-white text-sm"
                  />

                  {/* Rich Text Long Description Editor */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#FDE68A]">
                      Full Article Body (Rich Formatting, Images, Videos, Colors &amp; Find/Replace)
                    </label>
                    <RichArticleEditor
                      value={aBody}
                      onChange={setABody}
                      onPrint={() => handlePrintArticle()}
                    />
                  </div>

                  {/* Paste Links */}
                  <div className="rounded-2xl bg-[#090605] border border-[#2E2019] p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#FDE68A]">
                      <Link2 className="w-3.5 h-3.5 text-[#FF9933]" />
                      Paste Links (YouTube, Instagram, Product, or Reference)
                    </div>
                    <input
                      value={aLinkLabel}
                      onChange={(e) => setALinkLabel(e.target.value)}
                      placeholder="Link Title (e.g. Watch Video / Book Consultation)"
                      className="w-full px-3 py-2 rounded-lg bg-[#140D09] border border-[#2E2019] text-white text-xs"
                    />
                    <div className="flex gap-2">
                      <input
                        value={aLinkUrl}
                        onChange={(e) => setALinkUrl(e.target.value)}
                        placeholder="Paste URL (https://... or #remedies)"
                        className="flex-1 px-3 py-2 rounded-lg bg-[#140D09] border border-[#2E2019] text-white text-xs"
                      />
                      <button
                        type="button"
                        onClick={addArticleLink}
                        className="px-3 py-2 rounded-lg bg-[#1F140E] border border-[#FF9933]/40 text-xs font-bold text-[#FDE68A] hover:bg-[#2E2019] cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                    {aLinks.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        {aLinks.map((lnk, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 text-xs bg-[#140D09] border border-[#2E2019] rounded-lg px-2.5 py-1.5"
                          >
                            <span className="truncate text-[#FDE68A]">
                              {lnk.label} <span className="text-zinc-500">({lnk.url})</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setALinks((prev) => prev.filter((_, i) => i !== idx))
                              }
                              className="text-[#FF6B6B] hover:text-white text-[11px] font-bold cursor-pointer shrink-0"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-3 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    {aEditId ? 'Update Article Live' : 'Publish Article Live'}
                  </button>
                </form>

                {/* Existing Articles List */}
                <div className="space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#FDE68A]">
                    Published Articles ({articles.length})
                  </h3>
                  {articles.map((art) => (
                    <div
                      key={art.id}
                      className={`bg-[#140D09] border border-[#2E2019] rounded-2xl p-4 flex items-center justify-between gap-4 ${
                        art.isVisible === false ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {art.image ? (
                          <img
                            src={art.image}
                            alt={art.title}
                            className="w-16 h-16 rounded-xl object-cover border border-[#2E2019] shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-[#090605] border border-[#2E2019] flex items-center justify-center text-[#FF9933] text-xs font-bold shrink-0">
                            Article
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="text-[11px] text-[#FF9933] font-bold uppercase tracking-wider">
                            {art.category} • {art.readTime}
                          </div>
                          <div className="font-serif font-bold text-white truncate">
                            {art.title}
                          </div>
                          <div className="text-xs text-zinc-400 truncate">
                            {art.summary || ''}
                          </div>
                          {art.links && art.links.length > 0 && (
                            <div className="text-[11px] text-[#2ED573] mt-0.5">
                              {art.links.length} link{art.links.length > 1 ? 's' : ''} attached
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            handlePrintArticle({
                              title: art.title,
                              category: art.category,
                              readTime: art.readTime,
                              image: art.image,
                              summary: art.summary,
                              htmlBody: art.content.join('<br/>'),
                              links: art.links,
                            })
                          }
                          title="Print Article (Admin Only)"
                          className="p-2 rounded-lg bg-[#1F140E] text-[#2ED573] hover:bg-[#2E2019] cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleVisibility('articles', art.id, art.isVisible)}
                          title={art.isVisible === false ? 'Show on Website' : 'Hide from Website'}
                          className="p-2 rounded-lg bg-[#1F140E] text-zinc-300 hover:bg-[#2E2019] cursor-pointer"
                        >
                          {art.isVisible === false ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAEditId(art.id);
                            setATitle(art.title);
                            setACategory(art.category);
                            setAReadTime(art.readTime);
                            setAImage(art.image || '');
                            setASummary(art.summary);
                            setABody(
                              art.content.length > 0 && /<[a-z][\s\S]*>/i.test(art.content[0])
                                ? art.content.join('')
                                : art.content.map((line) => `<p>${line}</p>`).join('')
                            );
                            setALinks(art.links || []);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          title="Edit Article"
                          className="p-2 rounded-lg bg-[#1F140E] text-[#FDE68A] hover:bg-[#2E2019] cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            if (!supabase) return;
                            await supabase.from('articles').delete().eq('id', art.id);
                            await onRefresh();
                            setStatusMsg('Article deleted.');
                          }}
                          title="Delete Article"
                          className="p-2 rounded-lg bg-[#3A1212] text-[#FF6B6B] hover:bg-[#521818] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
