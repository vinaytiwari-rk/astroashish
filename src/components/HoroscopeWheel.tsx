export interface RashiInsight {
  symbol: string;
  name: string;
  english: string;
  planet: string;
  element: string;
  insight: string;
}

export const RASHI_INSIGHTS: RashiInsight[] = [
  { symbol: '♈', name: 'Mesha', english: 'Aries', planet: 'Mangal (Mars)', element: 'Fire', insight: 'Channel bold energy into one focused goal; avoid rushed decisions.' },
  { symbol: '♉', name: 'Vrishabha', english: 'Taurus', planet: 'Shukra (Venus)', element: 'Earth', insight: 'Steady patience brings financial clarity and harmony at home.' },
  { symbol: '♊', name: 'Mithuna', english: 'Gemini', planet: 'Budh (Mercury)', element: 'Air', insight: 'Clear communication opens a delayed career or partnership door.' },
  { symbol: '♋', name: 'Karka', english: 'Cancer', planet: 'Chandra (Moon)', element: 'Water', insight: 'Trust your intuition and nurture calm boundaries in relationships.' },
  { symbol: '♌', name: 'Simha', english: 'Leo', planet: 'Surya (Sun)', element: 'Fire', insight: 'Step forward with quiet confidence; recognition follows consistency.' },
  { symbol: '♍', name: 'Kanya', english: 'Virgo', planet: 'Budh (Mercury)', element: 'Earth', insight: 'Organize your workspace and daily routine for rapid mental clarity.' },
  { symbol: '♎', name: 'Tula', english: 'Libra', planet: 'Shukra (Venus)', element: 'Air', insight: 'Balance giving and receiving; auspicious timing for peace & art.' },
  { symbol: '♏', name: 'Vrishchika', english: 'Scorpio', planet: 'Mangal (Mars)', element: 'Water', insight: 'Deep transformation is underway—release old doubts and stay grounded.' },
  { symbol: '♐', name: 'Dhanu', english: 'Sagittarius', planet: 'Guru (Jupiter)', element: 'Fire', insight: 'Seek higher wisdom and long-term vision before signing commitments.' },
  { symbol: '♑', name: 'Makara', english: 'Capricorn', planet: 'Shani (Saturn)', element: 'Earth', insight: 'Disciplined effort today builds lasting stability and respect.' },
  { symbol: '♒', name: 'Kumbha', english: 'Aquarius', planet: 'Shani (Saturn)', element: 'Air', insight: 'Original ideas shine—collaborate with people who share your values.' },
  { symbol: '♓', name: 'Meena', english: 'Pisces', planet: 'Guru (Jupiter)', element: 'Water', insight: 'Meditation, mantra, and creative rest restore your spiritual balance.' },
];

const GRAHAS = [
  'Surya',
  'Chandra',
  'Mangal',
  'Budh',
  'Guru',
  'Shukra',
  'Shani',
  'Rahu',
  'Ketu',
];

function sectorPath(cx: number, cy: number, rIn: number, rOut: number, startDeg: number, endDeg: number) {
  const sRad = ((startDeg - 90) * Math.PI) / 180;
  const eRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = cx + rOut * Math.cos(sRad);
  const y1 = cy + rOut * Math.sin(sRad);
  const x2 = cx + rOut * Math.cos(eRad);
  const y2 = cy + rOut * Math.sin(eRad);
  const x3 = cx + rIn * Math.cos(eRad);
  const y3 = cy + rIn * Math.sin(eRad);
  const x4 = cx + rIn * Math.cos(sRad);
  const y4 = cy + rIn * Math.sin(sRad);
  return `M ${x1} ${y1} A ${rOut} ${rOut} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 0 0 ${x4} ${y4} Z`;
}

export default function HoroscopeWheel({
  className = 'w-[320px] h-[320px]',
  selectedRashi,
  onSelectRashi,
}: {
  className?: string;
  selectedRashi?: string | null;
  onSelectRashi?: (rashi: RashiInsight) => void;
}) {
  const interactive = Boolean(onSelectRashi);

  return (
    <div
      className={`relative select-none ${interactive ? '' : 'pointer-events-none'} drop-shadow-[0_0_42px_rgba(255,179,71,0.58)] ${className}`}
      aria-hidden={!interactive}
    >
      {/* Outer Glow Aura & Perimeter Rim Glow */}
      <div className="pointer-events-none absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,153,51,0.34)_0%,rgba(253,230,138,0.12)_55%,rgba(255,153,51,0.22)_72%,transparent_80%)]" />
      <div className="pointer-events-none absolute inset-[2.2%] rounded-full border border-[#FF9933]/55 shadow-[0_0_45px_8px_rgba(255,153,51,0.38),inset_0_0_24px_rgba(253,230,138,0.22)]" />

      {/* Outer 12-Rashi Zodiac Wheel (Clockwise, pauses on hover if interactive) */}
      <svg
        viewBox="0 0 600 600"
        className={`w-full h-full text-[#E5C16C] animate-spin-slow ${interactive ? 'hover:[animation-play-state:paused]' : ''}`}
        fill="none"
      >
        <defs>
          <filter id="outer-edge-glow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="300" cy="300" r="292" stroke="#FF9933" strokeWidth="2.5" strokeOpacity="0.55" filter="url(#outer-edge-glow)" />
        <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.95" filter="url(#outer-edge-glow)" />
        <circle cx="300" cy="300" r="272" stroke="#FFF3C4" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.7" />
        <circle cx="300" cy="300" r="214" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.85" />

        {RASHI_INSIGHTS.map((rashi, idx) => {
          const angleDeg = idx * 30;
          const angleRad = ((angleDeg - 90) * Math.PI) / 180;
          const midRad = ((angleDeg + 15 - 90) * Math.PI) / 180;

          const x1 = 300 + 214 * Math.cos(angleRad);
          const y1 = 300 + 214 * Math.sin(angleRad);
          const x2 = 300 + 286 * Math.cos(angleRad);
          const y2 = 300 + 286 * Math.sin(angleRad);

          const symX = 300 + 252 * Math.cos(midRad);
          const symY = 300 + 252 * Math.sin(midRad);
          const lblX = 300 + 231 * Math.cos(midRad);
          const lblY = 300 + 231 * Math.sin(midRad);
          const isSelected = selectedRashi === rashi.name;

          return (
            <g
              key={rashi.name}
              onClick={() => onSelectRashi?.(rashi)}
              className={interactive ? 'cursor-pointer group' : ''}
            >
              {interactive && (
                <path
                  d={sectorPath(300, 300, 214, 286, angleDeg, angleDeg + 30)}
                  fill={isSelected ? 'rgba(255, 153, 51, 0.32)' : 'rgba(255, 153, 51, 0.01)'}
                  className="hover:fill-[rgba(255,153,51,0.2)] transition-colors"
                />
              )}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                strokeWidth="1.4"
                strokeOpacity="0.75"
              />
              <text
                x={symX}
                y={symY}
                fill={isSelected ? '#FF9933' : '#FFF3C4'}
                fontSize="20"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${angleDeg + 15}, ${symX}, ${symY})`}
              >
                {rashi.symbol}
              </text>
              <text
                x={lblX}
                y={lblY}
                fill={isSelected ? '#FFFFFF' : '#E5C16C'}
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1.2"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${angleDeg + 15}, ${lblX}, ${lblY})`}
              >
                {rashi.name.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Inner 9-Graha Planetary Ring (Counter-Clockwise) */}
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute inset-0 w-full h-full text-[#FFF3C4] animate-spin-reverse-slow"
        fill="none"
      >
        <circle cx="300" cy="300" r="194" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 6" strokeOpacity="0.65" />
        <circle cx="300" cy="300" r="142" stroke="#E5C16C" strokeWidth="1.6" strokeOpacity="0.85" />

        {GRAHAS.map((graha, idx) => {
          const angleDeg = idx * 40;
          const rad = ((angleDeg - 90) * Math.PI) / 180;
          const tx = 300 + 168 * Math.cos(rad);
          const ty = 300 + 168 * Math.sin(rad);

          return (
            <g key={graha}>
              <circle cx={300 + 194 * Math.cos(rad)} cy={300 + 194 * Math.sin(rad)} r="3.2" fill="#E5C16C" />
              <text
                x={tx}
                y={ty}
                fill="#FFF3C4"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.3"
                textAnchor="middle"
                dominantBaseline="central"
                transform={`rotate(${angleDeg}, ${tx}, ${ty})`}
              >
                {graha.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Sacred North-Indian Kundali Diamond Core */}
        <rect
          x="212"
          y="212"
          width="176"
          height="176"
          stroke="#E5C16C"
          strokeOpacity="0.8"
          strokeWidth="1.6"
        />
        <polygon
          points="300,212 388,300 300,388 212,300"
          stroke="#FFF3C4"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
        <line x1="212" y1="212" x2="388" y2="388" stroke="#E5C16C" strokeOpacity="0.6" strokeWidth="1.2" />
        <line x1="388" y1="212" x2="212" y2="388" stroke="#E5C16C" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="300" cy="300" r="26" fill="#12100E" stroke="#E5C16C" strokeWidth="1.8" />
      </svg>
    </div>
  );
}
