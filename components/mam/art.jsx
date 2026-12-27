// Drawings for the MAM page. One idea runs through all of them: a sphere is an account, and its size is its own.
const tones = {
  violet: ['#f1e9ff', '#a87ff0', '#4a2297'],
  cyan: ['#e4fffd', '#3acac8', '#0d5f66'],
  pink: ['#ffeaf1', '#dc7d9e', '#7c2b4c'],
  pearl: ['#ffffff', '#d9cff0', '#7f6ca8'],
};

/** Shared gradients. Render once per page, before any drawing. */
export function ArtDefs() {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <defs>
        {Object.entries(tones).map(([name, [light, mid, deep]]) => (
          <radialGradient key={name} id={`mam-${name}`} cx=".5" cy=".5" r=".62" fx=".32" fy=".26">
            <stop stopColor={light} /><stop offset=".42" stopColor={mid} /><stop offset="1" stopColor={deep} />
          </radialGradient>
        ))}
        <linearGradient id="mam-glass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" stopOpacity=".55" /><stop offset=".45" stopColor="#ffffff" stopOpacity=".08" /><stop offset="1" stopColor="#ffffff" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id="mam-plate" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#4a2297" /><stop offset=".5" stopColor="#9a6cf0" /><stop offset="1" stopColor="#4a2297" />
        </linearGradient>
        <linearGradient id="mam-shield" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d9c6ff" /><stop offset=".45" stopColor="#7543d6" /><stop offset="1" stopColor="#2b1263" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const Sphere = ({ x, y, r, tone = 'violet', shadow = true }) => (
  <>
    {shadow && <ellipse cx={x} cy={y + r * 1.08} rx={r * .85} ry={r * .16} fill="#0b0c14" opacity=".35" />}
    <circle cx={x} cy={y} r={r} fill={`url(#mam-${tone})`} />
  </>
);
export const Plate = ({ x, y, rx, h = 12 }) => (
  <>
    <path d={`M${x - rx} ${y}v${h}a${rx} ${rx * .2} 0 0 0 ${rx * 2} 0v${-h}z`} fill="url(#mam-plate)" />
    <ellipse cx={x} cy={y} rx={rx} ry={rx * .2} fill="#b899f5" />
  </>
);
const Dome = ({ x, y, r, h }) => (
  <path d={`M${x - r} ${y}v${-h}a${r} ${r} 0 0 1 ${r * 2} 0v${h}a${r} ${r * .2} 0 0 1 ${-r * 2} 0z`} fill="url(#mam-glass)" stroke="#ffffff" strokeOpacity=".7" strokeWidth="2" />
);
const art = { fill: 'none', 'aria-hidden': true };

// A hanging mobile: one line holds every account in balance, whatever its size.
const Rod = ({ d }) => <path d={d} stroke="url(#mam-rod)" strokeWidth="7" strokeLinecap="round" />;
const Wire = ({ d }) => <path d={d} stroke="#e6dbff" strokeOpacity=".75" strokeWidth="2" />;
export function MobileArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 640 600" {...art}>
      <defs>
        <linearGradient id="mam-rod" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="600" y2="0">
          <stop stopColor="#8f5cec" /><stop offset=".5" stopColor="#ffffff" /><stop offset="1" stopColor="#3acac8" />
        </linearGradient>
      </defs>
      <Wire d="M330 0V92M130 128V200M520 122V218M420 254V300M600 246V300M250 392V438M494 386V420M340 92V350" />
      <Rod d="M130 128Q330 56 520 122" /><Rod d="M420 254Q510 196 600 246" /><Rod d="M250 392Q370 312 494 386" />
      <Sphere x={130} y={286} r={90} shadow={false} />
      <Sphere x={420} y={336} r={46} tone="pink" shadow={false} />
      <Sphere x={600} y={328} r={32} tone="pearl" shadow={false} />
      <Sphere x={250} y={498} r={62} tone="cyan" shadow={false} />
      <Sphere x={494} y={506} r={88} tone="pearl" shadow={false} />
      <Sphere x={330} y={92} r={15} shadow={false} />
    </svg>
  );
}

// Method drawings share one 240 x 200 canvas.
export const methodArt = {
  balance: <><path d="M120 126 150 178H90z" fill="url(#mam-shield)" /><path d="M22 140 218 104" stroke="#b899f5" strokeWidth="9" strokeLinecap="round" /><Sphere x={58} y={87} r={43} shadow={false} /><Sphere x={190} y={86} r={21} tone="cyan" shadow={false} /></>,
  equity: <><Plate x={120} y={170} rx={66} /><circle cx="120" cy="92" r="74" fill="url(#mam-glass)" /><path d="M47 104C72 82 96 84 120 102S170 122 193 96A74 74 0 0 1 47 104Z" fill="url(#mam-cyan)" /><circle cx="120" cy="92" r="74" stroke="#fff" strokeOpacity=".6" strokeWidth="2" /></>,
  equal: <><Plate x={120} y={148} rx={112} /><Sphere x={48} y={114} r={32} /><Sphere x={192} y={114} r={32} tone="pink" /><Sphere x={120} y={118} r={32} tone="cyan" /></>,
  custom: <><Plate x={52} y={166} rx={46} h={10} /><Sphere x={52} y={124} r={40} /><Plate x={140} y={96} rx={36} h={10} /><Sphere x={140} y={66} r={27} tone="pink" /><Plate x={204} y={152} rx={30} h={10} /><Sphere x={204} y={132} r={18} tone="cyan" /></>,
};

export function ControlArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 520 480" {...art}>
      <ellipse cx="260" cy="250" rx="246" ry="84" stroke="#b899f5" strokeOpacity=".45" strokeWidth="2" transform="rotate(-18 260 250)" />
      <ellipse cx="260" cy="250" rx="246" ry="84" stroke="#3acac8" strokeOpacity=".4" strokeWidth="2" transform="rotate(20 260 250)" />
      <path d="M260 52 408 104V232C408 330 344 394 260 432 176 394 112 330 112 232V104Z" fill="url(#mam-shield)" />
      <path d="M260 84 380 126V232C380 312 328 364 260 398 192 364 140 312 140 232V126Z" fill="#150c2c" fillOpacity=".5" stroke="#e6dbff" strokeOpacity=".5" strokeWidth="2" />
      <path d="M260 232 286 312H234Z" fill="url(#mam-pearl)" /><Sphere x={260} y={210} r={42} tone="pearl" shadow={false} />
      <Sphere x={36} y={330} r={30} tone="cyan" shadow={false} /><Sphere x={484} y={164} r={36} tone="pink" shadow={false} /><Sphere x={472} y={352} r={22} shadow={false} /><Sphere x={52} y={150} r={18} tone="pearl" shadow={false} />
    </svg>
  );
}

export function SeparateArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 560 280" {...art}>
      {[[100, 44, 'pearl'], [280, 58, 'cyan'], [460, 34, 'pink']].map(([x, r, tone]) => <g key={x}><Plate x={x} y={214} rx={80} /><Sphere x={x} y={212 - r} r={r} tone={tone} /><Dome x={x} y={210} r={74} h={110} /></g>)}
    </svg>
  );
}

export function PooledArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 560 280" {...art}>
      <Plate x={280} y={214} rx={236} />
      <Sphere x={176} y={164} r={46} /><Sphere x={384} y={170} r={40} tone="pink" /><Sphere x={280} y={158} r={58} tone="cyan" />
      <path d="M58 206V166C58 66 158 22 280 22S502 66 502 166V206C502 262 58 262 58 206Z" fill="url(#mam-glass)" stroke="#7543d6" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  );
}

export function AccountArt({ r, tone, className }) {
  return (
    <svg className={className} viewBox="0 0 300 220" {...art}>
      <Plate x={150} y={176} rx={104} h={18} />
      <Sphere x={150} y={174 - r} r={r} tone={tone} />
    </svg>
  );
}
