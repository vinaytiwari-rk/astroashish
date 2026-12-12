import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Compass, X, BookOpen, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/astroData';

interface DeityInfo {
  id: string;
  name: string;
  mantra: string;
  role: string;
  planet: string;
  image: string;
  badgeColor: string;
  accent: string;
  aartiTitle: string;
  aartiVerses: string[];
  dhyanMantra: string;
  dhyanMeaning: string;
  grahRemedies: {
    planets: string;
    auspiciousDay: string;
    remedies: string[];
  };
}

const DEITIES: DeityInfo[] = [
  {
    id: 'shiva',
    name: 'Bhagwan Shiva',
    mantra: 'Om Namah Shivaya',
    role: 'Transformation, Meditation & Cosmic Balance',
    planet: 'Surya & Chandra Grace',
    image: '/images/deity-shiva.jpg',
    badgeColor: 'text-[#5B9BFF]',
    accent: 'border-[#5B9BFF]/35 hover:border-[#5B9BFF]',
    aartiTitle: 'Om Jai Shiv Omkara (Aarti)',
    aartiVerses: [
      'Om Jai Shiv Omkara, Swami Jai Shiv Omkara | Brahma, Vishnu, Sadashiva Ardhangi Dhara ||',
      'Ekanan Chaturanan Panchanan Raje | Hansasan Garudasan Vrishvahan Saje ||',
      'Do Bhuj Char Chaturbhuj Dasbhuj Ati Sohe | Teeno Roop Nirakhata Tribhuvan Jan Mohe ||',
      'Akshamala Vanamala Mundamala Dhari | Chandan Mrigamad Sohe Bhale Shubhakari ||',
      'Shwetambar Pitambar Baghambar Ange | Sanakadik Garudadik Bhootadik Sange ||',
      'Kar Ke Madhya Kamandalu Chakra Trishul Dharta | Jag Karta Jag Harta Jag Palan Karta ||',
    ],
    dhyanMantra:
      'Karpura-Gauram Karunavataram Sansara-Saram Bhujagendra-Haram | Sada Vasantam Hridayaravinde Bhavam Bhavani-Sahitam Namami ||',
    dhyanMeaning:
      'I bow to Lord Shiva, pure as camphor, the embodiment of compassion, essence of the cosmos, adorned with the serpent king, dwelling forever in the lotus of the heart with Maa Bhavani.',
    grahRemedies: {
      planets: 'Chandra (Moon) & Surya (Sun) — Mind, Peace & Vitality',
      auspiciousDay: 'Monday (Somavaar) & Pradosh Vrat',
      remedies: [
        'Offer raw milk mixed with Ganga Jal and 3-leaf Belpatra on Shivling every Monday morning.',
        'Chant "Om Namah Shivaya" 108 times with a Rudraksha mala during Pradosh Kaal to calm Chandra Dosha and anxiety.',
        'Donate white rice, milk, or silver on Mondays to strengthen Moon energy and emotional clarity.',
        'Offer water to the rising Sun (Surya Arghya) after Shiva worship for balanced Surya-Chandra alignment.',
      ],
    },
  },
  {
    id: 'vishnu',
    name: 'Lord Vishnu',
    mantra: 'Om Namo Bhagavate Vasudevaya',
    role: 'Dharma, Preservation & Divine Order',
    planet: 'Guru (Jupiter) Grace',
    image: '/images/deity-vishnu.jpg',
    badgeColor: 'text-[#FF9933]',
    accent: 'border-[#FF9933]/35 hover:border-[#FF9933]',
    aartiTitle: 'Om Jai Jagadish Hare (Aarti)',
    aartiVerses: [
      'Om Jai Jagadish Hare, Swami Jai Jagadish Hare | Bhakt Janon Ke Sankat, Kshan Mein Door Kare ||',
      'Jo Dhyave Phal Pave, Dukh Binase Man Ka | Sukh Sampati Ghar Aave, Kasht Mite Tan Ka ||',
      'Mat Pita Tum Mere, Sharan Gahun Kiski | Tum Bin Aur Na Dooja, Aas Karoon Jiski ||',
      'Tum Pooran Parmatma, Tum Antaryami | Parabrahm Parameshwar, Tum Sabke Swami ||',
      'Deenbandhu Dukh Harta, Thakur Tum Mere | Apne Haath Uthao, Dwar Pada Tere ||',
    ],
    dhyanMantra:
      'Shantakaram Bhujagashayanam Padmanabham Suresham | Vishwadharam Gaganasadrisham Meghavarnam Shubhangam ||',
    dhyanMeaning:
      'I meditate upon Lord Vishnu, peaceful in form, resting upon Sheshanaga, lotus-navelled Lord of the celestials, supporter of the universe, boundless as the sky and auspicious in every limb.',
    grahRemedies: {
      planets: 'Guru (Jupiter) — Wisdom, Marriage, Children & Wealth',
      auspiciousDay: 'Thursday (Guruvaar) & Ekadashi',
      remedies: [
        'Offer Tulsi leaves and yellow flowers to Lord Vishnu / Shaligram every Thursday morning.',
        'Chant "Om Namo Bhagavate Vasudevaya" or Vishnu Sahasranama to strengthen weak or afflicted Jupiter.',
        'Apply a saffron or turmeric tilak on the forehead and donate chana dal, bananas, or yellow sweets on Thursdays.',
        'Feed cows with soaked gram and jaggery on Guruvaar for steady prosperity and harmonious family life.',
      ],
    },
  },
  {
    id: 'laxmi',
    name: 'Maa Laxmi',
    mantra: 'Om Shreem Mahalakshmyai Namah',
    role: 'Abundance, Harmony & Sacred Prosperity',
    planet: 'Shukra (Venus) Grace',
    image: '/images/deity-laxmi.jpg',
    badgeColor: 'text-[#FDE68A]',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
    aartiTitle: 'Om Jai Laxmi Mata (Aarti)',
    aartiVerses: [
      'Om Jai Laxmi Mata, Maiya Jai Laxmi Mata | Tumko Nishidin Sevat, Har Vishnu Vidhata ||',
      'Uma Rama Brahmani, Tum Hi Jag Mata | Surya Chandrama Dhyavat, Narad Rishi Gata ||',
      'Durga Roop Niranjani, Sukh Sampati Data | Jo Koi Tumko Dhyata, Riddhi Siddhi Dhan Pata ||',
      'Jis Ghar Mein Tum Rehti, Sab Sadgun Aata | Sab Sambhav Ho Jata, Man Nahi Ghabrata ||',
      'Shubh Gun Mandir Sundar, Ksheerodadhi Jata | Ratna Chaturdash Tum Bin, Koi Nahi Pata ||',
    ],
    dhyanMantra:
      'Ya Sa Padmasanastha Vipula-Kati-Tati Padma-Patrayatakshi | Gambhiravartanabhi Stana-Bhara-Namita Shubhra-Vastrottariya ||',
    dhyanMeaning:
      'I meditate upon Maa Mahalaxmi seated gracefully on a sacred lotus, with wide lotus-petal eyes, adorned in pure radiant garments, bestowing grace, abundance, and auspiciousness.',
    grahRemedies: {
      planets: 'Shukra (Venus) — Luxury, Relationships, Harmony & Cashflow',
      auspiciousDay: 'Friday (Shukravaar) & Purnima',
      remedies: [
        'Light a pure cow-ghee diya in the North-East or Puja corner every Friday evening and recite Shri Suktam.',
        'Keep the home entrance clean, clutter-free, and well-lit to invite Shukra and Maa Laxmi grace.',
        'Chant "Om Shreem Mahalakshmyai Namah" 108 times on a Lotus Seed (Kamal Gatta) mala on Fridays.',
        'Donate white sweets, fragrant flowers, or clean garments to young girls or needy women on Shukravaar.',
      ],
    },
  },
  {
    id: 'durga',
    name: 'Maa Durga',
    mantra: 'Om Dum Durgayai Namah',
    role: 'Courage, Protection & Inner Strength',
    planet: 'Mangal & Rahu Balance',
    image: '/images/deity-durga.jpg',
    badgeColor: 'text-[#FF4D4D]',
    accent: 'border-[#FF4D4D]/35 hover:border-[#FF4D4D]',
    aartiTitle: 'Jai Ambe Gauri (Aarti)',
    aartiVerses: [
      'Jai Ambe Gauri, Maiya Jai Shyama Gauri | Tumko Nishidin Dhyavat, Hari Brahma Shivji ||',
      'Mang Sindoor Virajat, Tiko Mrigamad Ko | Ujjwal Se Dou Naina, Chandravadan Niko ||',
      'Kanak Saman Kalevar, Raktambar Raje | Raktpushp Gal Mala, Kanthan Par Saje ||',
      'Kehari Vahan Rajat, Khadag Khappar Dhari | Sur Nar Munijan Sevat, Tinke Dukh Hari ||',
      'Kanan Kundal Shobhit, Nasagre Moti | Kotik Chandra Divakar, Sam Rajat Jyoti ||',
    ],
    dhyanMantra:
      'Sarva-Mangala-Mangalye Shive Sarvartha-Sadhike | Sharanye Tryambake Gauri Narayani Namostute ||',
    dhyanMeaning:
      'Salutations to Maa Narayani, the auspiciousness of all auspicious things, fulfiller of all sacred goals, protector and refuge of all devotees.',
    grahRemedies: {
      planets: 'Mangal (Mars) & Rahu — Protection, Courage & Obstacle Relief',
      auspiciousDay: 'Tuesday (Mangalvaar), Friday & Ashtami',
      remedies: [
        'Offer red hibiscus or red roses and light a sesame-oil diya before Maa Durga on Tuesdays and Ashtami.',
        'Chant "Om Dum Durgayai Namah" 108 times to pacify Rahu confusion, sudden fear, and Manglik turbulence.',
        'Recite Durga Chalisa or Argala Stotra for protection against negativity and legal or career hurdles.',
        'Donate red lentils (masoor dal), jaggery, or feed stray dogs on Saturdays/Tuesdays to balance Rahu & Mars.',
      ],
    },
  },
  {
    id: 'ganesh',
    name: 'Bhagwan Ganesh',
    mantra: 'Om Gam Ganapataye Namah',
    role: 'Auspicious Beginnings & Remover of Obstacles',
    planet: 'Ketu & Budh Grace',
    image: '/images/deity-ganesh.jpg',
    badgeColor: 'text-[#2ED573]',
    accent: 'border-[#2ED573]/35 hover:border-[#2ED573]',
    aartiTitle: 'Jai Ganesh Deva (Aarti)',
    aartiVerses: [
      'Jai Ganesh Jai Ganesh, Jai Ganesh Deva | Mata Jaki Parvati, Pita Mahadeva ||',
      'Ek Dant Dayavant, Char Bhuja Dhari | Mathe Par Tilak Sohe, Muse Ki Savari ||',
      'Pan Chadhe Phool Chadhe, Aur Chadhe Meva | Ladduan Ka Bhog Lage, Sant Karein Seva ||',
      'Andhan Ko Aankh Det, Kodhiyan Ko Kaya | Banjhan Ko Putra Det, Nirdhan Ko Maya ||',
      'Sur Shyam Sharan Aaye, Safal Kije Seva | Mata Jaki Parvati, Pita Mahadeva ||',
    ],
    dhyanMantra:
      'Vakratunda Mahakaya Suryakoti Samaprabha | Nirvighnam Kuru Me Deva Sarva-Karyeshu Sarvada ||',
    dhyanMeaning:
      'O Lord with the curved trunk and mighty form, radiant as ten million suns, remove all obstacles from every noble undertaking always.',
    grahRemedies: {
      planets: 'Ketu & Budh (Mercury) — Focus, Beginnings & Intellect',
      auspiciousDay: 'Wednesday (Budhvaar) & Sankashti Chaturthi',
      remedies: [
        'Offer 21 blades of fresh Durva grass and modak/besan laddoo to Bhagwan Ganesh every Wednesday.',
        'Chant "Om Gam Ganapataye Namah" 108 times before starting any new business, travel, or consultation.',
        'Recite Sankat Nashan Ganesh Stotra daily to pacify Ketu detachment, delays, and sudden blocks.',
        'Donate green moong dal or feed green fodder to cows on Wednesdays to strengthen Budh (Mercury).',
      ],
    },
  },
  {
    id: 'saraswati',
    name: 'Maa Saraswati',
    mantra: 'Om Aim Saraswatyai Namah',
    role: 'Wisdom, Speech, Jyotish & Creative Clarity',
    planet: 'Budh (Mercury) Grace',
    image: '/images/deity-saraswati.jpg',
    badgeColor: 'text-[#FDE68A]',
    accent: 'border-[#FDE68A]/35 hover:border-[#FDE68A]',
    aartiTitle: 'Jai Saraswati Mata (Aarti)',
    aartiVerses: [
      'Om Jai Saraswati Mata, Maiya Jai Saraswati Mata | Sadgun Vaibhav Shalini, Tribhuvan Vikhyata ||',
      'Chandravadani Padmasini, Dyuti Mangalkari | Sohe Shubh Hansa Savari, Atul Tejdhari ||',
      'Baayein Kar Mein Veena, Dayein Kar Mala | Sheesh Mukut Mani Sohe, Gal Motiyan Mala ||',
      'Devi Sharan Jo Aaye, Unka Uddhar Kiya | Paith Manthara Dasi, Ravan Sanhar Kiya ||',
      'Vidya Gyan Pradayini, Gyan Prakash Bharo | Moh Agyan Timir Ka, Jag Se Nash Karo ||',
    ],
    dhyanMantra:
      'Ya Kundendu-Tushara-Hara-Dhavala Ya Shubhra-Vastravrita | Ya Veena-Varadanda-Mandita-Kara Ya Shweta-Padmasana ||',
    dhyanMeaning:
      'I bow to Maa Saraswati, radiant as jasmine, the moon, and snow, draped in pure white, holding the Veena and seated upon a pristine white lotus.',
    grahRemedies: {
      planets: 'Budh (Mercury) — Speech, Education, Jyotish & Decision-Making',
      auspiciousDay: 'Wednesday (Budhvaar) & Vasant Panchami',
      remedies: [
        'Keep study desk / workspace facing North or East and offer white flowers on Wednesday mornings.',
        'Chant "Om Aim Saraswatyai Namah" 108 times before study, writing, coding, or analytical work.',
        'Place a small crystal or Saraswati Yantra in the North-East zone to sharpen memory and calm speech.',
        'Gift books, pens, or educational supplies to students on Wednesdays to strengthen Mercury blessings.',
      ],
    },
  },
];

type SadhanaTab = 'aarti' | 'dhyan' | 'remedies';

export default function SacredDeitiesSection() {
  const [activeDeity, setActiveDeity] = useState<DeityInfo | null>(null);
  const [sadhanaTab, setSadhanaTab] = useState<SadhanaTab>('aarti');

  useEffect(() => {
    if (!activeDeity) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDeity(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDeity]);

  const openDeity = (deity: DeityInfo, tab: SadhanaTab = 'aarti') => {
    setActiveDeity(deity);
    setSadhanaTab(tab);
  };

  return (
    <section className="py-20 bg-cosmic-deep text-white border-t border-[#2E2019] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
            <span>Divine Grace &amp; Sacred Sadhana</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
            Guided by <em className="italic text-[#FF9933]">Sanatana</em> Blessings
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">
            Explore sacred <strong>Aarti</strong>, <strong>Dhyan Mantra</strong>, and{' '}
            <strong>Grah / Planetary Remedies</strong> for every deity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEITIES.map((deity, idx) => (
            <motion.div
              key={deity.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`group rounded-2xl overflow-hidden bg-[#140D09]/92 border ${deity.accent} transition-all shadow-xl flex flex-col justify-between`}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#090605] border-b border-[#2E2019] p-2">
                <img
                  src={deity.image}
                  alt={deity.name}
                  className="w-full h-full object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${deity.badgeColor}`}>
                    {deity.planet}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">{deity.name}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{deity.role}</p>
                  <div className="pt-2 border-t border-[#2E2019] text-xs font-semibold text-[#FDE68A]">
                    {deity.mantra}
                  </div>
                </div>

                {/* Quick Sadhana Action Buttons */}
                <div className="grid grid-cols-3 gap-1.5 pt-2">
                  <button
                    type="button"
                    onClick={() => openDeity(deity, 'aarti')}
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#090605] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-bold text-[#FDE68A] transition-colors cursor-pointer"
                  >
                    <Flame className="w-3 h-3 text-[#FF9933]" />
                    Aarti
                  </button>
                  <button
                    type="button"
                    onClick={() => openDeity(deity, 'dhyan')}
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#090605] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-bold text-[#FDE68A] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-[#FF9933]" />
                    Dhyan
                  </button>
                  <button
                    type="button"
                    onClick={() => openDeity(deity, 'remedies')}
                    className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#090605] border border-[#2E2019] hover:border-[#2ED573] text-[11px] font-bold text-[#2ED573] transition-colors cursor-pointer"
                  >
                    <Compass className="w-3 h-3" />
                    Grah
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Aarti, Dhyan Mantra & Grah Remedies Modal (Portal above Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeDeity && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveDeity(null)}
                className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl max-h-[86vh] flex flex-col rounded-3xl bg-[#140D09] border-2 border-[#FF9933] text-white shadow-2xl overflow-hidden"
                >
                  {/* Sticky Header with Prominent Close Button */}
                  <div className="shrink-0 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#1A110C] border-b border-[#2E2019]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={activeDeity.image}
                        alt={activeDeity.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-[#FF9933]/40 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className={`text-[10px] font-bold uppercase tracking-wider truncate ${activeDeity.badgeColor}`}>
                          {activeDeity.planet}
                        </div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white truncate">
                          {activeDeity.name}
                        </h3>
                        <div className="text-[11px] font-semibold text-[#FDE68A] truncate">
                          {activeDeity.mantra}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveDeity(null)}
                      aria-label="Close modal"
                      className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#090605] border border-[#FF9933]/50 text-[#FDE68A] hover:bg-[#FF9933] hover:text-[#090605] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                      <span className="hidden sm:inline">Close</span>
                    </button>
                  </div>

                  {/* Scrollable Body */}
                  <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5">
                    {/* Tab Switcher */}
                    <div className="flex flex-wrap gap-2 border-b border-[#2E2019] pb-3">
                      {[
                        { id: 'aarti', label: 'Aarti', icon: Flame },
                        { id: 'dhyan', label: 'Dhyan Mantra', icon: BookOpen },
                        { id: 'remedies', label: 'Grah / Planet Remedies', icon: Compass },
                      ].map((t) => {
                        const Icon = t.icon;
                        const active = sadhanaTab === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSadhanaTab(t.id as SadhanaTab)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#FF9933] text-[#090605]'
                                : 'bg-[#090605] text-zinc-300 border border-[#2E2019] hover:border-[#FF9933]/50'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {t.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Tab Content */}
                    {sadhanaTab === 'aarti' && (
                      <div className="space-y-3">
                        <h4 className="font-serif text-lg font-bold text-[#FDE68A]">
                          {activeDeity.aartiTitle}
                        </h4>
                        <div className="rounded-2xl bg-[#090605] border border-[#2E2019] p-4 sm:p-5 space-y-2.5 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                          {activeDeity.aartiVerses.map((line, i) => (
                            <p key={i} className="border-b border-[#2E2019]/50 pb-2 last:border-0 last:pb-0">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {sadhanaTab === 'dhyan' && (
                      <div className="space-y-4">
                        <div className="rounded-2xl bg-[#090605] border border-[#FF9933]/35 p-5 space-y-3">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF9933]">
                            Sacred Dhyan Mantra
                          </div>
                          <p className="font-serif italic text-base sm:text-lg text-[#FDE68A] leading-relaxed">
                            {activeDeity.dhyanMantra}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-[#090605]/70 border border-[#2E2019] p-4 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          <strong className="text-white">Meaning &amp; Meditation Focus:</strong>{' '}
                          {activeDeity.dhyanMeaning}
                        </div>
                      </div>
                    )}

                    {sadhanaTab === 'remedies' && (
                      <div className="space-y-4">
                        <div className="rounded-2xl bg-[#090605] border border-[#2E2019] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="text-zinc-400">Associated Grahas: </span>
                            <strong className="text-[#FF9933]">{activeDeity.grahRemedies.planets}</strong>
                          </div>
                          <div>
                            <span className="text-zinc-400">Auspicious Day: </span>
                            <strong className="text-[#2ED573]">{activeDeity.grahRemedies.auspiciousDay}</strong>
                          </div>
                        </div>
                        <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-200">
                          {activeDeity.grahRemedies.remedies.map((rem, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 rounded-xl bg-[#090605]/80 border border-[#2E2019] p-3.5"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#FF9933]/20 text-[#FF9933] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed">{rem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          `Namaste Pt. Ashish Bhardwaj! I would like personal Grah / Puja & Mantra guidance for ${activeDeity.name} (${activeDeity.planet}) from Astro AV Service.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#FF9933] hover:bg-[#FFB35C] text-[#090605] font-bold text-xs sm:text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Consult Pt. Ashish for Personal Grah Remedy
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveDeity(null)}
                        className="py-3 px-5 rounded-xl bg-[#090605] border border-[#2E2019] hover:border-[#FF9933] text-zinc-200 font-bold text-xs sm:text-sm cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
