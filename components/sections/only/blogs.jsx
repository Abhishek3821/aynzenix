import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** The contents page of a small magazine. */
export function Contents({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.25fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-6 border-t-[clamp(8px,1vw,16px)] border-current pt-5"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ol className="flex flex-col justify-between">{items.map(([title, href], i) => <li key={title}><a href={href} className="group flex items-baseline gap-4 py-[clamp(8px,1.4svh,16px)] no-underline"><span className={`${face} text-[clamp(28px,min(4.4vw,7.6svh),76px)] leading-none decoration-(--c2) decoration-4 underline-offset-8 group-hover:underline`}>{title}</span><span className="min-w-6 flex-1 border-b-2 border-dotted border-current/50" /><span className={`${name} tabular-nums`}>{i + 3}</span></a></li>)}</ol>
      </div>
    </Section>
  );
}

/** Four order types marked on one price line. */
export function OrderChart({ id, tone, h, items }) {
  const [market, limit, stop, stopLimit] = items; const dots = [[300, 190], [470, 300], [820, 110], [950, 70]];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(14px,3svh,34px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <svg className="min-h-[200px] w-full flex-1" viewBox="0 0 1200 380" preserveAspectRatio="none" role="img" aria-label="An example price line. A limit order to buy waits below the price, a stop order waits above it."><path d="M0 250 70 220 130 260 200 170 250 210 300 190 360 250 410 240 470 300 540 260 600 280 660 200 720 220 820 110 880 130 950 70 1030 110 1090 60 1200 90" fill="none" stroke="currentColor" strokeWidth="4" vectorEffect="non-scaling-stroke" />{dots.map(([x, y], i) => <g key={x}><path d={`M${x} ${y}V380`} strokeWidth="3" strokeDasharray="4 6" className={['stroke-(--c1)', 'stroke-(--c2)', 'stroke-(--c3)', 'stroke-(--c4)'][i]} vectorEffect="non-scaling-stroke" /><path d={`M${x} ${y}h.01`} strokeWidth="26" strokeLinecap="round" className={['stroke-(--c1)', 'stroke-(--c2)', 'stroke-(--c3)', 'stroke-(--c4)'][i]} vectorEffect="non-scaling-stroke" /></g>)}</svg>
        <ul className="grid grid-cols-4 gap-[clamp(12px,1.6vw,28px)] max-lg:grid-cols-2 max-md:grid-cols-1">{[market, limit, stop, stopLimit].map(([title, line], i) => <li key={title} className="flex gap-3"><span className={`mt-1 size-5 shrink-0 rounded-full ${accents[i]}`} /><Item of={[title, line]} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Two account structures drawn as jars. */
export function Jars({ id, tone, h, items }) {
  const [pool, apart, both] = items; const jar = 'rounded-b-[clamp(24px,3vw,50px)] rounded-t-lg border-[clamp(4px,.4vw,7px)] border-t-0 border-current';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <div className="grid flex-1 grid-cols-2 gap-[clamp(20px,6vw,120px)]">
          <div className="flex flex-col gap-5"><div className={`${jar} flex min-h-[150px] flex-1 items-end overflow-hidden`} aria-hidden="true"><div className="flex h-3/4 w-full flex-col"><span className="flex-[2] bg-(--c1)" /><span className="flex-[3] bg-(--c2)" /><span className="flex-1 bg-(--c3)" /></div></div><Item of={pool} /></div>
          <div className="flex flex-col gap-5"><div className="grid min-h-[150px] flex-1 grid-cols-3 gap-[clamp(6px,1vw,18px)]" aria-hidden="true">{['h-[40%]', 'h-[72%]', 'h-[26%]'].map((level, i) => <span key={level} className={`${jar} flex items-end overflow-hidden`}><span className={`w-full ${level} ${accents[i]}`} /></span>)}</div><Item of={apart} /></div>
        </div>
        <p className={`${ink} ${small} mx-auto rounded-full bg-(--c4) px-7 py-3 text-center`}><b>{both[0]}:</b> {both[1]}</p>
      </div>
    </Section>
  );
}

/** A till receipt with everything ticked. */
export function Receipt({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.2fr_1fr] items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
        <div><h2 id={id} className={huge}>{h}</h2><p className={`${lead} mt-6`}>{text}</p></div>
        <div className={`${ink} mx-auto w-full max-w-[520px] bg-white px-[clamp(20px,2.6vw,44px)] py-[clamp(30px,5svh,56px)] font-mono drop-shadow-[0_22px_40px_#00000040] [clip-path:polygon(0_14px,4%_0,8%_14px,12%_0,16%_14px,20%_0,24%_14px,28%_0,32%_14px,36%_0,40%_14px,44%_0,48%_14px,52%_0,56%_14px,60%_0,64%_14px,68%_0,72%_14px,76%_0,80%_14px,84%_0,88%_14px,92%_0,96%_14px,100%_0,100%_100%,0_100%)]`}>
          <p className="border-b-2 border-dashed border-[#16131f]/40 pb-4 text-center text-[18px]">Launch checklist</p>
          <ul>{items.map(([title, line]) => <li key={title} className="flex items-start justify-between gap-5 border-b-2 border-dashed border-[#16131f]/40 py-[clamp(12px,2svh,22px)]"><div><h3 className="text-[clamp(16px,1.4vw,21px)] font-bold">{title}</h3><p className="mt-1 text-[14px] leading-snug">{line}</p></div><span className="text-[22px]" aria-hidden="true">✓</span></li>)}</ul>
          <p className="flex justify-between pt-4 text-[18px] font-bold"><span>Total</span><span>4 checks</span></p>
        </div>
      </div>
    </Section>
  );
}

/** The same loss lands on a small account and a large one. */
export function SameLoss({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={`${huge} max-w-[13ch]`}>{h}</h2>
        <figure className="grid gap-3">{[['Account with 10,000', 'w-full', 'w-[5%]', 'A loss of 500 is 5%'], ['Account with 1,000', 'w-[34%] max-md:w-[62%]', 'w-1/2', 'The same loss is 50%']].map(([label, width, lost, note], i) => <div key={label}><p className={`${small} mb-1.5 flex gap-4`}><b>{label}</b><span>{note}</span></p><div className={`${width} flex h-[clamp(46px,8svh,90px)] overflow-hidden rounded-xl ${accents[2]}`}><span className={`${lost} bg-[repeating-linear-gradient(45deg,var(--c2)_0_8px,#16131f_8px_11px)]`} /></div></div>)}<figcaption className={small}>An example, not to scale. The striped part is what the trade lost.</figcaption></figure>
        <ul className="grid grid-cols-3 gap-[clamp(14px,3vw,56px)] max-md:grid-cols-1">{items.map(item => <li key={item[0]}><Item of={item} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Dictionary entries set in two columns. */
export function Dictionary({ id, tone, h, words }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(20px,4.6svh,54px)]`}>
        <h2 id={id} className={`${huge} border-b-4 border-current pb-4`}>{h}</h2>
        <dl className="grid flex-1 grid-cols-3 gap-x-[clamp(20px,4vw,72px)] gap-y-[clamp(20px,4svh,46px)] max-lg:grid-cols-2 max-md:grid-cols-1">{words.map(([word, kind, meaning]) => <div key={word}><dt className={`${face} text-[clamp(24px,2.7vw,48px)] leading-none`}>{word} <i className="text-[.45em] tracking-normal opacity-75">{kind}</i></dt><dd className={`${small} mt-2.5`}>{meaning}</dd></div>)}</dl>
      </div>
    </Section>
  );
}

/** One sum, worked out in big figures. */
export function Worked({ id, tone, h, lead: text, steps, note }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={head}>{h}</h2><p className={lead}>{text}</p></div>
        <ol className="flex items-stretch max-lg:flex-col max-lg:gap-3">{steps.map(([sign, figure, label], i) => <li key={label} className={`flex-1 ${i ? 'lg:pl-[2vw]' : ''}`}><p className={`${face} text-[clamp(44px,min(7vw,13svh),132px)] leading-none tabular-nums`}><span className="mr-[.12em] text-(--c2)">{sign}</span>{figure}</p><p className={`${small} mt-3 border-t border-current/30 pt-3`}>{label}</p></li>)}</ol>
        <p className={`${small} max-w-[70ch]`}>{note}</p>
      </div>
    </Section>
  );
}

/** An empty speech bubble waits for the reader. */
export function YourTurn({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <Pic src={img} className="-z-10" /><div className="absolute inset-0 -z-10 bg-[#16131f]/35" />
      <div className={`${inner} justify-center`}><div className={`${ink} relative w-[min(100%,860px)] rounded-[clamp(34px,5vw,90px)] bg-(--c1) p-[clamp(26px,4.6vw,84px)] after:absolute after:-bottom-[clamp(34px,5vw,80px)] after:left-[16%] after:size-[clamp(36px,5.2vw,84px)] after:bg-(--c1) after:[clip-path:polygon(0_0,100%_0,0_100%)] lg:ml-auto`}><h2 id={id} className={huge}>{h}</h2><p className={`${lead} mt-6 text-current!`}>{text}</p><Actions actions={actions} className="mt-7" /></div></div>
    </Section>
  );
}
