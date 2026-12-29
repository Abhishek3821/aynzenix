// Candles on the laptop screen: [x, top, height, rising].
const candles = [
  [318, 168, 34, 1], [342, 150, 36, 1], [366, 146, 24, 0], [390, 156, 30, 0], [414, 138, 42, 1], [438, 118, 38, 1],
  [462, 114, 22, 0], [486, 122, 30, 0], [510, 100, 44, 1], [534, 84, 34, 1], [558, 80, 20, 0], [582, 62, 36, 1],
];
const up = '#4fe0c0', down = '#ff8fb3';

/** A laptop and a phone showing the same exchange, with coins around them. */
export default function WorkspaceArt() {
  return (
    <svg viewBox="70 0 760 320" className="block h-full w-full" role="img" aria-label="A trading chart on a laptop, with the same exchange on a phone beside it.">
      <defs>
        <linearGradient id="wa-screen" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#1d2536" /><stop offset="1" stopColor="#11141f" /></linearGradient>
        <linearGradient id="wa-base" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#e9edf6" /><stop offset="1" stopColor="#a3aec4" /></linearGradient>
        <linearGradient id="wa-phone" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#9a6cf0" /><stop offset="1" stopColor="#5b2fb8" /></linearGradient>
        <linearGradient id="wa-ring" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="320"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="wa-glow"><stop stopColor="#8a5ae6" stopOpacity=".75" /><stop offset="1" stopColor="#8a5ae6" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="450" cy="165" rx="430" ry="152" fill="url(#wa-glow)" />
      <g fill="none" stroke="url(#wa-ring)" strokeWidth="2"><circle cx="450" cy="170" r="250" /><circle cx="450" cy="170" r="340" /></g>

      <rect x="272" y="22" width="356" height="236" rx="18" fill="#dfe5f1" />
      <rect x="282" y="32" width="336" height="216" rx="10" fill="url(#wa-screen)" />
      <g stroke="#fff" strokeOpacity=".09" strokeWidth="1.500"><path d="M300 90H600M300 140H600M300 190H600" /></g>
      {candles.map(([x, y, height, rising]) => (
        <g key={x} fill={rising ? up : down} stroke={rising ? up : down} strokeWidth="2.500" strokeLinecap="round">
          <path d={`M${x} ${y - 9}V${y + height + 9}`} /><rect x={x - 6} y={y} width="12" height={height} rx="2.500" stroke="none" />
        </g>
      ))}
      <path d="M222 258H678l-14 20a14 14 0 0 1-11 6H247a14 14 0 0 1-11-6z" fill="url(#wa-base)" />
      <path d="M405 258h90a10 10 0 0 1-10 8h-70a10 10 0 0 1-10-8z" fill="#8794ad" />

      <rect x="606" y="92" width="112" height="204" rx="22" fill="#f4f1fb" />
      <rect x="613" y="99" width="98" height="190" rx="16" fill="url(#wa-phone)" />
      <circle cx="662" cy="152" r="27" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="11" />
      <circle cx="662" cy="152" r="27" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" pathLength="100" strokeDasharray="64 100" transform="rotate(-90 662 152)" />
      <g fill="#fff"><rect x="626" y="202" width="72" height="17" rx="8.500" fillOpacity=".92" /><rect x="626" y="226" width="72" height="17" rx="8.500" fillOpacity=".45" /><rect x="626" y="250" width="72" height="17" rx="8.500" fillOpacity=".45" /></g>

      <circle cx="176" cy="118" r="46" fill="#f0a02c" /><circle cx="176" cy="118" r="36" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2.500" />
      <text x="176" y="136" textAnchor="middle" fontSize="50" fontWeight="700" fill="#fff">₿</text>
      <circle cx="118" cy="226" r="31" fill="#5b6fe0" /><path d="m118 205-13 21 13 8 13-8zM105 231l13 17 13-17-13 8z" fill="#fff" />
      <circle cx="790" cy="92" r="35" fill="#22a39c" /><path d="M777 79h20l7 0-7 7h-27zM770 89h27l7 7h-27zM777 99h27l-7 7h-27z" fill="#fff" />
    </svg>
  );
}
