import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import {
  VASTU_REMEDIES,
  STORE_PRODUCTS,
  SERVICES,
  TESTIMONIALS,
  KNOWLEDGE_ARTICLES,
  DEFAULT_SITE_SETTINGS,
  type RemedyProduct,
  type StoreItem,
  type ServiceItem,
  type KnowledgeArticle,
  type SiteSettings,
} from '../data/astroData';

export interface TestimonialItem {
  id?: string;
  name: string;
  city: string;
  topic: string;
  quote: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  caption: string;
  category: string;
  isVisible?: boolean;
}

export interface SocialPostItem {
  id: string;
  platform: 'youtube' | 'instagram';
  title: string;
  url: string;
  isVisible?: boolean;
}

export interface EnquiryItem {
  id: string;
  type: string;
  name: string;
  topic: string;
  details: Record<string, string>;
  imageUrl?: string;
  status: string;
  createdAt: string;
}

const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: 'default-g-1',
    image: '/images/pt-ashish-namaste.jpg',
    caption: 'Pt. Ashish Bhardwaj — Vedic Astrology & Spiritual Consultation',
    category: 'Guruji',
    isVisible: true,
  },
  {
    id: 'default-g-2',
    image: '/images/pt-ashish-candid-1.jpg',
    caption: 'Festive Blessings & Positive Energy at Astro AV Service Studio',
    category: 'Studio',
    isVisible: true,
  },
  {
    id: 'default-g-3',
    image: '/images/pt-ashish-candid-2.jpg',
    caption: 'Live Kundali, Tarot & Vastu Guidance Session',
    category: 'Consultation',
    isVisible: true,
  },
];

export function useSiteData() {
  const [paintings, setPaintings] = useState<RemedyProduct[]>(VASTU_REMEDIES);
  const [storeProducts, setStoreProducts] = useState<StoreItem[]>(STORE_PRODUCTS);
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryPhoto[]>(DEFAULT_GALLERY);
  const [socialPosts, setSocialPosts] = useState<SocialPostItem[]>([]);
  const [articles, setArticles] = useState<KnowledgeArticle[]>(KNOWLEDGE_ARTICLES);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const [pRes, spRes, sRes, tRes, gRes, smRes, artRes, cfgRes] = await Promise.all([
        supabase.from('paintings').select('*').order('created_at', { ascending: false }),
        supabase.from('store_products').select('*').order('created_at', { ascending: false }),
        supabase.from('services').select('*').order('created_at', { ascending: true }),
        supabase.from('testimonials').select('*').order('created_at', { ascending: false }),
        supabase.from('gallery_photos').select('*').order('created_at', { ascending: false }),
        supabase.from('social_posts').select('*').order('created_at', { ascending: false }),
        supabase.from('articles').select('*').order('created_at', { ascending: false }),
        supabase.from('site_settings').select('settings').eq('id', 'main').maybeSingle(),
      ]);

      if (pRes.data && pRes.data.length > 0) {
        setPaintings(
          pRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            subtitle: r.subtitle || '',
            category: r.category || 'Vastu Painting',
            direction: r.direction || '',
            image: r.image,
            benefit: r.benefit || '',
            craftType: r.craft_type || 'Original handmade & custom-made',
            medium: r.medium || 'Acrylic on Canvas',
            sizeOrientation: r.size_orientation || '24" × 36"',
            price: r.price,
            priceNum: r.price_num ?? 5999,
            frameOption: r.frame_option || 'Available',
            customization: r.customization || '',
            vastuPlacement: r.vastu_placement || '',
            careInstructions: r.care_instructions || '',
            whatsappText:
              r.whatsapp_text ||
              `Namaste! I want to enquire about ${r.title} from Astro AV Service.`,
            isVisible: r.is_visible !== false,
          }))
        );
      }

      if (spRes.data && spRes.data.length > 0) {
        setStoreProducts(
          spRes.data.map((r) => ({
            id: r.id,
            name: r.name,
            collection: r.collection,
            price: r.price,
            priceFormatted: r.price_formatted,
            image: r.image,
            specs: r.specs || '',
            careAndOrigin: r.care_and_origin || '',
            isVisible: r.is_visible !== false,
          }))
        );
      }

      if (sRes.data && sRes.data.length > 0) {
        setServices(
          sRes.data.map((r) => ({
            id: r.id,
            title: r.title,
            hindiTag: r.hindi_tag || '',
            badge: r.badge || 'Consultation',
            categoryGroup: r.category_group || 'Vedic & Prashna',
            image: r.image,
            description: r.description,
            highlights: Array.isArray(r.highlights) ? r.highlights : [],
            bookingNeeds: r.booking_needs || '',
            whatsappText:
              r.whatsapp_text ||
              `Namaste! I want to book ${r.title} with Astro AV Service.`,
            isVisible: r.is_visible !== false,
          }))
        );
      }

      if (tRes.data && tRes.data.length > 0) {
        setTestimonials(
          tRes.data.map((r) => ({
            id: r.id,
            name: r.name,
            city: r.city || '',
            topic: r.topic || '',
            quote: r.quote,
          }))
        );
      }

      const mergedSettings: SiteSettings =
        cfgRes.data && cfgRes.data.settings
          ? { ...DEFAULT_SITE_SETTINGS, ...cfgRes.data.settings }
          : DEFAULT_SITE_SETTINGS;

      setSiteSettings(mergedSettings);

      if (gRes.data && gRes.data.length > 0) {
        setGalleryPhotos(
          gRes.data.map((r) => ({
            id: r.id,
            image: r.image,
            caption: r.caption || '',
            category: r.category || 'Gallery',
            isVisible: r.is_visible !== false,
          }))
        );
      } else {
        const dismissed = mergedSettings.dismissedDefaultGalleryIds || [];
        setGalleryPhotos(DEFAULT_GALLERY.filter((g) => !dismissed.includes(g.id)));
      }

      if (smRes.data && smRes.data.length > 0) {
        setSocialPosts(
          smRes.data.map((r) => ({
            id: r.id,
            platform: r.platform === 'instagram' ? 'instagram' : 'youtube',
            title: r.title || '',
            url: r.url,
            isVisible: r.is_visible !== false,
          }))
        );
      }

      if (artRes.data && artRes.data.length > 0) {
        setArticles(
          artRes.data.map((r) => ({
            id: r.id,
            category: r.category || 'Jyotish',
            title: r.title,
            readTime: r.read_time || '4 min read',
            image: r.image || '',
            summary: r.summary || '',
            content: Array.isArray(r.content) ? r.content : [],
            links: Array.isArray(r.links) ? r.links : [],
            isVisible: r.is_visible !== false,
          }))
        );
      }
    } catch {
      // Keep static defaults if Supabase tables aren't initialized yet
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    paintings,
    storeProducts,
    services,
    testimonials,
    galleryPhotos,
    socialPosts,
    articles,
    siteSettings,
    loading,
    refresh,
  };
}
