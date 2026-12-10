const RASHIS = [
  { symbol: '♈', name: 'Mesha' },
  { symbol: '♉', name: 'Vrishabha' },
  { symbol: '♊', name: 'Mithuna' },
  { symbol: '♋', name: 'Karka' },
  { symbol: '♌', name: 'Simha' },
  { symbol: '♍', name: 'Kanya' },
  { symbol: '♎', name: 'Tula' },
  { symbol: '♏', name: 'Vrishchika' },
  { symbol: '♐', name: 'Dhanu' },
  { symbol: '♑', name: 'Makara' },
  { symbol: '♒', name: 'Kumbha' },
  { symbol: '♓', name: 'Meena' },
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

export default function HoroscopeWheel({
  className = 'w-[320px] h-[320px]',
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative select-none pointer-events-none drop-shadow-[0_0_28px_rgba(200,155,60,0.35)] ${className}`}
      aria-hidden="true"
    >
      {/* Outer Glow Aura */}
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(200,155,60,0.18)_0%,transparent_70%)]" />

      {/* Outer 12-Rashi Zodiac Wheel (Clockwise) */}
      <svg
        viewBox="0 0 600 600"
        className="w-full h-full text-[#E5C16C] animate-spin-slow"
        fill="none"
      >
        <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.9" />
        <circle cx="300" cy="300" r="272" stroke="#FFF3C4" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.7" />
        <circle cx="300" cy="300" r="214" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.85" />

        {RASHIS.map((rashi, idx) => {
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

          return (
            <g key={rashi.name}>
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
                fill="#FFF3C4"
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
                fill="#E5C16C"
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
        className="absolute inset-0 w-full h-full text-[#FFF3C4] animate-spin-reverse-slow"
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
