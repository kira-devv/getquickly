import { BookOpen, Laptop, PaintRoller, UserRound, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface PinProps {
  x: number;
  y: number;
  icon: LucideIcon;
  size?: number;
  tone?: 'green' | 'dark';
  className?: string;
}

/** A map pin: teardrop with a white disc and an icon. (x, y) is the pin's tip. */
function Pin({ x, y, icon: Icon, size = 46, tone = 'green', className = '' }: PinProps) {
  const r = size / 2;
  const fill = tone === 'dark' ? 'url(#pinDark)' : 'url(#pinGreen)';
  return (
    <g className={`why-ill__pin ${className}`} transform={`translate(${x - r} ${y - size * 1.32})`}>
      <ellipse cx={r} cy={size * 1.34} rx={r * 0.55} ry={r * 0.16} fill="#064e3b" opacity="0.15" />
      <path
        d={`M${r} ${size * 1.32} C ${r * 0.55} ${size * 0.98} 0 ${size * 0.8} 0 ${r} A ${r} ${r} 0 1 1 ${size} ${r} C ${size} ${size * 0.8} ${r * 1.45} ${size * 0.98} ${r} ${size * 1.32} Z`}
        fill={fill}
      />
      <circle cx={r} cy={r} r={r * 0.68} fill="#fff" />
      <Icon x={r - r * 0.42} y={r - r * 0.42} width={r * 0.84} height={r * 0.84} color={tone === 'dark' ? '#064e3b' : '#16a34a'} strokeWidth={2.4} />
    </g>
  );
}

function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 14 14 2l14 12v16H0Z" fill="#dcfce7" stroke="#86efac" strokeWidth="1.5" />
      <path d="M-2 15 14 1l16 14" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="10" y="19" width="8" height="11" rx="1.5" fill="#86efac" />
    </g>
  );
}

/** Original illustration for "Why Choose Quickly?": local providers around you on a neighbourhood map. */
export function WhyIllustration() {
  return (
    <svg className="why-ill" viewBox="0 0 380 330" role="img" aria-labelledby="why-ill-title">
      <title id="why-ill-title">Map of a neighbourhood with nearby service providers pinned around you</title>
      <defs>
        <radialGradient id="whyGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#bbf7d0" />
          <stop offset="1" stopColor="#dcfce7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pinGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ade80" />
          <stop offset="1" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="pinDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#16a34a" />
          <stop offset="1" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id="leafA" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#15803d" />
          <stop offset="1" stopColor="#4ade80" />
        </linearGradient>
        <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#064e3b" floodOpacity="0.14" />
        </filter>
        <clipPath id="mapClip">
          <rect x="62" y="58" width="256" height="200" rx="26" />
        </clipPath>
      </defs>

      <circle cx="190" cy="165" r="160" fill="url(#whyGlow)" />

      {/* Leaves, echoing the reference's foliage */}
      <g className="why-ill__leaves">
        <path d="M30 300C20 240 40 190 92 170c4 52-14 104-62 130Z" fill="url(#leafA)" opacity="0.85" />
        <path d="M30 300c22-40 38-78 60-126" stroke="#dcfce7" strokeWidth="2" fill="none" opacity="0.7" />
        <path d="M352 286c10-56-12-104-60-124-8 50 10 98 60 124Z" fill="url(#leafA)" opacity="0.7" />
        <path d="M352 286c-18-38-34-76-58-118" stroke="#dcfce7" strokeWidth="2" fill="none" opacity="0.6" />
      </g>

      {/* Map card */}
      <g transform="rotate(-5 190 158)" filter="url(#mapShadow)">
        <rect x="62" y="58" width="256" height="200" rx="26" fill="#fff" />
        <g clipPath="url(#mapClip)">
          <rect x="62" y="58" width="256" height="200" fill="#f4fcf6" />
          <path d="M62 132h256M62 206h256M140 58v200M240 58v200" stroke="#fff" strokeWidth="16" />
          <path d="M62 132h256M62 206h256M140 58v200M240 58v200" stroke="#e2f5e7" strokeWidth="2" strokeDasharray="6 8" />
          <rect x="250" y="142" width="58" height="54" rx="14" fill="#c8f2d4" />
          <circle cx="268" cy="160" r="7" fill="#86efac" />
          <circle cx="288" cy="176" r="9" fill="#86efac" />
          <House x={78} y={86} />
          <House x={156} y={160} s={0.9} />
          <House x={88} y={216} s={0.8} />
          <House x={252} y={74} s={0.85} />
        </g>
        <path
          className="why-ill__route"
          d="M112 120C150 140 160 150 190 160M190 160c30-14 52-40 86-58M190 160c14 30 40 50 70 70M190 160c-30 12-60 30-86 66"
          fill="none"
          stroke="#16a34a"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
      </g>

      <Pin x={190} y={168} icon={UserRound} size={58} tone="dark" className="why-ill__pin--you" />
      <Pin x={112} y={122} icon={Wrench} className="why-ill__pin--a" />
      <Pin x={278} y={96} icon={Laptop} className="why-ill__pin--b" />
      <Pin x={264} y={232} icon={BookOpen} className="why-ill__pin--c" />
      <Pin x={102} y={232} icon={PaintRoller} size={42} className="why-ill__pin--d" />
    </svg>
  );
}
