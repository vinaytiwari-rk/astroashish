export default function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'w-12 h-12' : size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${dim}`}>
      <svg viewBox="0 0 64 64" className="w-full h-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#FF9933" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="#140D09" stroke="url(#logoGold)" strokeWidth="2" />
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke="#FF9933"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeDasharray="3 3"
          className="animate-spin-slow origin-center"
        />
        <polygon points="32,11 53,32 32,53 11,32" stroke="url(#logoGold)" strokeWidth="1.2" />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          className="font-hindi"
          fontSize="20"
          fontWeight="bold"
          fill="#FDE68A"
        >
          ॐ
        </text>
      </svg>
    </div>
  );
}
