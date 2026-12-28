import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** One trunk that splits into three groups. */
export function Branches({ id, tone, h, lead: text, items, img, alt }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} items-center gap-0`}>
        <div className={`flex w-full max-w-[1080px] items-stretch overflow-hidden rounded-[clamp(20px,2.4vw,38px)] bg-(--c1) ${ink} max-md:flex-col`}><div className="relative min-h-[170px] w-[34%] max-md:w-full"><Pic src={img} alt={alt} /></div><div className="flex-1 p-[clamp(20px,2.8vw,46px)]"><h2 id={id} className={head}>{h}</h2><p className={`${lead} mt-3 text-current!`}>{text}</p></div></div>
        <svg className="h-[clamp(60px,16svh,150px)] w-full max-md:hidden" viewBox="0 0 600 100" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">{[100, 300, 500].map(x => <path key={x} d={`M300 0C300 60 ${x} 40 ${x} 100`} strokeWidth="3" vectorEffect="non-scaling-stroke" />)}</svg>
        <ul className="grid w-full flex-1 grid-cols-3 gap-[clamp(10px,1.4vw,24px)] max-md:mt-4 max-md:grid-cols-1">{items.map((item, i) => <li key={item[0]} className={`${accents[i + 1]} ${ink} flex flex-col justify-end rounded-[clamp(20px,2.4vw,38px)] p-[clamp(18px,2.2vw,38px)]`}><Item of={item} size={`${face} text-[clamp(26px,3.4vw,58px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Text and photos swing from side to side down the page. */
export function Swing({ id, tone, h, items, imgs }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <ul className="grid flex-1 gap-[clamp(10px,1.8svh,18px)]">{items.map((item, i) => <li key={item[0]} className={`flex min-h-[120px] items-stretch gap-[clamp(14px,3vw,54px)] ${i % 2 ? 'flex-row-reverse text-right' : ''}`}><div className={`relative w-[44%] overflow-hidden ${i % 2 ? 'rounded-l-full' : 'rounded-r-full'} ${accents[i]}`}>{imgs[i] && <Pic src={imgs[i]} />}</div><div className="flex flex-1 items-center"><Item of={item} className={`max-w-[34ch] ${i % 2 ? 'ml-auto' : ''}`} size={`${face} text-[clamp(24px,3vw,50px)] leading-none`} /></div></li>)}</ul>
      </div>
    </Section>
  );
}

/** Six hexagons in a comb. */
export function Honeycomb({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.72fr_1.6fr] items-center gap-6 max-lg:grid-cols-1`}>
        <h2 id={id} className={huge}>{h}</h2>
        <ul className="grid grid-cols-7 gap-x-[1.2%] max-md:grid-cols-4">{items.map((item, i) => <li key={item[0]} className={`${accents[i % 4]} ${ink} col-span-2 flex aspect-[1/1.12] flex-col items-center justify-center px-[13%] text-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] ${i === 3 ? 'md:col-start-2' : ''} ${i > 2 ? 'md:-mt-[24%]' : ''} max-md:mb-2`}><Item of={item} size={`${face} text-[clamp(17px,1.9vw,32px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** A platform window with four settings switched on. */
export function Switches({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center gap-[clamp(20px,4.4svh,52px)]`}>
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-6 max-lg:grid-cols-1"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <div className="overflow-hidden rounded-[clamp(18px,2vw,32px)] border border-(--pm-line) bg-(--pm-panel)">
          <div className="flex gap-2 border-b border-(--pm-line) px-6 py-4" aria-hidden="true">{[0, 1, 2].map(i => <i key={i} className={`size-3 rounded-full ${accents[i]}`} />)}</div>
          <ul>{items.map((item, i) => <li key={item[0]} className="flex items-center gap-[clamp(16px,3vw,48px)] border-b border-(--pm-line) px-[clamp(18px,3vw,52px)] py-[clamp(12px,2.6svh,28px)] last:border-0"><span className={`flex h-[clamp(30px,3vw,46px)] w-[clamp(56px,5.4vw,84px)] shrink-0 justify-end rounded-full p-1.5 ${accents[i]}`} aria-hidden="true"><i className="aspect-square h-full rounded-full bg-[#16131f]" /></span><div className="flex flex-1 items-baseline justify-between gap-6 max-md:flex-col max-md:gap-1"><h3 className={name}>{item[0]}</h3><p className={`${small} md:text-right`}>{item[1]}</p></div></li>)}</ul>
        </div>
      </div>
    </Section>
  );
}

/** A sentence with small photos set between its words. */
export function Inline({ id, tone, h, items, img }) {
  const words = h.split(' '); const mid = Math.ceil(words.length / 2);
  const photo = (at, look) => <span className={`relative mx-[.14em] inline-block h-[.74em] w-[1.7em] overflow-hidden align-[-.06em] ${look}`} aria-hidden="true"><Pic src={img} className={at} /></span>;
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center gap-[clamp(30px,8svh,96px)]`}>
        <h2 id={id} className={`${face} text-center text-[clamp(44px,min(8.4vw,15svh),160px)] leading-[1.04]`}>{words.slice(0, mid).join(' ')} {photo('object-left', 'rounded-full')} {words.slice(mid).join(' ')} {photo('object-right', 'rounded-[.16em]')}</h2>
        <ul className="mx-auto flex w-full max-w-[1200px] justify-between gap-8 text-center max-md:flex-col">{items.map(item => <li key={item[0]} className="flex-1"><Item of={item} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** A single day drawn as a bar of hours. */
export function DayBar({ id, tone, h, lead: text, bands }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <div>
          <ol className="flex h-[clamp(200px,42svh,420px)] gap-1 max-md:h-auto max-md:flex-col">{bands.map(([title, line, hours], i) => <li key={title} style={{ flex: hours }} className={`${accents[i % 4]} ${ink} flex min-w-0 flex-col justify-between gap-4 p-[clamp(12px,1.4vw,24px)] first:rounded-l-[28px] last:rounded-r-[28px] max-md:rounded-xl!`}><span className="text-[14px] font-semibold">{hours} hours</span><Item of={[title, line]} /></li>)}</ol>
          <p className="mt-3 flex justify-between text-[14px] tabular-nums max-md:hidden" aria-hidden="true">{['00', '06', '12', '18', '24'].map(t => <span key={t}>{t}:00</span>)}</p>
        </div>
      </div>
    </Section>
  );
}

/** Questions that open next to a tall photo. */
export function AskBeside({ id, tone, h, items, img, alt }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.62fr_1fr] gap-[clamp(20px,4.6vw,84px)] max-lg:grid-cols-1`}>
        <div className="relative min-h-[200px] overflow-hidden rounded-[clamp(20px,2.4vw,38px)] rounded-tl-[clamp(90px,14vw,240px)]"><Pic src={img} alt={alt} /></div>
        <div className="flex flex-col justify-center gap-[clamp(18px,4svh,44px)]"><h2 id={id} className={head}>{h}</h2><div className="grid gap-2.5">{items.map(([q, a], i) => <details key={q} name={id} open={i === 0} className={`rounded-2xl bg-(--pm-panel) px-[clamp(16px,2vw,32px)] open:bg-(--c1) open:text-[#16131f]`}><summary className={`${name} cursor-pointer list-none py-[clamp(14px,2.2svh,22px)] [&::-webkit-details-marker]:hidden`}>{q}</summary><p className={`${small} max-w-[58ch] pb-5`}>{a}</p></details>)}</div></div>
      </div>
    </Section>
  );
}

/** A tilted photo leans into a block of colour. */
export function Tilt({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.15fr_1fr] items-center gap-[clamp(20px,4vw,70px)] rounded-[clamp(26px,3vw,48px)] bg-(--c1) p-[clamp(22px,5vw,90px)] ${ink} max-lg:grid-cols-1`}>
        <div><h2 id={id} className={huge}>{h}</h2><p className={`${lead} mt-6 text-current!`}>{text}</p><Actions actions={actions} className="mt-7 [&>a+a]:border-black/40!" /></div>
        <div className="relative aspect-[5/4] rotate-[5deg] overflow-hidden rounded-[clamp(20px,2.4vw,40px)] border-[clamp(8px,.9vw,14px)] border-white shadow-[0_34px_70px_#0000003d]"><Pic src={img} /></div>
      </div>
    </Section>
  );
}
