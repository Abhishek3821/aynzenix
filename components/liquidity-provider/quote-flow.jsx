import { Look, Section } from '../sections/kit';

const teal = '#8fe3e0';
const amber = '#ffd98a';
const violet = '#c9a8ff';
const label = 'text-[21px] max-md:text-[29px] font-semibold';
const flow = '[animation:quote-flow_1.1s_linear_infinite] motion-reduce:[animation:none]';

const sources = [
  ['Banks', 'Established market access', 'Trading terms'],
  ['Trading firms', 'Competitive pricing', 'Fill quality'],
  ['Prime brokers', 'Wider market reach', 'Full costs'],
  ['Your client sees', 'The best available quote', 'A price ready to trade'],
];
const providers = [
  { name: 'Banks', y: 30, colour: violet, path: 'M160 90C245 90 225 248 310 248', icon: <path d="M-30 -8 0 -28 30 -8ZM-22 0V20M-7 0V20M7 0V20M22 0V20M-31 29H31" /> },
  { name: 'Trading firms', y: 210, colour: teal, path: 'M160 270H310', icon: <path d="M-24 28V-28H8V28M8 -8H26V28M-33 28H33M-13 -14H-3M-13 0H-3M-13 14H-3" /> },
  { name: 'Prime brokers', y: 390, colour: amber, path: 'M160 450C245 450 225 292 310 292', icon: <path d="M0 -30A30 30 0 1 0 0 30A30 30 0 1 0 0 -30ZM-30 0H30M0 -30C-17 -14 -17 14 0 30M0 -30C17 -14 17 14 0 30" /> },
];

function FlowArt() {
  return (
    <svg className="block h-auto max-h-full w-full" viewBox="0 0 760 556" fill="none" role="img" aria-label="Prices from three providers meet in one place, and the best price reaches your client's phone.">
      <defs>
        <linearGradient id="lp-hub" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a67bff" /><stop offset="1" stopColor="#6536bf" /></linearGradient>
        <linearGradient id="lp-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor={violet} stopOpacity=".5" /><stop offset="1" stopColor={violet} stopOpacity="0" /></linearGradient>
        <radialGradient id="lp-glow"><stop stopColor="#9a66ff" stopOpacity=".55" /><stop offset="1" stopColor="#9a66ff" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="372" cy="270" r="180" fill="url(#lp-glow)" />
      {providers.map(({ name, y, colour, path, icon }) => (
        <g key={name}>
          <path d={path} stroke={colour} strokeOpacity=".25" strokeWidth="16" />
          <path className={flow} d={path} stroke={colour} strokeWidth="5" strokeDasharray="10 12" strokeLinecap="round" />
          <rect x="40" y={y} width="120" height="120" rx="30" fill={colour} />
          <g transform={`translate(100 ${y + 60})`} stroke="#1a1526" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{icon}</g>
          <text className={label} x="100" y={y + 149} textAnchor="middle" fill="#fff">{name}</text>
        </g>
      ))}
      <path d="M434 270H540" stroke="#fff" strokeOpacity=".2" strokeWidth="22" />
      <path className={flow} d="M440 270H536" stroke="#fff" strokeWidth="7" strokeDasharray="10 12" strokeLinecap="round" />
      <rect x="306" y="204" width="132" height="132" rx="38" fill="url(#lp-hub)" stroke="#ffffff66" strokeWidth="2" />
      <path d="M343 271 364 293 403 248" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      

      <rect x="532" y="24" width="208" height="444" rx="38" fill="#0b0c14" stroke="#ffffff59" strokeWidth="3" />
      <rect x="604" y="39" width="64" height="9" rx="4.5" fill="#ffffff40" />
      <circle cx="571" cy="88" r="17" fill="#8f5cf0" />
      <path d="M602 81H690M602 97H658" stroke="#ffffff8c" strokeWidth="8" strokeLinecap="round" />
      <path d="M552 142H720M552 192H720M552 242H720" stroke="#ffffff1f" strokeWidth="2" />
      <path d="M552 236C572 236 574 206 594 210S618 232 636 206S660 176 678 184S702 150 720 142V276H552Z" fill="url(#lp-area)" />
      <path d="M552 236C572 236 574 206 594 210S618 232 636 206S660 176 678 184S702 150 720 142" stroke={violet} strokeWidth="6" strokeLinecap="round" />
      <circle cx="718" cy="143" r="8" fill="#fff" />
      <rect x="552" y="300" width="168" height="62" rx="19" fill={teal} />
      <rect x="552" y="374" width="168" height="62" rx="19" fill={amber} />
      <path d="M636 316v30M624 334l12 12 12-12M636 420v-30M624 402l12-12 12 12" stroke="#16131f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <text className={label} x="636" y="507" textAnchor="middle" fill="#fff">Your client sees</text>
    </svg>
  );
}

/** Prices from several providers meeting in one place on their way to the client. */
export function QuoteFlow() {
  return (
    <Look colours={['#0b0c14', '#f4f1fa', violet, teal, amber, '#f8c9dc']}>
      <Section id="lp-best" tone="dark">
        <div className="mx-auto grid w-full max-w-[1760px] flex-1 content-center items-center gap-[clamp(28px,4.5vw,90px)] lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] max-md:gap-[20px]">
          <div>
            <h2 id="lp-best" className="text-[clamp(36px,min(4.3vw,9svh),84px)] font-bold leading-[1.02] tracking-[-.05em]">Many sources.<br /><span className="text-[#c9a8ff]">A clearer choice.</span></h2>
            <p className="mt-[clamp(12px,2.6svh,28px)] max-w-[30em] text-[clamp(16px,1.25vw,21px)] leading-[1.5] text-[#dcd9ea]">Each provider has its strengths. Bring them together, and your clients get more ways to find a fair price.</p>
            <table className="mt-[clamp(12px,2.8svh,30px)] w-full border-collapse text-left text-[clamp(15px,1.05vw,18px)] leading-[1.3]">
              <thead className="text-[#c9a8ff]"><tr><th scope="col" className="pb-2 pr-3 font-semibold">Where prices come from</th><th scope="col" className="pb-2 pr-3 font-semibold">What it adds</th><th scope="col" className="pb-2 font-semibold">What to check</th></tr></thead>
              <tbody>{sources.map(([source, adds, check], i) => <tr key={source} className={`border-t border-white/20 ${i === 3 ? 'font-semibold text-[#8fe3e0]' : 'text-[#dcd9ea]'}`}><th scope="row" className={`py-[clamp(6px,1.4svh,14px)] pr-3 font-semibold ${i === 3 ? '' : 'text-white'}`}>{source}</th><td className="pr-3">{adds}</td><td>{check}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="flex items-center justify-center rounded-[28px] border border-[#e2e5f02e] bg-[linear-gradient(115deg,#1b2029,#262c42_55%,#3b3166)] p-[clamp(12px,2.6svh,32px)] lg:h-[clamp(420px,70svh,760px)] max-md:rounded-[22px]"><FlowArt /></div>
        </div>
      </Section>
    </Look>
  );
}
