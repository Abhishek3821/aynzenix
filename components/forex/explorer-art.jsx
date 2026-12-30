const ink = '#241a38', violet = '#7543d6', teal = '#129a94', rose = '#d4588f', gold = '#e9a23b', line = '#e6e0f2';
const frame = { viewBox: '0 0 800 500', className: 'absolute inset-0 h-full w-full', role: 'img' };
const stroke = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };

/** Soft shadow under the white cards. Each drawing needs its own id. */
const Shadow = ({ id }) => <defs><filter id={id} x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#1a0f33" floodOpacity=".3" /></filter></defs>;
const Coin = ({ x, y, r = 17, fill, sign }) => <g><circle cx={x} cy={y} r={r} fill={fill} stroke="#fff" strokeWidth="3" /><text x={x} y={y + r * .38} textAnchor="middle" fontSize={r * 1.12} fontWeight="700" fill="#fff" aria-hidden="true">{sign}</text></g>;
const Person = ({ x, y, fill }) => <g><circle cx={x} cy={y} r="15" fill={fill} /><g fill="#fff"><circle cx={x} cy={y - 4.5} r="5" /><path d={`M${x - 9} ${y + 9}a9 7.500 0 0 1 18 0z`} /></g></g>;

// Currency pairs in the client's list: [first coin, second coin, line, rising].
const pairs = [[violet, '€', teal, '$', 'm0 20 14-9 12 5 18-15', 1], [rose, '£', teal, '$', 'm0 4 14 8 12-4 18 12', 0], [teal, '$', gold, '¥', 'm0 18 12-6 14 3 18-14', 1], [violet, '€', rose, '£', 'm0 14 14-8 12 7 18-9', 1]];
const candles = [[0, 118, 44, 1], [27, 98, 44, 1], [54, 92, 32, 0], [81, 104, 38, 0], [108, 82, 50, 1], [135, 62, 42, 1], [162, 60, 28, 0], [189, 68, 34, 0], [216, 42, 50, 1], [243, 20, 40, 1]];

export function TradingArt() {
  return (
    <svg {...frame} aria-label="A laptop showing currency pairs and a price chart, with the same chart on a phone.">
      <Shadow id="xa-trade" />
      <g filter="url(#xa-trade)"><rect x="92" y="48" width="588" height="358" rx="22" fill={ink} /><path d="M40 406H732l-18 26a18 18 0 0 1-15 8H73a18 18 0 0 1-15-8z" fill="#efeaf8" /></g>
      <path d="M326 406h120a12 12 0 0 1-12 10h-96a12 12 0 0 1-12-10z" fill="#c9bfe0" />
      <rect x="104" y="60" width="564" height="334" rx="12" fill="#fff" />
      <path d="M104 72a12 12 0 0 1 12-12h540a12 12 0 0 1 12 12v32H104z" fill="#f4f0fb" />
      <path d="m132 70 13 23h-26z" fill={violet} /><rect x="154" y="77" width="74" height="10" rx="5" fill={ink} /><rect x="566" y="74" width="80" height="16" rx="8" fill={line} />
      {pairs.map(([a, first, b, second, path, rising], i) => (
        <g key={first + second} transform={`translate(116 ${116 + i * 67})`}>
          <rect width="176" height="58" rx="14" fill={i ? '#fff' : '#efe7fc'} stroke={i ? line : violet} strokeWidth="2" />
          <Coin x={58} y={29} fill={b} sign={second} /><Coin x={29} y={29} fill={a} sign={first} />
          <path d={path} transform="translate(108 18)" {...stroke} stroke={rising ? teal : rose} strokeWidth="4" />
        </g>
      ))}
      <path d="M312 160H648M312 220H648M312 280H648" stroke={line} strokeWidth="2" />
      <g transform="translate(330 126)">
        {candles.map(([x, y, height, rising]) => <g key={x} fill={rising ? teal : rose} stroke={rising ? teal : rose} strokeWidth="3" strokeLinecap="round"><path d={`M${x} ${y - 11}V${y + height + 11}`} /><rect x={x - 8} y={y} width="16" height={height} rx="3.500" stroke="none" /></g>)}
      </g>
      <rect x="312" y="334" width="104" height="44" rx="14" fill={teal} /><path d="M364 366v-20m-8 8 8-8 8 8" {...stroke} stroke="#fff" strokeWidth="4" />
      <rect x="426" y="334" width="104" height="44" rx="14" fill={rose} /><path d="M478 346v20m-8-8 8 8 8-8" {...stroke} stroke="#fff" strokeWidth="4" />
      <g filter="url(#xa-trade)"><rect x="604" y="176" width="150" height="288" rx="28" fill={ink} /></g>
      <rect x="613" y="185" width="132" height="270" rx="21" fill="#fff" /><rect x="656" y="194" width="46" height="11" rx="5.500" fill={ink} />
      <Coin x={666} y={236} r={18} fill={teal} sign="$" /><Coin x={636} y={236} r={18} fill={violet} sign="€" /><rect x="696" y="231" width="36" height="10" rx="5" fill={line} />
      <path d="M624 348c16-4 20-30 36-28s18 16 32 4 16-46 42-52v92H624z" fill="#e7f6f4" /><path d="M624 348c16-4 20-30 36-28s18 16 32 4 16-46 42-52" {...stroke} stroke={teal} strokeWidth="5" />
      <rect x="624" y="388" width="110" height="22" rx="11" fill={violet} /><rect x="624" y="418" width="110" height="22" rx="11" fill={line} />
    </svg>
  );
}

const icons = {
  person: <><circle cx="0" cy="-6" r="6" /><path d="M-11 12a11 9 0 0 1 22 0" /></>,
  file: <path d="M-9-12H4l6 6v18H-9zM-3 0h7M-3 6h7" />,
  wallet: <path d="M-12-8H10v18H-12zM10-2H3v6h7" />,
  bank: <path d="M-13-4 0-12l13 8zM-9-1v9M0-1v9M9-1v9M-13 12h26" />,
  chart: <path d="M-12 10V2M-4 10v-14M4 10V-1M12 10v-20" />,
  shield: <path d="M0-13 11-8v8c0 7-5 11-11 13C-6 11-11 7-11 0v-8zM-5 0l4 4 7-8" />,
  mail: <path d="M-13-9h26V9h-26zM-13-9 0 2 13-9" />,
};
const Icon = ({ name, x, y, colour, scale = 1 }) => <g transform={`translate(${x} ${y}) scale(${scale})`} {...stroke} stroke={colour} strokeWidth="2.800">{icons[name]}</g>;

// The team's board: each column is a kind of daily work. Cards are [avatar colour, name width, done].
const columns = [
  ['person', violet, [[violet, 78, 1], [gold, 62, 1], [rose, 84, 0]]],
  ['file', teal, [[teal, 66, 1], [violet, 86, 0]]],
  ['wallet', rose, [[gold, 82, 1], [teal, 58, 1], [violet, 72, 0]]],
];

export function OfficeArt() {
  return (
    <svg {...frame} aria-label="A team board with client accounts, documents and payment requests, most of them ticked off.">
      <Shadow id="xa-office" />
      <g filter="url(#xa-office)"><rect x="52" y="40" width="696" height="420" rx="26" fill="#f6f4fb" /></g>
      <path d="M52 66a26 26 0 0 1 26-26h644a26 26 0 0 1 26 26v30H52z" fill={ink} />
      <path d="m92 54 14 25H78z" fill="#b899f5" /><rect x="118" y="63" width="84" height="11" rx="5.500" fill="#fff" /><g><Person x={660} y={68} fill={violet} /><Person x={684} y={68} fill={rose} /><Person x={708} y={68} fill={teal} /></g>
      {columns.map(([icon, colour, cards], i) => (
        <g key={icon} transform={`translate(${76 + i * 220} 116)`}>
          <rect width="208" height="322" rx="20" fill="#e9e4f4" />
          <rect x="12" y="12" width="184" height="46" rx="14" fill={colour} /><Icon name={icon} x={38} y={35} colour="#fff" scale={.95} /><rect x="62" y="30" width="76" height="10" rx="5" fill="#fff" />
          {cards.map(([avatar, width, done], n) => (
            <g key={avatar} transform={`translate(12 ${70 + n * 81})`}>
              <rect width="184" height="72" rx="14" fill="#fff" stroke={done ? '#fff' : colour} strokeWidth="2.500" />
              <Person x={29} y={28} fill={avatar} /><rect x="54" y="18" width={width} height="9" rx="4.500" fill={ink} /><rect x="54" y="33" width={width * .65} height="7" rx="3.500" fill="#cfc6e0" />
              <rect x="14" y="54" width="118" height="7" rx="3.500" fill={line} /><rect x="14" y="54" width={done ? 118 : 58} height="7" rx="3.500" fill={done ? teal : gold} />
              <circle cx="160" cy="50" r="12" fill={done ? teal : '#fdeccd'} /><path d={done ? 'm154.500 50 4 4 7.500-8' : 'M160 44v6l4 3'} {...stroke} stroke={done ? '#fff' : '#b06f0c'} strokeWidth="2.800" />
            </g>
          ))}
          {cards.length < 3 && <rect x="13" y="233" width="182" height="70" rx="14" fill="none" stroke="#bdb1d6" strokeWidth="2.500" strokeDasharray="8 8" />}
        </g>
      ))}
    </svg>
  );
}

// Services around the brokerage: [icon, x, y, colour, route to the centre].
const services = [
  ['wallet', 132, 104, violet, 'M132 104H290V210H400'], ['bank', 132, 250, teal, 'M132 250H400'], ['mail', 132, 396, gold, 'M132 396H290V290H400'],
  ['shield', 668, 104, teal, 'M668 104H510V210H400'], ['chart', 668, 250, rose, 'M668 250H400'], ['person', 668, 396, violet, 'M668 396H510V290H400'],
];

export function LinksArt() {
  return (
    <svg {...frame} aria-label="Payment, banking, message, identity, data and client services all connected to one brokerage.">
      <Shadow id="xa-links" />
      {services.map(([icon, , , , path]) => <g key={icon} {...stroke}><path d={path} stroke="#fff" strokeOpacity=".28" strokeWidth="18" /><path d={path} stroke="#fff" strokeWidth="4" strokeDasharray="2 13" /></g>)}
      {services.map(([icon, x, y, colour]) => (
        <g key={icon}>
          <g filter="url(#xa-links)"><rect x={x - 74} y={y - 50} width="148" height="100" rx="24" fill="#fff" /></g>
          <circle cx={x} cy={y - 10} r="27" fill={colour} /><Icon name={icon} x={x} y={y - 10} colour="#fff" scale={1.050} />
          <rect x={x - 32} y={y + 27} width="64" height="9" rx="4.500" fill={line} />
          <g><circle cx={x < 400 ? x + 74 : x - 74} cy={y} r="13" fill={teal} stroke="#fff" strokeWidth="3" /><path d={`m${(x < 400 ? x + 74 : x - 74) - 5} ${y} 3.500 3.500 6.500-7`} {...stroke} stroke="#fff" strokeWidth="2.600" /></g>
        </g>
      ))}
      <g filter="url(#xa-links)"><rect x="306" y="156" width="188" height="188" rx="44" fill={ink} /></g>
      <rect x="318" y="168" width="164" height="164" rx="34" fill="none" stroke="#b899f5" strokeOpacity=".6" strokeWidth="2" />
      <image href="/images/aynzenixLogo2-BY5WS16M.webp" x="330" y="180" width="140" height="140" />
    </svg>
  );
}
