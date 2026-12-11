import { Sun, Moon, Clock, Sparkles } from 'lucide-react';
import { computeLahiriPanchang } from '../lib/vedicAstro';

const VARA_DATA = [
  { vara: 'Ravivaar (Sunday)', planet: 'Surya (Sun)', rahuKaal: '04:30 PM – 06:00 PM', color: 'Saffron / Gold', mantra: 'Om Suryaya Namah' },
  { vara: 'Somavaar (Monday)', planet: 'Chandra (Moon)', rahuKaal: '07:30 AM – 09:00 AM', color: 'Pearl White', mantra: 'Om Namah Shivaya' },
  { vara: 'Mangalvaar (Tuesday)', planet: 'Mangal (Mars)', rahuKaal: '03:00 PM – 04:30 PM', color: 'Coral Red', mantra: 'Om Hanumate Namah' },
  { vara: 'Budhvaar (Wednesday)', planet: 'Budh (Mercury)', rahuKaal: '12:00 PM – 01:30 PM', color: 'Emerald Green', mantra: 'Om Gam Ganapataye Namah' },
  { vara: 'Guruvaar (Thursday)', planet: 'Guru (Jupiter)', rahuKaal: '01:30 PM – 03:00 PM', color: 'Turmeric Yellow', mantra: 'Om Namo Bhagavate Vasudevaya' },
  { vara: 'Shukravaar (Friday)', planet: 'Shukra (Venus)', rahuKaal: '10:30 AM – 12:00 PM', color: 'Ivory / Pink', mantra: 'Om Shreem Mahalakshmyai Namah' },
  { vara: 'Shanivaar (Saturday)', planet: 'Shani (Saturn)', rahuKaal: '09:00 AM – 10:30 AM', color: 'Deep Indigo', mantra: 'Om Sham Shanaischaraya Namah' },
];

export default function PanchangWidget() {
  const now = new Date();
  const p = computeLahiriPanchang(now);
  const dayInfo = VARA_DATA[p.dayOfWeek];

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
              <div className="text-zinc-400">Tithi &amp; Paksha (Lahiri)</div>
              <div className="font-semibold text-white">
                {p.paksha} {p.tithiName}
              </div>
              <div className="text-[10px] text-zinc-400">
                Yoga: {p.yoga} • Karana: {p.karana}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <Sparkles className="w-4 h-4 text-[#2ED573] shrink-0" />
            <div>
              <div className="text-zinc-400">Nakshatra &amp; Ayanamsa</div>
              <div className="font-semibold text-white">
                {p.nakshatra} (P{p.pada}) • {p.moonRashi}
              </div>
              <div className="text-[10px] text-zinc-400">
                Lahiri Ayanamsa: {p.ayanamsaStr}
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
