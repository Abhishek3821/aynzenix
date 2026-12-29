import { Look, Section } from '../sections/kit';

const art = 'block w-full min-h-0 flex-1 max-lg:h-[clamp(158px,24svh,300px)] max-md:h-[158px] max-lg:flex-none';
const steps = [
  { x: 40, y: 168, water: '#c9b3ff', ball: '#7543d6' },
  { x: 235, y: 118, water: '#a5e9e6', ball: '#147d7b' },
  { x: 430, y: 68, water: '#ffe0a3', ball: '#a35c00' },
];

/** The order is split between three small pools, each one a step higher. */
function ThinArt() {
  return (
    <svg className={art} viewBox="0 0 640 310" fill="none" role="img" aria-label="A large order split into parts across three small pools, each a step higher than the last.">
      {steps.map(({ x, y, water, ball }) => (
        <g key={x}>
          <path d={`M${x - 10} ${y + 112}H${x + 180}V310H${x - 10}Z`} fill="#e7e0f3" />
          <path d={`M${x + 4} ${y + 42}Q${x + 45} ${y + 30} ${x + 85} ${y + 42}T${x + 166} ${y + 42}V${y + 88}Q${x + 166} ${y + 108} ${x + 146} ${y + 108}H${x + 24}Q${x + 4} ${y + 108} ${x + 4} ${y + 88}Z`} fill={water} />
          <circle cx={x + 85} cy={y + 60} r="41" fill={ball} />
          
          <path d={`M${x + 2} ${y + 14}V${y + 88}Q${x + 2} ${y + 110} ${x + 24} ${y + 110}H${x + 146}Q${x + 168} ${y + 110} ${x + 168} ${y + 88}V${y + 14}`} stroke="#33244a" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <g stroke="#5b4b67" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M130 172C150 112 235 72 292 118M325 122C345 62 430 22 487 68" strokeDasharray="10 12" className="[animation:quote-flow_1.4s_linear_infinite] motion-reduce:[animation:none]" />
        <path d="M274 119 294 121 294 101M469 69 489 71 489 51" />
      </g>
    </svg>
  );
}

/** One deep pool with room for the whole order. */
function DeepArt() {
  return (
    <svg className={art} viewBox="0 0 640 310" fill="none" role="img" aria-label="One deep pool that holds the whole order in a single place.">
      <defs>
        <linearGradient id="lp-water" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#8fe3e0" /><stop offset="1" stopColor="#4a7fd0" /></linearGradient>
        <radialGradient id="lp-order-ball" cx=".35" cy=".28" r=".85"><stop stopColor="#c9a8ff" /><stop offset="1" stopColor="#6536bf" /></radialGradient>
      </defs>
      <path d="M44 64Q113 44 182 64T320 64T458 64T596 64V252Q596 290 558 290H82Q44 290 44 252Z" fill="url(#lp-water)" />
      <path d="M70 100Q132 84 194 100T318 100T442 100T570 100" stroke="#fff" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
      <g fill="#fff" fillOpacity=".38"><circle cx="150" cy="212" r="13" /><circle cx="184" cy="168" r="8" /><circle cx="118" cy="164" r="6" /><circle cx="488" cy="222" r="10" /><circle cx="520" cy="174" r="15" /><circle cx="462" cy="164" r="6" /></g>
      <circle cx="320" cy="184" r="86" fill="url(#lp-order-ball)" />
      
      <path d="M42 24V252Q42 292 82 292H558Q598 292 598 252V24" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const fills = [
  ['Filled first', 'The closest available price is used while enough volume remains.', '#7543d6'],
  ['Then deeper', 'Any unfilled amount moves to the next available level.', '#147d7b'],
  ['Until complete', 'The order draws on further prices as the market allows.', '#a35c00'],
];

function Panel({ title, text, steps, dark, children }) {
  return (
    <article className={`flex min-w-0 flex-col gap-[clamp(10px,2.4svh,28px)] rounded-[28px] border p-[clamp(16px,2vw,38px)] max-md:rounded-[22px] ${dark ? 'border-transparent bg-[linear-gradient(135deg,#1c1530,#3c2a6b)] text-white' : 'border-[#5c397a24] bg-white text-[#241730]'}`}>
      {children}
      <div>
        <h3 className="text-[clamp(21px,min(2vw,4svh),36px)] font-bold leading-[1.15] tracking-[-.035em]">{title}</h3>
        {text && <p className={`mt-[clamp(4px,1svh,10px)] max-w-[34em] text-[clamp(16px,1.2vw,20px)] leading-[1.45] ${dark ? 'text-[#e2daf0]' : 'text-[#5b4b67]'}`}>{text}</p>}
        {steps && <dl className="mt-[clamp(6px,1.4svh,14px)] grid grid-cols-3 gap-[clamp(10px,1.2vw,22px)] max-md:grid-cols-1 max-md:gap-1.5">{steps.map(([name, line, colour]) => <div key={name}><dt className="text-[clamp(16px,1.15vw,20px)] font-bold" style={{ color: colour }}>{name}</dt><dd className="text-[15px] leading-[1.35] text-[#55485f] min-[100rem]:text-[17px]">{line}</dd></div>)}</dl>}
      </div>
    </article>
  );
}

/** Why depth matters for a large order: small pools against one deep pool. */
export function OrderDepth() {
  return (
    <Look colours={['#0b0c14', '#f4f1fa', '#c9b3ff', '#8fe3e0', '#ffd98a', '#f8c9dc']}>
      <Section id="lp-order" tone="light">
        <div className="mx-auto flex w-full max-w-[1760px] flex-1 flex-col justify-center gap-[clamp(14px,3.2svh,40px)]">
          <h2 id="lp-order" className="text-center text-[clamp(30px,min(3.9vw,8svh),76px)] font-bold leading-[1.05] tracking-[-.05em] text-balance text-[#241730]">Can your book take a big trade?</h2>
          <div className="grid gap-[clamp(12px,1.4vw,26px)] lg:h-[clamp(430px,67svh,760px)] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)]">
            <Panel title="A large order arrives" steps={fills}><ThinArt /></Panel>
            <Panel dark title="What the client feels: the final price" text="Deeper liquidity can help large orders stay closer to the quoted price, though market conditions still matter."><DeepArt /></Panel>
          </div>
        </div>
      </Section>
    </Look>
  );
}
