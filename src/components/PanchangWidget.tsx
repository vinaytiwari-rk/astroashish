import { Sun, Moon, Clock, Sparkles } from 'lucide-react';

const VARA_DATA = [
  { vara: 'Ravivaar (Sunday)', planet: 'Surya (Sun)', rahuKaal: '04:30 PM – 06:00 PM', color: 'Saffron / Gold', mantra: 'ॐ सूर्याय नमः' },
  { vara: 'Somavaar (Monday)', planet: 'Chandra (Moon)', rahuKaal: '07:30 AM – 09:00 AM', color: 'Pearl White', mantra: 'ॐ नमः शिवाय' },
  { vara: 'Mangalvaar (Tuesday)', planet: 'Mangal (Mars)', rahuKaal: '03:00 PM – 04:30 PM', color: 'Coral Red', mantra: 'ॐ हं हनुमते नमः' },
  { vara: 'Budhvaar (Wednesday)', planet: 'Budh (Mercury)', rahuKaal: '12:00 PM – 01:30 PM', color: 'Emerald Green', mantra: 'ॐ गं गणपतये नमः' },
  { vara: 'Guruvaar (Thursday)', planet: 'Guru (Jupiter)', rahuKaal: '01:30 PM – 03:00 PM', color: 'Turmeric Yellow', mantra: 'ॐ नमो भगवते वासुदेवाय' },
  { vara: 'Shukravaar (Friday)', planet: 'Shukra (Venus)', rahuKaal: '10:30 AM – 12:00 PM', color: 'Ivory / Pink', mantra: 'ॐ श्रीं महालक्ष्म्यै नमः' },
  { vara: 'Shanivaar (Saturday)', planet: 'Shani (Saturn)', rahuKaal: '09:00 AM – 10:30 AM', color: 'Deep Indigo', mantra: 'ॐ शं शनैश्चराय नमः' },
];

const TITHIS = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima / Amavasya',
];

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
  'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
  'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

export default function PanchangWidget() {
  const now = new Date();
  const dayInfo = VARA_DATA[now.getDay()];

  // Approximate Lunar Tithi & Nakshatra from synodic reference
  const daysSinceRef = Math.floor((now.getTime() - new Date('2025-01-01T00:00:00Z').getTime()) / 86400000);
  const lunarDay = ((daysSinceRef % 30) + 30) % 30;
  const paksha = lunarDay < 15 ? 'Shukla Paksha' : 'Krishna Paksha';
  const tithi = TITHIS[lunarDay % 15];
  const nakshatra = NAKSHATRAS[((daysSinceRef % 27) + 27) % 27];

  const dateLabel = now.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section className="py-6 bg-[#120B08] border-y border-[#2E2019] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#1A110C]/90 border border-[#FF9933]/35 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF9933]/15 border border-[#FF9933]/40 flex items-center justify-center text-[#FF9933] shrink-0">
              <Sun className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#FF9933]">
                Today’s Panchang • {dateLabel}
              </div>
              <div className="font-serif font-bold text-sm sm:text-base text-white">
                {dayInfo.vara}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <Moon className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <div>
              <div className="text-zinc-400">Tithi &amp; Paksha</div>
              <div className="font-semibold text-white">
                {paksha} {tithi}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <Sparkles className="w-4 h-4 text-[#2ED573] shrink-0" />
            <div>
              <div className="text-zinc-400">Nakshatra &amp; Planet</div>
              <div className="font-semibold text-white">
                {nakshatra} • {dayInfo.planet}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <Clock className="w-4 h-4 text-[#FF4D4D] shrink-0" />
            <div>
              <div className="text-zinc-400">Rahu Kaal / Abhijit</div>
              <div className="font-semibold text-white">
                {dayInfo.rahuKaal} • 11:55–12:40
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#090605] border border-[#2E2019] px-3.5 py-2 text-center lg:text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
              Today’s Color • Mantra
            </div>
            <div className="text-xs font-semibold text-[#FDE68A] font-hindi">
              {dayInfo.color} • {dayInfo.mantra}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
