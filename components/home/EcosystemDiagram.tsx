export default function EcosystemDiagram({
  label,
  decorative = false,
}: {
  label: string;
  decorative?: boolean;
}) {
  return (
    <svg
      viewBox="92 70 616 380"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="800" height="520" fill="#1b1a18" />
      <path
        d="M92 88H708M92 432H708M112 70V450M688 70V450"
        stroke="#f1eee6"
        strokeOpacity=".12"
      />
      <circle cx="400" cy="260" r="152" stroke="#f1eee6" strokeOpacity=".16" />
      <circle cx="400" cy="260" r="116" stroke="#f13c1f" strokeOpacity=".55" strokeDasharray="2 8" />

      <path
        d="M246 144 344 218M554 144 456 218M246 376 344 302M554 376 456 302"
        fill="none"
        stroke="#c7c1b6"
        strokeOpacity=".48"
        strokeWidth="1.5"
      />
      <path
        d="M246 144 318 198M554 144 482 198M246 376 318 322M554 376 482 322"
        fill="none"
        stroke="#f13c1f"
        strokeWidth="2"
      />

      <g fill="#f1eee6">
        <circle cx="246" cy="144" r="5" />
        <circle cx="554" cy="144" r="5" />
        <circle cx="246" cy="376" r="5" />
        <circle cx="554" cy="376" r="5" />
      </g>

      <g fill="#f1eee6" fontFamily="var(--font-dm-mono), monospace" fontSize="13" letterSpacing="1.2">
        <text x="112" y="106">01 / TECHNOLOGY</text>
        <text x="688" y="106" textAnchor="end">02 / CREATIVITY</text>
        <text x="112" y="414">03 / MARKETING</text>
        <text x="688" y="414" textAnchor="end">04 / INTELLIGENCE</text>
      </g>

      <g fill="none" stroke="#f1eee6" strokeOpacity=".88" strokeWidth="1.5">
        <rect x="198" y="122" width="96" height="44" />
        <path d="M210 136h28M210 146h52M210 156h38" />
        <circle cx="554" cy="144" r="24" />
        <path d="m546 144 6 6 12-14" />
        <path d="M222 356h48M230 346v20M246 346v20M262 346v20" />
        <path d="M532 389v-25h10v25h10v-38h10v38h10" />
      </g>

      <circle cx="400" cy="260" r="76" fill="#f1eee6" />
      <circle cx="400" cy="260" r="65" fill="#101010" />
      <path d="M377 276 392 260l12 10 21-27" fill="none" stroke="#f13c1f" strokeWidth="3" />
      <circle cx="430" cy="243" r="3" fill="#f13c1f" />
      <text
        x="400"
        y="298"
        fill="#f1eee6"
        fontFamily="var(--font-dm-mono), monospace"
        fontSize="9"
        letterSpacing="1.6"
        textAnchor="middle"
      >
        BUSINESS GROWTH
      </text>

      <path d="M400 108v34M400 378v34M248 260h34M518 260h34" stroke="#f13c1f" strokeWidth="1.5" />
      <circle cx="400" cy="108" r="3" fill="#f13c1f" />
      <circle cx="400" cy="412" r="3" fill="#f13c1f" />
      <circle cx="248" cy="260" r="3" fill="#f13c1f" />
      <circle cx="552" cy="260" r="3" fill="#f13c1f" />
    </svg>
  );
}
