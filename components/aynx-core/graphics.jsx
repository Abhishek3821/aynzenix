// Full-width picture sections: flat illustrations with no copy. Everything important sits in the
// middle 750 units, so phones can crop the sides.
const icons = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.6-6 8-6s8 2 8 6',
  shield: 'M12 3 20 6v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6ZM8.500 12l2.500 2.500 4.500-5',
  wallet: 'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11M16 14h.01',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  users: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2 20c0-3.500 3-5 7-5s7 1.500 7 5M17 11a3 3 0 1 0-1-5.800M18 15c2.500.300 4 2 4 5',
  file: 'M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h7',
};

const Icon = ({ name, x, y, size = 36, color }) => (
  <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
);

const flow = 'animate-kx-flow [stroke-dasharray:8_59] motion-reduce:animate-none';
const frame = 'mx-auto block w-full max-w-[1280px] max-md:aspect-[4/3]';
const shell = 'px-[clamp(12px,3vw,40px)] py-[clamp(20px,4vw,56px)]';
const art = { viewBox: '0 0 1200 560', preserveAspectRatio: 'xMidYMid slice', role: 'img' };

const Picture = ({ label, className, children }) => (
  <section aria-label={label} className={shell}>
    <svg {...art} aria-label={label} className={`${frame} rounded-[32px] max-md:rounded-[20px] ${className}`}>{children}</svg>
  </section>
);

const orbit = [
  [600, 80, 'user', '#7543d6'], [855, 180, 'shield', '#167a7f'], [855, 380, 'wallet', '#b4631f'],
  [600, 480, 'chart', '#7543d6'], [345, 380, 'users', '#a32e55'], [345, 180, 'file', '#167a7f'],
];

export function Orbit() {
  return (
    <Picture label="AynX Core at the centre, linked to clients, verification, funding, reports, partners and documents." className="bg-(--brand-background)">
      <defs>
        <radialGradient id="core-glow"><stop stopColor="#7543d6" stopOpacity=".75" /><stop offset="1" stopColor="#7543d6" stopOpacity="0" /></radialGradient>
        <linearGradient id="core-hub" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8d5cf0" /><stop offset="1" stopColor="#3f2185" /></linearGradient>
      </defs>
      <circle cx="600" cy="280" r="330" fill="url(#core-glow)" />
      <g fill="none" stroke="#b899f5">
        <circle cx="600" cy="280" r="130" strokeOpacity=".35" />
        <circle cx="600" cy="280" r="200" strokeOpacity=".2" strokeDasharray="3 9" />
        <ellipse cx="600" cy="280" rx="480" ry="250" strokeOpacity=".12" />
        <ellipse cx="600" cy="280" rx="380" ry="190" strokeOpacity=".16" />
      </g>
      {orbit.map(([x, y, name]) => (
        <g key={name}>
          <path d={`M600 280L${x} ${y}`} stroke="#b899f5" strokeOpacity=".3" strokeWidth="2" />
          <path d={`M600 280L${x} ${y}`} stroke="#3acac8" strokeWidth="4" strokeLinecap="round" className={flow} />
        </g>
      ))}
      <rect x="520" y="200" width="160" height="160" rx="46" fill="url(#core-hub)" stroke="#ffffff55" strokeWidth="2" />
      <image href="/images/aynzenixLogo2-BY5WS16M.webp" x="540" y="220" width="120" height="120" />
      {orbit.map(([x, y, name, color]) => (
        <g key={name}>
          <circle cx={x} cy={y} r="56" fill="#ffffff" fillOpacity=".08" />
          <circle cx={x} cy={y} r="42" fill="#fff" />
          <Icon name={name} x={x} y={y} color={color} />
        </g>
      ))}
      {[[250, 100, 7, '#3acac8'], [960, 270, 10, '#b899f5'], [460, 120, 4, '#fff'], [760, 455, 5, '#3acac8'], [210, 320, 5, '#b899f5'], [970, 470, 4, '#fff']].map(([x, y, r, fill]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} opacity=".7" />)}
    </Picture>
  );
}

const sources = [[80, 'user', '#7543d6'], [180, 'file', '#167a7f'], [280, 'wallet', '#b4631f'], [380, 'users', '#a32e55'], [480, 'chart', '#7543d6']];

export function Streams() {
  return (
    <Picture label="Five separate streams of brokerage work flowing into one client record." className="bg-[linear-gradient(120deg,#ece4fc,#e0f4f3)]">
      <defs>
        <linearGradient id="core-ribbon" x1="0" x2="1"><stop stopColor="#7543d6" /><stop offset="1" stopColor="#3acac8" /></linearGradient>
        <filter id="core-soft" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#4a2d8a" floodOpacity=".18" /></filter>
      </defs>
      {/* Nudged left so phones keep the whole picture. */}
      <g transform="translate(-20 0)">
      {sources.map(([y, name, color]) => {
        const d = `M315 ${y}C440 ${y} 450 280 575 280`;
        return (
          <g key={name}>
            <path d={d} fill="none" stroke={color} strokeOpacity=".22" strokeWidth="10" strokeLinecap="round" />
            <path d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" className={flow} />
            <rect x="250" y={y - 36} width="72" height="72" rx="22" fill="#fff" filter="url(#core-soft)" />
            <Icon name={name} x={286} y={y} color={color} size={34} />
          </g>
        );
      })}
      <path d="M600 280H810" stroke="url(#core-ribbon)" strokeWidth="34" strokeLinecap="round" />
      <path d="M600 280H810" stroke="#fff" strokeWidth="4" strokeLinecap="round" className={flow} />
      <circle cx="600" cy="280" r="84" fill="#7543d6" opacity=".14" />
      <circle cx="600" cy="280" r="60" fill="url(#core-ribbon)" filter="url(#core-soft)" />
      <image href="/images/aynzenixLogo2-BY5WS16M.webp" x="555" y="235" width="90" height="90" />
      <circle cx="875" cy="280" r="112" fill="#fff" opacity=".55" />
      <circle cx="875" cy="280" r="96" fill="#fff" filter="url(#core-soft)" />
      <circle cx="875" cy="280" r="74" fill="none" stroke="#eee7fb" strokeWidth="12" />
      <circle cx="875" cy="280" r="74" fill="none" stroke="url(#core-ribbon)" strokeWidth="12" strokeLinecap="round" strokeDasharray="370 465" transform="rotate(-90 875 280)" />
      <Icon name="user" x={875} y={280} color="#7543d6" size={72} />
      <circle cx="946" cy="208" r="26" fill="#20bba8" />
      <path d="m935 208 8 8 14-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Picture>
  );
}

export function Rise() {
  return (
    <Picture label="A rising landscape of columns and curves, showing a brokerage growing over time." className="bg-[linear-gradient(180deg,#2a1760,#0b0c14)]">
      <defs>
        <linearGradient id="core-bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b899f5" /><stop offset="1" stopColor="#7543d6" stopOpacity=".15" /></linearGradient>
        <radialGradient id="core-sun"><stop stopColor="#3acac8" stopOpacity=".6" /><stop offset="1" stopColor="#3acac8" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="860" cy="150" r="220" fill="url(#core-sun)" />
      <circle cx="860" cy="150" r="54" fill="#d8fbfa" />
      <path d="M0 120H1200M0 230H1200M0 340H1200M0 450H1200" stroke="#ffffff10" />
      {[90, 120, 105, 160, 190, 175, 240, 275, 330, 385].map((height, i) => <rect key={height} x={245 + i * 72} y={560 - height} width="46" height={height + 20} rx="23" fill="url(#core-bar)" />)}
      <path d="M0 470C140 440 230 480 360 420S560 420 680 340 860 330 960 240 1100 190 1200 130" fill="none" stroke="#3acac8" strokeWidth="5" strokeLinecap="round" />
      <path d="M0 470C140 440 230 480 360 420S560 420 680 340 860 330 960 240 1100 190 1200 130" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" className={flow} />
      <path d="M0 505C180 470 300 530 480 490S780 520 940 450 1100 470 1200 430V560H0Z" fill="#7543d6" opacity=".45" />
      <path d="M0 540C200 505 360 560 560 525S900 545 1200 495V560H0Z" fill="#0b0c14" opacity=".75" />
      {[[360, 420, 'user'], [680, 340, 'wallet'], [960, 240, 'users']].map(([x, y, name]) => (
        <g key={name}>
          <circle cx={x} cy={y} r="46" fill="#fff" opacity=".16" />
          <circle cx={x} cy={y} r="32" fill="#fff" />
          <Icon name={name} x={x} y={y} color="#7543d6" size={30} />
        </g>
      ))}
    </Picture>
  );
}
