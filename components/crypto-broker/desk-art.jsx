// Candles on the phone: [x, top, height, rising].
const candles = [[0, 74, 30, 1], [19, 60, 34, 1], [38, 56, 22, 0], [57, 64, 28, 0], [76, 44, 40, 1], [95, 30, 32, 1], [114, 28, 20, 0], [133, 8, 38, 1]];
// Client rows on the team's screen: [avatar colour, name width, margin used, status colour].
const clients = [['#b899f5', 92, 112, '#4fe0c0'], ['#4fe0c0', 74, 64, '#4fe0c0'], ['#ffcf70', 104, 138, '#ffcf70'], ['#8fa8ff', 82, 88, '#4fe0c0']];
const up = '#4fe0c0', down = '#ff8fb3';

/** The client's phone in front of the screen the broker's team works on. */
export default function DeskArt() {
  return (
    <svg viewBox="0 0 820 580" className="absolute inset-0 h-full w-full" role="img" aria-label="A client's trading app on a phone, in front of the broker's screen with client accounts and checks.">
      <defs>
        <linearGradient id="da-window" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#1d3a42" /><stop offset="1" stopColor="#10212b" /></linearGradient>
        <linearGradient id="da-phone" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#33224f" /><stop offset="1" stopColor="#170f29" /></linearGradient>
        <linearGradient id="da-frame" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#f3ecff" /><stop offset=".5" stopColor="#a98ae0" /><stop offset="1" stopColor="#5d3fa0" /></linearGradient>
        <linearGradient id="da-area" x1="0" x2="0" y1="0" y2="1"><stop stopColor={up} stopOpacity=".45" /><stop offset="1" stopColor={up} stopOpacity="0" /></linearGradient>
        <linearGradient id="da-gold" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ffd88a" /><stop offset="1" stopColor="#e08f1f" /></linearGradient>
        <linearGradient id="da-violet" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#c3a6ff" /><stop offset="1" stopColor="#6a3fd0" /></linearGradient>
        <filter id="da-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="22" floodColor="#05030c" floodOpacity=".6" /></filter>
        <filter id="da-coin" x="-60%" y="-60%" width="220%" height="240%"><feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#05030c" floodOpacity=".5" /></filter>
      </defs>

      {/* The team's screen */}
      <g filter="url(#da-shadow)"><rect x="212" y="54" width="572" height="430" rx="26" fill="url(#da-window)" stroke="#7fe0dd" strokeOpacity=".4" strokeWidth="1.5" /></g>
      <path d="M212 102H784" stroke="#fff" strokeOpacity=".1" />
      <g fill="#fff" fillOpacity=".3"><circle cx="240" cy="78" r="6" /><circle cx="260" cy="78" r="6" /><circle cx="280" cy="78" r="6" /></g>
      <rect x="604" y="67" width="156" height="22" rx="11" fill="#fff" fillOpacity=".09" />

      <rect x="372" y="124" width="236" height="132" rx="16" fill="#fff" fillOpacity=".06" />
      <path d="M390 226c26-6 34-32 58-32s30 18 54 14 34-52 88-58v88H390z" fill="url(#da-area)" />
      <path d="M390 226c26-6 34-32 58-32s30 18 54 14 34-52 88-58" fill="none" stroke={up} strokeWidth="4" strokeLinecap="round" />
      <circle cx="590" cy="150" r="7" fill="#fff" stroke={up} strokeWidth="4" />
      <rect x="624" y="124" width="136" height="132" rx="16" fill="#fff" fillOpacity=".06" />
      <g fill="none" strokeWidth="15" transform="rotate(-90 692 190)"><circle cx="692" cy="190" r="38" stroke="#fff" strokeOpacity=".12" /><circle cx="692" cy="190" r="38" stroke="#b899f5" strokeLinecap="round" pathLength="100" strokeDasharray="42 100" /><circle cx="692" cy="190" r="38" stroke={up} strokeLinecap="round" pathLength="100" strokeDasharray="26 100" strokeDashoffset="-52" /></g>

      {clients.map(([colour, name, margin, status], i) => (
        <g key={colour} transform={`translate(372 ${272 + i * 49})`}>
          <rect width="388" height="41" rx="12" fill="#fff" fillOpacity={i === 1 ? '.13' : '.055'} />
          <circle cx="24" cy="20.500" r="13" fill={colour} /><g fill="#10212b"><circle cx="24" cy="16.500" r="4.500" /><path d="M15.500 28a8.500 6.500 0 0 1 17 0z" /></g>
          <rect x="48" y="16" width={name} height="9" rx="4.500" fill="#fff" fillOpacity=".75" />
          <rect x="176" y="17" width="150" height="7" rx="3.500" fill="#fff" fillOpacity=".13" /><rect x="176" y="17" width={margin} height="7" rx="3.500" fill={colour} />
          <circle cx="361" cy="20.500" r="12" fill={status} fillOpacity=".2" />
          <path d={status === up ? 'm355.500 20.500 4 4 7.500-8' : 'M361 14v7.500M361 26.200v.1'} fill="none" stroke={status} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}

      {/* The client's phone */}
      <g filter="url(#da-shadow)"><rect x="84" y="28" width="250" height="522" rx="44" fill="url(#da-frame)" /></g>
      <rect x="92" y="36" width="234" height="506" rx="37" fill="url(#da-phone)" />
      <rect x="174" y="49" width="70" height="17" rx="8.500" fill="#07050d" />
      <circle cx="134" cy="106" r="20" fill="url(#da-gold)" /><text x="134" y="115" textAnchor="middle" fontSize="25" fontWeight="700" fill="#fff" aria-hidden="true">₿</text>
      <rect x="166" y="93" width="78" height="10" rx="5" fill="#fff" fillOpacity=".9" /><rect x="166" y="111" width="50" height="8" rx="4" fill="#fff" fillOpacity=".35" />
      <path d="M272 114l11-14 8 7 11-14" fill="none" stroke={up} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="108" y="144" width="202" height="172" rx="20" fill="#fff" fillOpacity=".06" />
      <path d="M124 188H294M124 230H294M124 272H294" stroke="#fff" strokeOpacity=".09" strokeWidth="1.500" />
      <g transform="translate(142 172)">
        {candles.map(([x, y, height, rising]) => (
          <g key={x} fill={rising ? up : down} stroke={rising ? up : down} strokeWidth="2.500" strokeLinecap="round"><path d={`M${x} ${y - 8}V${y + height + 8}`} /><rect x={x - 5.5} y={y} width="11" height={height} rx="2.500" stroke="none" /></g>
        ))}
      </g>
      <g><rect x="124" y="330" width="46" height="24" rx="12" fill="#b899f5" /><g fill="#fff" fillOpacity=".12"><rect x="178" y="330" width="52" height="24" rx="12" /><rect x="238" y="330" width="56" height="24" rx="12" /></g></g>
      {[['url(#da-violet)', 70, up], ['#4d8dff', 54, down]].map(([coin, width, move], i) => (
        <g key={coin} transform={`translate(108 ${368 + i * 47})`}><rect width="202" height="40" rx="13" fill="#fff" fillOpacity=".06" /><circle cx="24" cy="20" r="12" fill={coin} /><path d="m24 12.500 6 7.500-6 7.500-6-7.500z" fill="#fff" fillOpacity=".9" /><rect x="46" y="15.500" width={width} height="9" rx="4.500" fill="#fff" fillOpacity=".7" /><path d={i ? 'm158 15 9 8 6-4 12 8' : 'm158 27 9-8 6 4 12-10'} fill="none" stroke={move} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
      ))}
      <rect x="108" y="470" width="97" height="44" rx="15" fill={up} /><path d="M156.500 502v-19m-8 8 8-8 8 8" fill="none" stroke="#0c2b27" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="213" y="470" width="97" height="44" rx="15" fill={down} /><path d="M261.500 482v19m-8-8 8 8 8-8" fill="none" stroke="#3b1022" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* Coins around the desk */}
      <g filter="url(#da-coin)"><circle cx="752" cy="500" r="46" fill="url(#da-gold)" /></g><circle cx="752" cy="500" r="36" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2.500" /><text x="752" y="517" textAnchor="middle" fontSize="48" fontWeight="700" fill="#fff" aria-hidden="true">₿</text>
      <g filter="url(#da-coin)"><circle cx="50" cy="416" r="32" fill="url(#da-violet)" /></g><path d="m50 395-13 21 13 8 13-8zM37 421l13 17 13-17-13 8z" fill="#fff" />
    </svg>
  );
}
