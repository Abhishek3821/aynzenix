import { inner, lead, Look, name, Section, small } from '../kit';

const notes = [['Bid', 'What your client gets when selling.'], ['Ask', 'What your client pays when buying.'], ['Pip', 'The small step traders count moves in.'], ['Spread', 'The gap between the two, and a cost to know.']];

// The two prices move together, one pip per step. Each step is [x, pips moved]; y is the middle of the gap.
const wide = {
  view: '0 0 1500 520', pip: 55, half: 55, line: 9, font: 40, radius: 14,
  from: [134, 366], to: [1360, 146], coin: 128,
  steps: [[350, 1], [470, -1], [580, 1], [700, 1], [960, 1], [1040, -1], [1110, 1], [1180, 1]],
  labels: { Ask: [830, 180], Spread: [830, 275], Bid: [830, 362], Pip: [654, 234, 'end'] },
  mark: 'M690 205H664M677 205V256',
};
const narrow = {
  view: '0 82 350 272', pip: 70, half: 52, line: 5, font: 19, radius: 8,
  from: [60, 285], to: [286, 145], coin: 56,
  steps: [[128, 1], [232, 1]],
  labels: { Ask: [178, 151], Spread: [180, 221], Bid: [180, 291], Pip: [264, 247, 'start'] },
  mark: 'M241 267H262M251 206V267',
};

/** A stepped price line with rounded corners, `shift` units below the middle of the gap. */
function trace({ from, to, steps, pip, radius: r }, shift) {
  let y = from[1] + shift;
  let d = `M${from[0]} ${y}`;
  for (const [x, move] of steps) {
    const next = y - move * pip;
    d += `H${x - r}Q${x} ${y} ${x} ${y - move * r}V${next + move * r}Q${x} ${next} ${x + r} ${next}`;
    y = next;
  }
  return `${d}H${to[0]}`;
}

function Coin({ at: [x, y], r, fill, sign }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(-10)`}>
      <circle cx={r * 0.05} cy={r * 0.09} r={r} fill="var(--brand-ink)" />
      <circle r={r} fill={fill} stroke="var(--brand-ink)" strokeWidth={r * 0.06} />
      <circle r={r * 0.78} fill="none" stroke="var(--brand-ink)" strokeWidth={r * 0.035} strokeDasharray={`${r * 0.035} ${r * 0.09}`} />
      <text y={r * 0.37} textAnchor="middle" fontSize={r * 1.05} fontWeight="700" fill="var(--brand-ink)">{sign}</text>
    </g>
  );
}

/** The ask and bid lines run from the euro to the dollar, with the spread filled in between them. */
function Spread({ className, ...chart }) {
  const { view, half, line, font, from, to, coin, labels, mark } = chart;
  const ask = trace(chart, -half);
  const bid = trace(chart, half);
  return (
    <svg viewBox={view} className={className} role="img" aria-label="Ask and bid prices moving together in steps of one pip, with the spread as the gap between them">
      {/* The area under the ask line, with the area under the bid line cut out, leaves only the gap. */}
      <path d={`${ask}V2000H${from[0]}Z${bid}V2000H${from[0]}Z`} fill="var(--brand-primary)" fillRule="evenodd" />
      {[ask, bid].map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke="var(--brand-ink)" strokeWidth={line} />
          <path d={d} pathLength="134" stroke="#fff" strokeWidth={line * 0.45} strokeDasharray="6 128" className="animate-kx-flow motion-reduce:hidden" style={{ animationDuration: i ? '11s' : '9s' }} />
        </g>
      ))}
      <path d={mark} fill="none" stroke="var(--brand-ink)" strokeWidth={line * 0.45} strokeLinecap="round" />
      {Object.entries(labels).map(([text, [x, y, anchor = 'middle']]) => <text key={text} x={x} y={y} textAnchor={anchor} fontSize={font} fontWeight="700" letterSpacing="-.03em" fill={text === 'Spread' ? '#fff' : 'var(--brand-ink)'}>{text}</text>)}
      <Coin at={from} r={coin} fill="var(--c2)" sign="€" />
      <Coin at={to} r={coin} fill="var(--c3)" sign="$" />
    </svg>
  );
}

/** What the two sides of a quote mean, drawn as one picture. */
export function Quote() {
  return (
    <Look colours={['#0b0c14', '#ffd98a', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffffff']}>
      <Section id="fx-quote" tone="light" className="pt-[clamp(28px,5svh,60px)]!">
        <div className={`${inner} justify-between gap-6`}>
          <div className="flex items-start justify-between gap-8 max-lg:flex-col"><h2 id="fx-quote" className={name}>Two prices. Your brokerage between them.</h2><p className={`${lead} text-[clamp(16px,1.2vw,20px)]! text-[#4a3a12]!`}>A sample euro and dollar quote. Show clients what each side means, so their first order on your platform feels familiar.</p></div>
          <div className="relative flex flex-1 items-center justify-center lg:min-h-[260px]">
            <Spread {...wide} className="absolute inset-0 h-full w-full max-lg:hidden" />
            <Spread {...narrow} className="my-3 w-full max-w-[640px] lg:hidden" />
          </div>
          <dl className="grid grid-cols-4 gap-[clamp(12px,2vw,36px)] max-md:grid-cols-2">{notes.map(([title, line]) => <div key={title} className="border-t-[3px] border-current pt-3"><dt className={name}>{title}</dt><dd className={`${small} mt-1 text-[clamp(15px,1.2vw,20px)]!`}>{line}</dd></div>)}</dl>
        </div>
      </Section>
    </Look>
  );
}
