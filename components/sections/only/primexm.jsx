import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** The heading runs up the left edge like a sign beside the track. */
export function Trackside({ id, tone, h, items, img }) {
  const [first, ...rest] = h.split('. ');
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[auto_1fr] gap-[clamp(18px,3vw,54px)] max-lg:flex!`}>
        <h2 id={id} className={`${face} text-[clamp(36px,min(6vw,10.6svh),108px)] leading-[.98] lg:rotate-180 lg:[writing-mode:vertical-rl] lg:max-h-[78svh]`}>{first}. <span className="text-(--c1)">{rest.join('. ')}</span></h2>
        <div className="flex flex-1 flex-col gap-6"><div className="relative min-h-[240px] flex-1 overflow-hidden rounded-[clamp(18px,2vw,32px)]"><Pic src={img} /></div><ul className="grid grid-cols-3 gap-[clamp(14px,2.4vw,44px)] max-md:grid-cols-1">{items.map(item => <li key={item[0]}><Item of={item} /></li>)}</ul></div>
      </div>
    </Section>
  );
}

/** One lap with four stops. */
export function Lap({ id, tone, h, items }) {
  const at = ['lg:top-[-4%] lg:left-[12%]', 'lg:top-[-4%] lg:right-[12%]', 'lg:right-[12%] lg:bottom-[-4%]', 'lg:bottom-[-4%] lg:left-[12%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center`}>
        <div className="relative mx-auto my-[7svh] flex w-[94%] flex-1 items-center justify-center rounded-[999px] border-[clamp(22px,3vw,52px)] border-(--c2) max-lg:my-0 max-lg:w-full max-lg:flex-col max-lg:gap-5 max-lg:rounded-[44px] max-lg:p-5">
          <span className="absolute -inset-[clamp(13px,1.8vw,30px)] rounded-[inherit] border-2 border-dashed border-[#16131f]/60 max-lg:hidden" />
          <h2 id={id} className={`${huge} text-center`}>{h}</h2>
          <ol className="contents max-lg:grid max-lg:w-full max-lg:gap-3">{items.map(([title, line], i) => <li key={title} className={`${at[i]} ${accents[[0, 2, 3, 0][i]]} ${ink} w-[min(27%,360px)] rounded-[clamp(18px,1.8vw,30px)] p-[clamp(14px,1.6vw,26px)] max-lg:w-full lg:absolute`}><h3 className={name}>{i + 1}. {title}</h3><p className={`${small} mt-1.5`}>{line}</p></li>)}</ol>
        </div>
      </div>
    </Section>
  );
}

/** Three units in a server rack, each with a photo window. */
export function Rack({ id, tone, h, items, imgs }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <ul className="flex flex-1 flex-col gap-3 rounded-[clamp(18px,2vw,32px)] border-x-[clamp(12px,2vw,34px)] border-y-4 border-(--pd) bg-(--pd) p-2">{items.map((item, i) => <li key={item[0]} className={`grid flex-1 grid-cols-[auto_1fr_1.1fr] items-stretch gap-[clamp(14px,2.6vw,46px)] overflow-hidden rounded-xl ${accents[i]} ${ink} max-md:grid-cols-[auto_1fr]`}><span className="flex flex-col justify-center gap-2.5 pl-[clamp(14px,1.8vw,30px)]" aria-hidden="true">{[0, 1, 2].map(k => <i key={k} className={`size-3 rounded-full border border-[#16131f] ${k <= i ? 'bg-[#16131f]' : ''}`} />)}</span><Item of={item} className="self-center py-4 max-md:pr-4" size={`${face} text-[clamp(24px,3.2vw,54px)] leading-none`} /><span className="relative m-2 min-h-[90px] overflow-hidden rounded-lg max-md:hidden"><Pic src={imgs[i]} /></span></li>)}</ul>
      </div>
    </Section>
  );
}

/** Four warning lights on a dashboard. */
export function Warnings({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-start justify-between gap-8 max-lg:flex-col"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ul className="grid grid-cols-4 gap-[clamp(12px,1.8vw,30px)] max-lg:grid-cols-2 max-md:grid-cols-1">{items.map(([title, line], i) => <li key={title} className="flex flex-col items-start gap-5 max-md:flex-row"><svg className={`w-[clamp(74px,13vw,220px)] shrink-0 ${['text-(--c1)', 'text-(--c3)', 'text-(--c2)', 'text-(--c4)'][i]}`} viewBox="0 0 100 90" aria-hidden="true"><path d="M50 6 94 84H6Z" fill="currentColor" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" /><path d="M50 32v26" stroke="#16131f" strokeWidth="9" strokeLinecap="round" /><circle cx="50" cy="73" r="5.500" fill="#16131f" /></svg><Item of={[title, line]} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Work drawn as bars across six weeks. */
export function Weeks({ id, tone, h, lead: text, bars }) {
  const start = ['col-start-1', 'col-start-2', 'col-start-3', 'col-start-4', 'col-start-5'];
  const span = ['', 'col-span-1', 'col-span-2', 'col-span-3', 'col-span-4'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,48px)]`}>
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-6 max-lg:grid-cols-1"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <div className="flex flex-1 flex-col"><p className="grid grid-cols-6 pb-3 text-[14px]" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map(w => <span key={w}>Week {w}</span>)}</p><ol className="grid flex-1 grid-cols-6 gap-y-2.5 bg-[linear-gradient(90deg,color-mix(in_srgb,currentColor_18%,transparent)_1px,transparent_1px)] bg-size-[calc(100%/6)_100%] py-2">{bars.map(([title, from, length], i) => <li key={title} className={`${start[from - 1]} ${span[length]} ${accents[i % 4]} ${ink} ${name} flex min-h-[54px] items-center rounded-full px-[clamp(14px,2vw,34px)] whitespace-nowrap max-md:text-[15px]!`}>{title}<span className="sr-only">: weeks {from} to {from + length - 1}</span></li>)}</ol></div>
      </div>
    </Section>
  );
}

/** Plain questions down one side, answers across the fold. */
export function Fold({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,48px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <dl className="grid flex-1 content-stretch overflow-hidden rounded-[clamp(20px,2.4vw,38px)]">{items.map(([q, a], i) => <div key={q} className={`grid grid-cols-2 max-md:grid-cols-1 ${i ? 'border-t-2 border-(--pl)' : ''}`}><dt className={`${name} ${accents[i % 4]} ${ink} flex items-center p-[clamp(16px,2.4vw,42px)]`}>{q}</dt><dd className={`${small} flex items-center bg-(--pm-panel) p-[clamp(16px,2.4vw,42px)]`}>{a}</dd></div>)}</dl>
      </div>
    </Section>
  );
}

/** A postcard: picture on one half, a few lines and a stamp on the other. */
export function Postcard({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center`}>
        <div className={`mx-auto grid w-full max-w-[1280px] rotate-1 grid-cols-2 bg-[#fffdf4] shadow-[0_34px_80px_#00000066] max-lg:grid-cols-1 lg:min-h-[66svh] ${ink}`}>
          <div className="relative m-[clamp(10px,1.2vw,20px)] min-h-[200px]"><Pic src={img} /></div>
          <div className="flex flex-col justify-between gap-8 border-l-2 border-[#16131f]/20 p-[clamp(20px,3vw,54px)] max-lg:border-0"><span className="ml-auto grid aspect-[4/5] w-[clamp(64px,7vw,110px)] place-items-center border-[5px] border-dotted border-[#16131f]/50 bg-(--c1)" aria-hidden="true"><img className="w-3/4 brightness-0" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" /></span><div><h2 id={id} className={head}>{h}</h2><p className="mt-5 max-w-[46ch] border-b-2 border-[#16131f]/20 pb-6 text-[clamp(15px,1.25vw,19px)] leading-[1.7]">{text}</p><Actions actions={actions} className="mt-6" /></div></div>
        </div>
      </div>
    </Section>
  );
}
