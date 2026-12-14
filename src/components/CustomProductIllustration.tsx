interface CustomProductIllustrationProps {
  illustrationId: string;
  title: string;
}

export function CustomProductIllustration({
  illustrationId,
  title,
}: CustomProductIllustrationProps) {
  return (
    <div
      className="w-full h-full bg-gradient-to-br from-zinc-100 via-slate-100 to-zinc-200 flex items-center justify-center p-6 select-none"
      role="img"
      aria-label={title}
    >
      {illustrationId === 'ps4-slim' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <ellipse cx="160" cy="186" rx="115" ry="14" fill="#18181b" fillOpacity="0.12" />
          {/* PS4 Slim Console Body */}
          <path d="M52 130 L248 112 L272 132 L76 152 Z" fill="#27272a" />
          <path d="M52 130 L76 152 L76 168 L52 146 Z" fill="#09090b" />
          <path d="M76 152 L272 132 L272 148 L76 168 Z" fill="#18181b" />
          {/* Blue Status Line */}
          <line x1="76" y1="158" x2="180" y2="147" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          {/* DualShock 4 Silhouette */}
          <g transform="translate(155, 76)">
            <rect x="16" y="14" width="66" height="32" rx="14" fill="#18181b" />
            <circle cx="30" cy="30" r="9" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
            <circle cx="68" cy="30" r="9" fill="#27272a" stroke="#3f3f46" strokeWidth="1.5" />
            <rect x="42" y="18" width="14" height="10" rx="2" fill="#27272a" />
            <line x1="42" y1="16" x2="56" y2="16" stroke="#3b82f6" strokeWidth="2" />
          </g>
        </svg>
      )}

      {illustrationId === 'ps5-games-bundle' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <ellipse cx="160" cy="188" rx="110" ry="13" fill="#18181b" fillOpacity="0.12" />
          {/* Game Cases */}
          <g transform="translate(46, 44)">
            <rect x="0" y="12" width="76" height="110" rx="6" fill="#09090b" />
            <rect x="0" y="12" width="76" height="16" rx="4" fill="#2563eb" />
            <rect x="12" y="42" width="52" height="44" rx="4" fill="#18181b" stroke="#3f3f46" />
            <circle cx="38" cy="64" r="12" fill="none" stroke="#3b82f6" strokeWidth="2" />
          </g>
          <g transform="translate(96, 36)">
            <rect x="0" y="12" width="76" height="110" rx="6" fill="#18181b" stroke="#27272a" />
            <rect x="0" y="12" width="76" height="16" rx="4" fill="#1d4ed8" />
            <rect x="12" y="42" width="52" height="58" rx="4" fill="#27272a" />
            <path d="M26 76 L38 56 L50 76 Z" fill="#3b82f6" fillOpacity="0.85" />
          </g>
          {/* Dual Charging Dock */}
          <g transform="translate(184, 118)">
            <path d="M12 36 L88 36 L98 54 L2 54 Z" fill="#18181b" />
            <rect x="2" y="54" width="96" height="10" rx="4" fill="#09090b" />
            <rect x="20" y="18" width="22" height="22" rx="6" fill="#f4f4f5" stroke="#d4d4d8" />
            <rect x="58" y="18" width="22" height="22" rx="6" fill="#27272a" />
            <line x1="20" y1="58" x2="80" y2="58" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {illustrationId === 'gaming-headset' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[250px]" aria-hidden="true">
          <ellipse cx="160" cy="190" rx="88" ry="12" fill="#18181b" fillOpacity="0.12" />
          {/* Headband */}
          <path
            d="M84 114 C84 52, 236 52, 236 114"
            fill="none"
            stroke="#18181b"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M104 68 C135 50, 185 50, 216 68"
            fill="none"
            stroke="#2563eb"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Left Earcup */}
          <rect x="66" y="102" width="36" height="58" rx="16" fill="#09090b" />
          <rect x="74" y="114" width="12" height="34" rx="6" fill="#2563eb" />
          {/* Right Earcup */}
          <rect x="218" y="102" width="36" height="58" rx="16" fill="#09090b" />
          <rect x="234" y="114" width="12" height="34" rx="6" fill="#2563eb" />
          {/* Boom Mic */}
          <path d="M84 156 Q96 178 142 174" fill="none" stroke="#3f3f46" strokeWidth="5" strokeLinecap="round" />
          <rect x="138" y="169" width="16" height="9" rx="4.5" fill="#18181b" />
        </svg>
      )}

      {illustrationId === 'wired-earphones' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[250px]" aria-hidden="true">
          <ellipse cx="160" cy="186" rx="95" ry="12" fill="#18181b" fillOpacity="0.11" />
          {/* Coiled Braided Cable */}
          <ellipse cx="160" cy="130" rx="62" ry="42" fill="none" stroke="#27272a" strokeWidth="5" />
          <ellipse cx="160" cy="130" rx="54" ry="34" fill="none" stroke="#3f3f46" strokeWidth="3.5" />
          {/* Left & Right Metal Earbuds */}
          <g transform="translate(88, 52)">
            <rect x="0" y="10" width="26" height="18" rx="9" fill="#18181b" />
            <circle cx="24" cy="19" r="7" fill="#2563eb" />
            <line x1="12" y1="28" x2="12" y2="52" stroke="#27272a" strokeWidth="4" />
          </g>
          <g transform="translate(206, 52)">
            <rect x="0" y="10" width="26" height="18" rx="9" fill="#18181b" />
            <circle cx="2" cy="19" r="7" fill="#2563eb" />
            <line x1="14" y1="28" x2="14" y2="52" stroke="#27272a" strokeWidth="4" />
          </g>
          {/* USB-C Plug */}
          <rect x="148" y="156" width="24" height="28" rx="4" fill="#18181b" />
          <rect x="154" y="144" width="12" height="12" rx="2" fill="#a1a1aa" />
        </svg>
      )}

      {illustrationId === 'powerbank-20k' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[250px]" aria-hidden="true">
          <ellipse cx="160" cy="188" rx="85" ry="12" fill="#18181b" fillOpacity="0.14" />
          {/* Sleek Aluminum Power Bank Body */}
          <rect x="96" y="34" width="128" height="148" rx="16" fill="#18181b" />
          <rect x="102" y="40" width="116" height="136" rx="12" fill="#09090b" stroke="#27272a" />
          {/* Digital Display Window */}
          <rect x="118" y="56" width="84" height="44" rx="8" fill="#18181b" stroke="#2563eb" strokeOpacity="0.5" />
          <text
            x="160"
            y="84"
            textAnchor="middle"
            fill="#3b82f6"
            fontSize="20"
            fontWeight="700"
            fontFamily="monospace"
          >
            100%
          </text>
          {/* MagSafe / PD Ring */}
          <circle cx="160" cy="136" r="22" fill="none" stroke="#3f3f46" strokeWidth="3" />
          <path d="M163 125 L154 137 H161 L157 148 L167 135 H160 Z" fill="#2563eb" />
        </svg>
      )}

      {illustrationId === 'case-screen-pack' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <ellipse cx="160" cy="188" rx="98" ry="12" fill="#18181b" fillOpacity="0.12" />
          {/* Tempered Glass Protector */}
          <rect
            x="148"
            y="42"
            width="92"
            height="140"
            rx="16"
            fill="#ffffff"
            fillOpacity="0.7"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <rect x="178" y="50" width="32" height="6" rx="3" fill="#cbd5e1" />
          {/* Kevlar MagSafe Case */}
          <rect x="80" y="34" width="94" height="146" rx="18" fill="#18181b" />
          <rect x="90" y="44" width="34" height="34" rx="8" fill="#09090b" stroke="#3f3f46" />
          <circle cx="127" cy="116" r="22" fill="none" stroke="#2563eb" strokeWidth="4" />
          <line x1="127" y1="142" x2="127" y2="154" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}

      {illustrationId === 'tablet-pro-11' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[270px]" aria-hidden="true">
          <ellipse cx="160" cy="188" rx="115" ry="12" fill="#18181b" fillOpacity="0.13" />
          {/* Tablet Aluminum Frame */}
          <rect x="46" y="40" width="212" height="136" rx="14" fill="#27272a" />
          <rect x="52" y="46" width="200" height="124" rx="10" fill="#09090b" />
          {/* Subtle Blue Wallpaper */}
          <defs>
            <linearGradient id="tabGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#09090b" />
              <stop offset="60%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <rect x="58" y="52" width="188" height="112" rx="6" fill="url(#tabGrad)" />
          {/* Stylus */}
          <rect x="268" y="48" width="10" height="122" rx="5" fill="#18181b" />
          <polygon points="268,170 278,170 273,182" fill="#3b82f6" />
        </svg>
      )}

      {illustrationId === 'bluetooth-speaker' && (
        <svg viewBox="0 0 320 220" className="w-full h-full max-w-[240px]" aria-hidden="true">
          <ellipse cx="160" cy="186" rx="75" ry="13" fill="#18181b" fillOpacity="0.15" />
          {/* Cylindrical Speaker */}
          <rect x="112" y="42" width="96" height="136" rx="26" fill="#18181b" />
          <ellipse cx="160" cy="56" rx="48" ry="14" fill="#27272a" />
          <ellipse cx="160" cy="56" rx="34" ry="8" fill="#09090b" stroke="#2563eb" strokeWidth="2.5" />
          {/* Acoustic Mesh Lines */}
          <line x1="128" y1="86" x2="192" y2="86" stroke="#27272a" strokeWidth="3" />
          <line x1="128" y1="102" x2="192" y2="102" stroke="#27272a" strokeWidth="3" />
          <line x1="128" y1="118" x2="192" y2="118" stroke="#27272a" strokeWidth="3" />
          <line x1="128" y1="134" x2="192" y2="134" stroke="#27272a" strokeWidth="3" />
          <line x1="128" y1="150" x2="192" y2="150" stroke="#27272a" strokeWidth="3" />
          {/* Blue Status Ring at Base */}
          <path d="M118 164 Q160 176 202 164" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
