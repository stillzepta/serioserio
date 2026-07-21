export default function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 420" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="hero-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8a63" />
          <stop offset="100%" stopColor="#ff6a4d" />
        </linearGradient>
        <linearGradient id="hero-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4be3d3" />
          <stop offset="100%" stopColor="#2fd6c4" />
        </linearGradient>
      </defs>

      {/* growth line */}
      <path
        d="M40 300 C 110 300, 110 220, 170 220 S 230 140, 290 140 S 340 90, 380 70"
        stroke="url(#hero-teal)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="380" cy="70" r="7" fill="#2fd6c4" />

      {/* dotted orbit ring */}
      <circle cx="210" cy="210" r="150" stroke="#f5aab3" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="2 10" />

      {/* review star badge, upper right */}
      <g transform="translate(300,60)">
        <circle r="34" fill="#131013" stroke="url(#hero-card)" strokeWidth="2" />
        <path
          d="M0 -14 L4 -4 L15 -3 L7 4 L9 15 L0 9 L-9 15 L-7 4 L-15 -3 L-4 -4 Z"
          fill="url(#hero-card)"
        />
      </g>

      {/* phone / NFC tap card, center */}
      <g transform="translate(140,150)">
        <rect x="0" y="0" width="130" height="180" rx="20" fill="#131013" stroke="url(#hero-card)" strokeWidth="2.5" />
        <rect x="18" y="24" width="94" height="94" rx="12" fill="none" stroke="url(#hero-teal)" strokeWidth="2" />
        <path d="M65 46 a24 24 0 0 1 0 50" stroke="#2fd6c4" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M65 58 a12 12 0 0 1 0 26" stroke="#2fd6c4" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="65" cy="71" r="4" fill="#ff6a4d" />
        <rect x="30" y="138" width="70" height="10" rx="5" fill="#ff6a4d" opacity="0.7" />
        <rect x="30" y="156" width="46" height="8" rx="4" fill="#8a8a8a" opacity="0.5" />
      </g>

      {/* small growth badge, lower left */}
      <g transform="translate(55,300)">
        <circle r="30" fill="#131013" stroke="url(#hero-teal)" strokeWidth="2" />
        <path d="M-12 8 L-4 -2 L4 4 L14 -12" stroke="#2fd6c4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M6 -12 L14 -12 L14 -4" stroke="#2fd6c4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* scattered teal dots for texture, echoing the logo mark */}
      {[
        [70, 90],
        [340, 200],
        [250, 340],
        [110, 350],
        [370, 300],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#2fd6c4" opacity="0.6" />
      ))}
    </svg>
  );
}
