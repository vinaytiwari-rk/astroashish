export const CONTACT = {
  brand: 'Astro AV Service',
  brandFull: 'Astro AV Service',
  descriptor: 'The Science of Cosmic Energy & Sacred Living',
  tagline: 'Align Your Energy. Balance Your Space. Transform Your Life.',
  subtitle: 'JYOTISH • TANTRA & SHASTRA • VASTU • HEALING • SACRED ART • SPIRITUAL STORE',
  closingLine: 'Astro AV Service — Align Your Energy. Balance Your Space. Transform Your Life.',
  philosophy:
    'We believe spirituality should encourage awareness, discipline, balance and personal growth — not fear or blind beliefs.',
  aboutSummary:
    'Astro AV Service is a spiritual knowledge, consultation and lifestyle-commerce platform exploring the wisdom of Jyotish, Tantra, Vedic Shastra, Vastu and energy practices. Our approach brings together traditional knowledge and practical understanding to support self-awareness and harmonious living spaces.',
  panditName: 'Pt. Ashish Bhardwaj',
  panditNameHindi: 'पं. आशीष भारद्वाज',
  handle: '@astroav3',
  phoneDisplay: '+91 99588 62033',
  phoneRaw: '919958862033',
  whatsappVastuUrl:
    'https://wa.me/919958862033?text=Namaste!%20I%20want%20to%20enquire%20about%20Vastu%20Paintings%20%2F%20Remedies%20from%20Astro%20AV%20Service.',
  instagramUrl: 'https://www.instagram.com/astroav3/',
  youtubeUrl: 'https://www.youtube.com/@astroaashish',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const QUICK_CATEGORIES = [
  { id: 'jyotish', title: 'Jyotish & Astrology', sub: 'Kundli • Numerology', href: '#services' },
  { id: 'vastu', title: 'Vastu Solutions', sub: 'Paintings • Placement', href: '#vastu-remedies' },
  { id: 'tantra', title: 'Tantra & Shastra', sub: 'Mantra • Yantra', href: '#knowledge-centre' },
  { id: 'healing', title: 'Healing & Dowsing', sub: 'Reiki • Aura • Chakra', href: '#services' },
  { id: 'gemstones', title: 'Gemstones & Rudraksha', sub: 'Bracelets • Malas', href: '#spiritual-store' },
  { id: 'fengshui', title: 'Feng Shui Store', sub: 'Crystals • Decor', href: '#spiritual-store' },
];

export const EXPERTISE_AREAS = [
  'Vedic Astrology & Numerology',
  'Tantra, Mantra & Shastra',
  'Vastu Consultation & Guidance',
  'Handmade Vastu-Inspired Paintings',
  'Aura Assessment & Dowsing',
  'Chakra Awareness & Energy Practices',
  'Gemstones & Rudraksha',
  'Feng Shui & Spiritual Products',
];

export type ServiceCategory =
  | 'All'
  | 'Vedic & Prashna'
  | 'Tarot & Kodi'
  | 'Reiki & Crystal Healing';

export interface SiteSettings {
  showQuickStrip: boolean;
  showDeities: boolean;
  showAbout: boolean;
  showServices: boolean;
  showPaintings: boolean;
  showCustomRoom: boolean;
  showStore: boolean;
  showGallery: boolean;
  showSocialFeed: boolean;
  showKnowledge: boolean;
  showTools: boolean;
  showTestimonials: boolean;
  showBooking: boolean;
  gurujiPhotoUrl: string;
  youtubeChannelId: string;
  instagramFeedUrl: string;
  marqueeText: string;
  heroSubtitle: string;
  philosophyQuote: string;
  whatsappDisplay: string;
  instagramUrl: string;
  youtubeUrl: string;
  dismissedDefaultGalleryIds?: string[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  showQuickStrip: true,
  showDeities: true,
  showAbout: true,
  showServices: true,
  showPaintings: true,
  showCustomRoom: true,
  showStore: true,
  showGallery: true,
  showSocialFeed: true,
  showKnowledge: true,
  showTools: true,
  showTestimonials: true,
  showBooking: true,
  gurujiPhotoUrl: '/images/pt-ashish-namaste.jpg',
  youtubeChannelId: 'UCGHoE--UyhdOAk0E5lp86Ag',
  instagramFeedUrl: '',
  marqueeText: 'Astro AV Service — Align Your Energy. Balance Your Space. Transform Your Life.',
  heroSubtitle:
    'Guided by Pt. Ashish Bhardwaj — exploring Jyotish, Prashna Kundali, Tarot, Reiki, Crystal Healing, Kodi, Dowsing, and Handmade Vastu Paintings with clarity and spiritual positivity.',
  philosophyQuote:
    'We believe spirituality should encourage awareness, discipline, balance and personal growth — not fear or blind beliefs.',
  whatsappDisplay: '+91 99588 62033',
  instagramUrl: 'https://www.instagram.com/astroav3/',
  youtubeUrl: 'https://www.youtube.com/@astroaashish',
  dismissedDefaultGalleryIds: [],
};

export interface ServiceItem {
  id: string;
  title: string;
  hindiTag: string;
  badge: string;
  categoryGroup: Exclude<ServiceCategory, 'All'>;
  image: string;
  description: string;
  highlights: string[];
  bookingNeeds: string;
  whatsappText: string;
  isVisible?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'live-kundali',
    title: 'Live Kundali Reading',
    hindiTag: 'लाइव कुंडली विश्लेषण',
    badge: 'Most Popular',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/cosmic-temple-bg.jpg',
    description:
      'In-depth 1-on-1 birth chart analysis covering Lagna, Navamsa (D-9), Mahadasha/Antardasha, and planetary transits with clear timelines.',
    highlights: ['Live Video / Call Session', 'Dasha & Transit Timing', 'Practical Vedic Upay'],
    bookingNeeds: 'Date, exact time & place of birth',
    whatsappText:
      'Namaste Pt. Ashish Bhardwaj! I would like to book a Live Kundali Reading session with Astro AV Service.',
  },
  {
    id: 'prashna-kundali',
    title: 'Prashna Kundali',
    hindiTag: 'प्रश्न कुंडली मार्गदर्शन',
    badge: 'Instant Answer',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/kodi-prashna.jpg',
    description:
      'No exact birth time? Prashna Kundali casts a sacred chart for the exact moment of your question to reveal immediate outcomes & remedies.',
    highlights: ['No Birth Time Needed', 'Urgent Decision Clarity', 'Exact Timing & Yes/No'],
    bookingNeeds: 'Your focused question & city',
    whatsappText:
      'Namaste! I want to consult Pt. Ashish Bhardwaj for a Prashna Kundali reading.',
  },
  {
    id: 'tarot-reading',
    title: 'Tarot Card Reading',
    hindiTag: 'टैरो कार्ड रीडिंग',
    badge: 'Intuitive',
    categoryGroup: 'Tarot & Kodi',
    image: '/images/tarot-mystic.jpg',
    description:
      'Deeply intuitive Tarot spreads for love, career crossroads, hidden blocks, and upcoming 6-month energy shifts with clear actionable guidance.',
    highlights: ['Love & Career Spreads', 'Hidden Blockage Insight', 'Clarity & Guidance'],
    bookingNeeds: 'Your question & preferred slot',
    whatsappText:
      'Namaste! I would like to book a Tarot Card Reading session with Astro AV Service.',
  },
  {
    id: 'reiki-healing',
    title: 'Reiki Energy Healing',
    hindiTag: 'रेकी ऊर्जा हीलिंग',
    badge: 'Wellness',
    categoryGroup: 'Reiki & Crystal Healing',
    image: '/images/reiki-crystals.jpg',
    description:
      'Distance & in-person Reiki sessions as a restorative wellness practice to ease stress, support emotional grounding, and align chakras.',
    highlights: ['Chakra Awareness', 'Grounding & Calm', 'Distance Reiki Available'],
    bookingNeeds: 'Appointment slot & session preference',
    whatsappText:
      'Namaste! I want to enquire about Reiki Energy Healing sessions from Astro AV Service.',
  },
  {
    id: 'crystal-healing',
    title: 'Energy Crystal Healing',
    hindiTag: 'ऊर्जा क्रिस्टल हीलिंग',
    badge: 'Energized',
    categoryGroup: 'Reiki & Crystal Healing',
    image: '/images/reiki-crystals.jpg',
    description:
      'Reflective aura balancing with natural healing crystals plus personalized crystal bracelets & pyramids for mindfulness, focus, and harmony.',
    highlights: ['7-Chakra Crystal Alignment', 'Energized Bracelets', 'Aura Grounding'],
    bookingNeeds: 'Wrist size / intention & slot',
    whatsappText:
      'Namaste! I want to enquire about Energy Crystal Healing & energized crystals from Astro AV Service.',
  },
  {
    id: 'marriage-milan',
    title: 'Marriage and Kundali Milan',
    hindiTag: 'विवाह एवं कुंडली मिलान',
    badge: 'Relationship',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/vastu-waterfall-wealth.jpg',
    description:
      'Comprehensive 36-Guna Ashtakoot matchmaking, Manglik & Nadi evaluation, and practical guidance for marital harmony.',
    highlights: ['36-Guna Ashtakoot Milan', 'Manglik & Nadi Review', 'Harmony Guidance'],
    bookingNeeds: 'Both partners birth details',
    whatsappText:
      'Namaste! I want to enquire about Marriage and Kundali Milan from Astro AV Service.',
  },
  {
    id: 'career-finance',
    title: 'Career Finance Guidance',
    hindiTag: 'करियर एवं धन मार्गदर्शन',
    badge: 'Growth',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/vastu-seven-horses.jpg',
    description:
      'Identify your strongest career sectors, transition windows, business partnership compatibility, and practical planetary remedies.',
    highlights: ['Job vs Business Clarity', 'Transition Timing', 'Practical Upay'],
    bookingNeeds: 'Date, time, place of birth',
    whatsappText:
      'Namaste! I would like Career Finance Guidance from Pt. Ashish Bhardwaj (Astro AV Service).',
  },
  {
    id: 'love-guidance',
    title: 'Love and Compatibility',
    hindiTag: 'प्रेम एवं संबंध मार्गदर्शन',
    badge: 'Heart',
    categoryGroup: 'Tarot & Kodi',
    image: '/images/tarot-mystic.jpg',
    description:
      'Understand emotional compatibility, resolve misunderstandings, and align planetary energies for balanced relationships.',
    highlights: ['Synastry & Venus Strength', 'Emotional Clarity', 'Simple Daily Remedies'],
    bookingNeeds: 'Birth details or question',
    whatsappText:
      'Namaste! I want to book a Love and Compatibility consultation with Astro AV Service.',
  },
  {
    id: 'numerology',
    title: 'Vedic and Lo Shu Compatibility',
    hindiTag: 'वैदिक एवं लो शू अंक संगति',
    badge: 'Precision',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/cosmic-temple-bg.jpg',
    description:
      'Complete Mulank, Bhagyank, and Lo Shu Grid compatibility decoding, mobile number vibration check, and name/business spelling alignment.',
    highlights: ['Lo Shu Compatibility', 'Name & Mobile Tuning', 'Missing Number Remedies'],
    bookingNeeds: 'Date of birth & full name',
    whatsappText:
      'Namaste! I want to consult Pt. Ashish Bhardwaj for Vedic and Lo Shu Compatibility.',
  },
  {
    id: 'dowsing',
    title: 'Aura Assessment and Dowsing',
    hindiTag: 'आभा परीक्षण एवं डाउजिंग',
    badge: 'Specialist',
    categoryGroup: 'Reiki & Crystal Healing',
    image: '/images/reiki-crystals.jpg',
    description:
      'Structured L-Rod and pendulum dowsing as a reflective energy-awareness practice for homes, offices, and personal spaces.',
    highlights: ['Home & Office Energy Scan', 'Non-Destructive Review', 'Informed Practice'],
    bookingNeeds: 'Appointment slot & floor plan',
    whatsappText:
      'Namaste! I would like to enquire about Aura Assessment and Dowsing with Pt. Ashish Bhardwaj.',
  },
  {
    id: 'other-astrology',
    title: 'Tantra, Mantra and Ratna',
    hindiTag: 'तंत्र, मंत्र एवं रत्न मार्गदर्शन',
    badge: 'Complete Shastra',
    categoryGroup: 'Vedic & Prashna',
    image: '/images/kodi-prashna.jpg',
    description:
      'Tradition-based Tantra, Mantra & Shastra guidance, Lal Kitab remedies, and certified Rudraksha & Ratna (gemstone) education.',
    highlights: ['Source-Based Mantras', 'Tantra & Shastra Discipline', 'Gemstone & Ratna'],
    bookingNeeds: 'Enquiry & purpose',
    whatsappText:
      'Namaste! I want to enquire about Tantra, Mantra and Ratna guidance from Astro AV Service.',
  },
];

export interface RemedyProduct {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  direction: string;
  image: string;
  benefit: string;
  craftType: string;
  medium: string;
  sizeOrientation: string;
  price: string;
  priceNum: number;
  frameOption: string;
  customization: string;
  vastuPlacement: string;
  careInstructions: string;
  whatsappText: string;
  isVisible?: boolean;
}

export const VASTU_REMEDIES: RemedyProduct[] = [
  {
    id: 'sunrise-art',
    title: 'Sunrise Art — New Beginnings',
    subtitle: 'New beginnings and positivity',
    category: 'Sunrise Vastu Art',
    direction: 'East Wall (Purva)',
    image: '/images/vastu-sunrise-art.jpg',
    benefit:
      'Invokes Surya energy for fresh opportunities, optimism, vitality, and family harmony at the start of every day.',
    craftType: 'Original handmade & custom-made to order',
    medium: 'Impasto Acrylic & 24K Gold-Leaf on Stretched Cotton Canvas',
    sizeOrientation: '24" × 36" (Landscape) • Custom sizes up to 48" × 72"',
    price: '₹5,999 (Unframed) • ₹7,499 (Framed)',
    priceNum: 5999,
    frameOption: 'Available — Matte Teakwood or Antique Gold Floating Frame',
    customization: 'Custom sky warmth, size, and Surya mantra energizing included',
    vastuPlacement:
      'Hang on the East (Purva) or North-East wall of your living room, study, or office at eye level facing inward.',
    careInstructions:
      'Dust gently with a soft dry microfiber cloth. Avoid direct dampness, wet wiping, or harsh midday sun.',
    whatsappText:
      'Namaste! I want to enquire about the Sunrise Art Vastu Painting (New Beginnings & Positivity) from Astro AV Service.',
  },
  {
    id: 'yantra-art',
    title: 'Yantra Art — Sacred Geometry',
    subtitle: 'Sacred geometry-inspired artwork',
    category: 'Yantra Vastu Art',
    direction: 'North-East / Puja Zone',
    image: '/images/vastu-yantra-art.jpg',
    benefit:
      'Luminous Shri Yantra sacred geometry designed to inspire mental clarity, abundance, and meditative focus.',
    craftType: 'Original handmade & Abhimantrit custom-made',
    medium: 'Mixed Media, Textured Paste & Gold Leaf on Museum Canvas',
    sizeOrientation: '30" × 30" (Square) • Also available in 24" × 24" & 36" × 36"',
    price: '₹6,499 (Unframed) • ₹8,299 (Framed)',
    priceNum: 6499,
    frameOption: 'Available — Royal Heritage Gold or Dark Rosewood Frame',
    customization: 'Choice of Shri Yantra, Kuber Yantra, or Vastu Dosha Nivaran Yantra',
    vastuPlacement:
      'Place in the North-East (Ishaan Kon), Puja room, or behind your office desk to anchor calm frequencies.',
    careInstructions:
      'Wipe lightly with a dry cotton cloth. Keep away from kitchen grease and bathroom moisture.',
    whatsappText:
      'Namaste! I want to enquire about the Yantra Art Sacred Geometry Painting from Astro AV Service.',
  },
  {
    id: 'seven-horses',
    title: '7 Running Horses Vastu Painting',
    subtitle: 'Career momentum & leadership',
    category: 'Vastu Painting',
    direction: 'South / East Wall',
    image: '/images/vastu-seven-horses.jpg',
    benefit:
      'Symbolizes steady momentum, career breakthroughs, authority, and forward progress when placed in the prescribed Vastu zone.',
    craftType: 'Original handmade & custom-made',
    medium: 'Acrylic & Gold-Leaf Accents on Heavyweight Canvas',
    sizeOrientation: '24" × 36" (Landscape) • Custom wall-fit sizes available',
    price: '₹6,999 (Unframed) • ₹8,799 (Framed)',
    priceNum: 6999,
    frameOption: 'Available — Classic Walnut or Champagne Gold Frame',
    customization: 'Background tone (Sunrise / Moonlight / Warm Gold) matched to your room',
    vastuPlacement:
      'Hang on the South or East wall of living room or office, ensuring horses appear to gallop inward into the room.',
    careInstructions:
      'Use a soft feather duster or dry cloth monthly. Do not hang directly opposite a washroom door.',
    whatsappText:
      'Namaste! I want to enquire about the 7 Running Horses Vastu Painting from Astro AV Service.',
  },
  {
    id: 'waterfall-lotus',
    title: 'Golden Waterfall & Lotus Vastu Art',
    subtitle: 'Wealth flow & emotional peace',
    category: 'Vastu Painting',
    direction: 'North / North-East Wall',
    image: '/images/vastu-waterfall-wealth.jpg',
    benefit:
      'Represents continuous abundance, mental serenity, and harmonious relationships while balancing the Water element.',
    craftType: 'Original handmade & custom-made',
    medium: 'Acrylic & Mixed Media on Gallery-Wrapped Canvas',
    sizeOrientation: '24" × 36" (Landscape) • 30" × 45" Statement Size available',
    price: '₹5,499 (Unframed) • ₹7,199 (Framed)',
    priceNum: 5499,
    frameOption: 'Available — Natural Oak or Antique Brass Frame',
    customization: 'Lotus count and water flow direction customized to your wall',
    vastuPlacement:
      'Ideal for the North (Kuber zone) or North-East wall; water must flow inward toward the center of the home.',
    careInstructions:
      'Keep in a dry, well-ventilated room. Clean frame edges with a dry cloth only.',
    whatsappText:
      'Namaste! I want to enquire about the Golden Waterfall & Lotus Vastu Painting from Astro AV Service.',
  },
];

export type StoreCollection =
  | 'All'
  | 'Gemstone Bracelets'
  | 'Rudraksha'
  | 'Yantra & Spiritual'
  | 'Vastu / Feng Shui';

export interface StoreItem {
  id: string;
  name: string;
  collection: Exclude<StoreCollection, 'All'>;
  price: number;
  priceFormatted: string;
  image: string;
  specs: string;
  careAndOrigin: string;
  isVisible?: boolean;
}

export const STORE_PRODUCTS: StoreItem[] = [
  {
    id: 'citrine-pyrite-bracelet',
    name: 'Natural Citrine & Pyrite Prosperity Bracelet',
    collection: 'Gemstone Bracelets',
    price: 1499,
    priceFormatted: '₹1,499',
    image: '/images/product-gemstone-bracelet.jpg',
    specs: '8mm Natural Beads • Stretchable / Custom Wrist Size • Cleansed & Energized',
    careAndOrigin: 'Avoid water/perfume; recharge on selenite or morning sunlight. 7-day replacement on transit damage.',
  },
  {
    id: 'amethyst-calm-bracelet',
    name: '7-Chakra & Amethyst Grounding Bracelet',
    collection: 'Gemstone Bracelets',
    price: 1299,
    priceFormatted: '₹1,299',
    image: '/images/product-gemstone-bracelet.jpg',
    specs: '8mm Natural Quartz & Amethyst • Ideal for Meditation, Focus & Reiki',
    careAndOrigin: 'Wipe with dry cloth; keep in cotton pouch when not worn.',
  },
  {
    id: 'five-mukhi-rudraksha',
    name: 'Nepali 5-Mukhi Rudraksha Mala (108+1 Beads)',
    collection: 'Rudraksha',
    price: 1899,
    priceFormatted: '₹1,899',
    image: '/images/product-rudraksha-mala.jpg',
    specs: '7–8mm Authentic Nepal Origin • Hand-knotted Silk Thread • Lab Verification on Request',
    careAndOrigin: 'Remove before bathing with soap; apply light almond/sandalwood oil every few months.',
  },
  {
    id: 'abhimantrit-kodi-set',
    name: 'Abhimantrit Yellow & White Kodi Set (11 Pieces)',
    collection: 'Yantra & Spiritual',
    price: 699,
    priceFormatted: '₹699',
    image: '/images/kodi-prashna.jpg',
    specs: '11 Natural Cowrie Shells • Traditional Puja & Tijori Placement Guide Included',
    careAndOrigin: 'Keep wrapped in clean yellow or red silk cloth in your Puja/cash drawer.',
  },
  {
    id: 'shri-yantra-copper',
    name: 'Heavy Brass & Copper Shri Yantra (3" × 3")',
    collection: 'Yantra & Spiritual',
    price: 2199,
    priceFormatted: '₹2,199',
    image: '/images/vastu-yantra-art.jpg',
    specs: 'Precision Etched Copper-Brass • 3" × 3" Sacred Geometry • Puja Vidhi Booklet',
    careAndOrigin: 'Place in North-East / Puja zone; polish gently with dry cloth or pitambari.',
  },
  {
    id: 'crystal-tree-vastu',
    name: 'Natural Amethyst & Citrine Vastu Crystal Tree',
    collection: 'Vastu / Feng Shui',
    price: 1799,
    priceFormatted: '₹1,799',
    image: '/images/product-crystal-tree.jpg',
    specs: '300 Beads • Wooden Base (7" Height) • Ideal for Living Room & Work Desk',
    careAndOrigin: 'Dust with a soft brush; place in North-West or North-East corner.',
  },
];

export const CONSULTATION_STEPS = [
  { step: '01', title: 'Choose Service', desc: 'Select Kundali, Prashna, Tarot, Reiki, Vastu or Dowsing.' },
  { step: '02', title: 'Share Details', desc: 'Provide birth info, focused question, or room wall photo.' },
  { step: '03', title: 'Pick Slot', desc: 'Confirm a convenient LIVE video or audio appointment time.' },
  { step: '04', title: 'UPI / Card Pay', desc: 'Secure Indian payment confirmation via UPI or payment link.' },
  { step: '05', title: 'LIVE Session', desc: 'Receive your reading, written summary & practical remedies.' },
];

export interface ArticleLink {
  label: string;
  url: string;
}

export interface KnowledgeArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  image?: string;
  summary: string;
  content: string[];
  links?: ArticleLink[];
  isVisible?: boolean;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'jyotish-dasha',
    category: 'Jyotish',
    title: 'Understanding Mahadasha & Why Timing Matters More Than Fear',
    readTime: '4 min read',
    image: '/images/cosmic-temple-bg.jpg',
    summary: 'How planetary periods shape career, marriage, and finances—and why practical awareness beats superstition.',
    content: [
      'In Vedic Jyotish, your birth chart (Janam Kundali) is a static map, while Vimshottari Mahadasha and Antardasha act as the clock that activates specific houses at specific phases of life.',
      '## Why Timing Beats Fear',
      'Even a strong Rajayoga waits for its supporting Dasha to manifest, just as a challenging transit passes once its cycle completes. Understanding timing removes anxiety and helps you plan career switches, investments, or marriage with clarity.',
    ],
    links: [
      { label: 'Watch Insights on @astroaashish YouTube', url: 'https://www.youtube.com/@astroaashish' },
      { label: 'Check Your Lahiri Kundali Below', url: '#numerology-tool' },
    ],
    isVisible: true,
  },
  {
    id: 'vastu-paintings-guide',
    category: 'Vastu',
    title: 'Which Wall Suits Sunrise Art, 7 Horses & Waterfall Paintings?',
    readTime: '3 min read',
    image: '/images/vastu-sunrise-art.jpg',
    summary: 'Traditional Vastu direction principles for placing handmade canvas art without structural changes.',
    content: [
      'East (Purva) governs new beginnings, health, and social visibility—making Sunrise Art ideal here. North (Uttar) represents Kuber and fluid cash flow, suiting Waterfall & Lotus imagery flowing inward.',
      '## Quick Direction Placement Guide',
      '- East Wall: Sunrise Art for new opportunities and positivity.',
      '- South / East Wall: 7 Running Horses for career momentum and stability.',
      '- North-East (Ishaan Kon): Sacred Yantra Art for meditation and clarity.',
    ],
    links: [
      { label: 'Explore Handmade Vastu Paintings', url: '#remedies' },
      { label: 'Follow @astroav3 on Instagram', url: 'https://www.instagram.com/astroav3/' },
    ],
    isVisible: true,
  },
  {
    id: 'tantra-mantra-discipline',
    category: 'Tantra & Shastra',
    title: 'Mantra & Yantra: Source-Based Discipline Over Blind Rituals',
    readTime: '5 min read',
    image: '/images/vastu-yantra-art.jpg',
    summary: 'Why authentic Shastra focuses on sankalpa, breath, and daily consistency rather than fear.',
    content: [
      'Traditional Mantra and Yantra practices work through focused mental resonance (sankalpa) and geometric harmony. At Astro AV Service, we emphasize clean, verifiable, and safe spiritual disciplines.',
    ],
    links: [
      { label: 'Explore Spiritual Store & Yantras', url: '#store' },
    ],
    isVisible: true,
  },
  {
    id: 'healing-chakra-dowsing',
    category: 'Healing & Awareness',
    title: 'Aura Assessment, Dowsing & Chakra Awareness Explained Simply',
    readTime: '4 min read',
    image: '/images/reiki-crystals.jpg',
    summary: 'How reflective energy practices support emotional balance and calm living spaces.',
    content: [
      'Aura assessment, L-Rod dowsing, Reiki, and Chakra awareness are reflective wellness practices designed to bring calm, grounding, and spatial harmony—never a substitute for medical diagnosis.',
    ],
    links: [
      { label: 'Book a Healing / Dowsing Session', url: '#book' },
    ],
    isVisible: true,
  },
];

export const POLICY_DOCS: Record<string, { title: string; body: string[] }> = {
  faqs: {
    title: 'Frequently Asked Questions',
    body: [
      '1. How are LIVE Kundali & Tarot sessions conducted? All consultations are conducted 1-on-1 via WhatsApp Video, Zoom, or Audio Call at your booked slot.',
      '2. What if I do not know my exact birth time? You can book a Prashna Kundali, Tarot Card Reading, Numerology, or Kodi session—no birth time is needed.',
      '3. How long does a custom Vastu painting take? Handmade custom paintings take 7–14 days to paint, energize, and share final approval photos before dispatch.',
    ],
  },
  shipping: {
    title: 'Shipping & Returns Policy',
    body: [
      '• Ready-to-ship spiritual products (bracelets, Rudraksha, Yantras) dispatch within 2–3 working days across India with tracking.',
      '• Handmade Vastu paintings are securely rolled or framed in protective wooden/bubble crating and dispatched within 7–14 working days.',
      '• Replacement is provided free of cost if an item arrives damaged in transit (unboxing video required within 24 hours of delivery).',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      '• Astro AV Service collects only the personal information genuinely needed for your consultation or order (name, birth details, delivery address, or room photo).',
      '• Your birth charts, personal questions, and room photos are kept 100% confidential and are never shared with third parties.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Trust & Transparency)',
    body: [
      '• All astrology, numerology, tarot, kodi, reiki, aura, and dowsing sessions are spiritual, educational, and reflective wellness practices—not medical, legal, or financial guarantees.',
      '• We do not promise guaranteed outcomes, cures, wealth, marriage, or removal of all problems.',
    ],
  },
  refund: {
    title: 'Refund & Rescheduling Policy',
    body: [
      '• Consultations can be rescheduled once with at least 12 hours prior notice on WhatsApp (+91 99588 62033).',
      '• Custom-made paintings and energized spiritual items are non-refundable once work/energizing has begun, except in cases of transit damage.',
    ],
  },
};

export const TESTIMONIALS = [
  {
    name: 'Rohan & Meera S.',
    city: 'Delhi NCR',
    topic: 'Marriage & Kundli Milan',
    quote:
      'Pt. Ashish Bhardwaj explained our charts with remarkable clarity and zero fear-mongering. His simple remedies brought peace and our marriage dates aligned smoothly.',
  },
  {
    name: 'Vikramaditya K.',
    city: 'Bengaluru',
    topic: 'Prashna Kundali & Vastu Painting',
    quote:
      'I did not have my exact birth time, so he used Prashna Kundali and Tarot. Placing the 7 Horses Vastu painting in the right zone brought an immediate career shift.',
  },
  {
    name: 'Ananya Verma',
    city: 'Mumbai',
    topic: 'Reiki, Crystals & Dowsing',
    quote:
      'His combination of Reiki, Crystal Healing, and Dowsing is rare. Workspace energy balancing and Kodi remedies made a noticeable difference in peace and client flow.',
  },
];
