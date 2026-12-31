import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** A huge round photo rises at the right edge like a moon. */
export function Moon({ id, tone, h, lead: text, actions, img, alt }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <div className="absolute top-1/2 -right-[8vw] aspect-square h-[106svh] -translate-y-1/2 overflow-hidden rounded-full ring-[clamp(14px,2vw,34px)] ring-(--c1)/25 max-lg:-top-[8svh] max-lg:-right-[24vw] max-lg:h-[62svh] max-lg:translate-y-0"><Pic src={img} alt={alt} eager /></div>
      <div className={`${inner} justify-center max-lg:justify-end`}><h1 id={id} className={`${huge} max-w-[8.6em] lg:max-w-[52%]`}>{h}</h1><div className="mt-7 lg:max-w-[34%]"><p className={`${lead} text-current!`}>{text}</p><Actions actions={actions} className="mt-6" /></div></div>
    </Section>
  );
}

/** Four lengths of pipe, each fitting into the next. */
export function Pipe({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ol className="flex flex-1 items-center max-md:flex-col max-md:items-stretch max-md:gap-2">{items.map((item, i) => <li key={item[0]} className={`${accents[i]} ${ink} relative flex h-[clamp(220px,46svh,440px)] min-w-0 flex-1 items-center rounded-r-[clamp(40px,6vw,110px)] py-6 pr-[clamp(16px,2.4vw,44px)] pl-[clamp(20px,5.6vw,104px)] max-md:h-auto max-md:rounded-full max-md:px-9 ${['z-40 rounded-l-[clamp(40px,6vw,110px)] pl-[clamp(20px,2.8vw,50px)]!', 'z-30 md:-ml-[4vw]', 'z-20 md:-ml-[4vw]', 'z-10 md:-ml-[4vw]'][i]}`}><Item of={item} /></li>)}</ol>
      </div>
    </Section>
  );
}

/** Three photo cards fanned like a hand of cards. */
export function Fan({ id, tone, h, items }) {
  const turn = ['lg:-rotate-6 lg:translate-y-[4svh]', 'z-10 lg:-translate-y-[1svh]', 'lg:rotate-6 lg:translate-y-[4svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} items-center gap-[clamp(18px,4svh,44px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <ul className="flex w-full max-w-[1240px] flex-1 justify-center pb-[5svh] max-lg:flex-col max-lg:gap-3 max-lg:pb-0 lg:-space-x-[2vw]">{items.map(([title, line, img], i) => <li key={title} className={`${turn[i]} ${ink} ${accents[i]} flex min-h-[200px] flex-1 flex-col overflow-hidden rounded-[clamp(20px,2.2vw,36px)] border-4 border-(--pl) shadow-[0_24px_60px_#00000059] max-lg:flex-row`}><div className="relative flex-[1.5] max-lg:flex-1"><Pic src={img} /></div><Item of={[title, line]} className={`flex-1 p-[clamp(16px,1.9vw,32px)] ${i === 2 ? 'lg:pl-[clamp(40px,4.4vw,72px)]' : ''}`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Six notes around a half-dial, with a needle on the busiest one. */
export function Dial({ id, tone, h, items }) {
  const slice = i => { const a = Math.PI * (1 + i / 6), b = Math.PI * (1 + (i + 1) / 6), p = (r, t) => `${(300 + r * Math.cos(t)).toFixed(1)} ${(300 + r * Math.sin(t)).toFixed(1)}`; return `M${p(290, a)}A290 290 0 0 1 ${p(290, b)}L${p(170, b)}A170 170 0 0 0 ${p(170, a)}Z`; };
  const fill = ['fill-(--c1)', 'fill-(--c2)', 'fill-(--c3)', 'fill-(--c4)'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-6`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <svg className="mx-auto w-[min(100%,82svh)]" viewBox="0 0 600 310" aria-hidden="true">{items.map((item, i) => <g key={item[0]}><path d={slice(i)} className={fill[i % 4]} stroke="var(--pl)" strokeWidth="6" /><text x={300 + 230 * Math.cos(Math.PI * (1 + (i + .5) / 6))} y={300 + 230 * Math.sin(Math.PI * (1 + (i + .5) / 6)) + 12} textAnchor="middle" fontSize="36" fontWeight="700" fill="#16131f">{i + 1}</text></g>)}<path d="M292 298 372 172 308 304Z" fill="currentColor" /><circle cx="300" cy="298" r="16" fill="currentColor" /></svg>
        <ol className="grid grid-cols-6 gap-[clamp(12px,1.8vw,32px)] max-lg:grid-cols-3 max-md:grid-cols-2">{items.map(([title, line], i) => <li key={title}><h3 className={name}><span className="opacity-60">{i + 1} </span>{title}</h3><p className={`${small} mt-1.5`}>{line}</p></li>)}</ol>
      </div>
    </Section>
  );
}

/** Four corners of text around one square photo. */
export function Quadrants({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <ul className="grid flex-1 grid-cols-2 grid-rows-2 gap-px overflow-hidden rounded-[clamp(20px,2.4vw,38px)] border border-current/20 bg-current/20 max-md:grid-cols-1">{items.map(([title, line], i) => <li key={title} className={`flex bg-(--pd) p-[clamp(18px,2.6vw,46px)] ${['items-start', 'items-start justify-end text-right', 'items-end', 'items-end justify-end text-right'][i]} max-md:justify-start! max-md:text-left!`}><Item of={[title, line]} className="w-[42%] max-md:w-full" size={`${face} text-[clamp(28px,3.8vw,66px)] leading-none`} /></li>)}</ul>
        <div className="absolute top-[calc(50%+3svh)] left-1/2 grid aspect-square h-[min(44svh,34vw)] -translate-1/2 rotate-45 grid-cols-2 gap-2 max-md:hidden" aria-hidden="true">{items.map(([title, , img]) => <div key={title} className="relative overflow-hidden rounded-[14px]"><div className="absolute -inset-[22%] -rotate-45"><Pic src={img} /></div></div>)}</div>
      </div>
    </Section>
  );
}

/** A technical drawing with measured edges. */
export function Blueprint({ id, tone, h, lead: text, items, img, alt }) {
  return (
    <Section id={id} tone={tone} className="bg-[linear-gradient(#16131f14_1px,transparent_1px),linear-gradient(90deg,#16131f14_1px,transparent_1px)]! bg-size-[32px_32px]!">
      <div className={`${inner} grid grid-cols-[1.2fr_1fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-8"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <div className="flex flex-col gap-4 pt-8 pl-8"><div className="relative min-h-[240px] flex-1 border-2 border-(--pd)"><Pic src={img} alt={alt} className="grayscale" /><span className="absolute inset-x-0 -top-6 h-3 border-x-2 border-b-2 border-(--pd)" /><span className="absolute inset-y-0 -left-6 w-3 border-y-2 border-r-2 border-(--pd)" /></div><ul className="grid grid-cols-3 gap-4 max-md:grid-cols-1">{items.map((item, i) => <li key={item[0]} className={`border-t-[6px] pt-3 ${['border-(--c1)', 'border-(--c2)', 'border-(--c3)'][i]}`}><Item of={item} /></li>)}</ul></div>
      </div>
    </Section>
  );
}

/** Questions scattered like sticky labels. */
export function Labels({ id, tone, h, lead: text, words }) {
  const lay = ['-rotate-6', 'rotate-3 lg:mt-[9svh]', '-rotate-2 lg:-mt-[3svh]', 'rotate-6', '-rotate-3 lg:mt-[7svh]', 'rotate-2 lg:-mt-[2svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={huge}>{h}</h2>
        <ul className="flex flex-1 flex-wrap content-center items-start justify-around gap-x-6 gap-y-[clamp(14px,3svh,36px)]">{words.map((word, i) => <li key={word} className={`${lay[i]} ${accents[i % 4]} ${ink} ${face} relative py-[.35em] pr-[.7em] pl-[1.3em] text-[max(26px,calc(clamp(30px,min(5.4vw,10svh),96px)*var(--fit,1)))] leading-none [clip-path:polygon(.5em_0,100%_0,100%_100%,.5em_100%,0_50%)] before:absolute before:top-1/2 before:left-[.55em] before:size-[.24em] before:-translate-y-1/2 before:rounded-full before:bg-(--pd)`}>{word}</li>)}</ul>
        <p className={`${lead} max-w-[44ch]`}>{text}</p>
      </div>
    </Section>
  );
}

/** Who owns which job: names across, jobs down. */
export function Owners({ id, tone, h, lead: text, people, jobs }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.7fr_1.4fr] items-center gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div><h2 id={id} className={head}>{h}</h2><p className={`${lead} mt-4`}>{text}</p></div>
        <table className="w-full table-fixed border-collapse text-left text-[clamp(13px,1.2vw,19px)]"><thead><tr><th scope="col" className="w-[34%] pb-4 align-bottom font-semibold">Task</th>{people.map(person => <th key={person} scope="col" className="px-1 pb-4 text-center align-bottom font-semibold">{person}</th>)}</tr></thead><tbody>{jobs.map(([job, owner], r) => <tr key={job} className="border-t border-current/20"><th scope="row" className="py-[clamp(14px,3svh,32px)] pr-3 font-semibold">{job}</th>{people.map((person, i) => <td key={person} className="px-1 text-center">{owner === i ? <span className={`mx-auto grid h-[clamp(28px,3vw,46px)] w-[78%] place-items-center rounded-full font-semibold ${ink} ${accents[r % 4]}`}>Lead</span> : <span className="opacity-70">No</span>}</td>)}</tr>)}</tbody></table>
      </div>
    </Section>
  );
}

/** Rings of water, from the closest worry to the widest. */
export function Ripples({ id, tone, h, items }) {
  const size = ['h-full', 'h-[74%]', 'h-[47%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-2 items-center gap-8 max-lg:grid-cols-1`}>
        <div className="flex flex-col gap-[clamp(20px,5svh,60px)]"><h2 id={id} className={huge}>{h}</h2><ul className="grid gap-5">{items.map((item, i) => <li key={item[0]} className="flex gap-5"><span className={`mt-1 size-7 shrink-0 rounded-full ring-1 ring-current/30 ${accents[i]}`} /><Item of={item} /></li>)}</ul></div>
        <div className="relative mx-auto aspect-square w-[min(100%,72svh)]" aria-hidden="true">{size.map((s, i) => <span key={s} className={`absolute bottom-0 left-1/2 aspect-square -translate-x-1/2 rounded-full ${s} ${accents[2 - i]}`} />)}</div>
      </div>
    </Section>
  );
}

/** The last line above a photo that sets like the sun. */
export function Sunset({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone} className="pb-0!">
      <div className={`${inner} items-center justify-between gap-8 text-center`}>
        <div className="flex flex-col items-center"><h2 id={id} className={huge}>{h}</h2><p className={`${lead} mt-5`}>{text}</p><Actions actions={actions} className="mt-6 justify-center" /></div>
        <div className="relative aspect-[2/1] w-[min(100%,84svh)] overflow-hidden rounded-t-full border-x-[clamp(10px,1.2vw,20px)] border-t-[clamp(10px,1.2vw,20px)] border-(--c3)"><Pic src={img} /></div>
      </div>
    </Section>
  );
}
