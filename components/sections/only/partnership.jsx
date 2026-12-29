import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** Two photos slide towards each other and the headline bridges the gap. */
export function Meeting({ id, tone, h, lead: text, actions, imgs }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <div className="absolute inset-0 -z-10 grid grid-cols-2"><div className="relative mb-[34svh] overflow-hidden max-lg:mb-[40svh] rounded-br-[clamp(60px,12vw,220px)]"><Pic src={imgs[0]} eager /></div><div className="relative mt-[24svh] overflow-hidden max-lg:mt-[16svh] max-lg:mb-[34svh] rounded-tl-[clamp(60px,12vw,220px)]"><Pic src={imgs[1]} eager /></div></div>
      <div className={`${inner} justify-center`}><h1 id={id} className={`${huge} mx-auto max-w-[17ch] text-center leading-[1.16]!`}><span className="bg-(--pd) box-decoration-clone px-[.16em]">{h[0]}</span><span className="mt-1 block"><span className="bg-(--c1) px-[.2em] text-[#08282b]">{h[1]}</span></span></h1></div>
      <div className={`${inner} flex-none! lg:pr-[54%]`}>{text && <p className={lead}>{text}</p>}<Actions actions={actions} className="mt-5" /></div>
    </Section>
  );
}

/** Two circles, yours and ours, with the shared part in the middle. */
export function Overlap({ id, tone, h, eyebrow, lead: text, items }) {
  const ring = 'absolute top-1/2 aspect-square h-full -translate-y-1/2 rounded-full';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><div>{eyebrow && <p className={`${name} mb-3 text-(--brand-violet)`}>{eyebrow}</p>}<h2 id={id} className={huge}>{h}</h2></div><p className={lead}>{text}</p></div>
        <div className={`relative flex flex-1 justify-center max-md:min-h-0 ${ink}`}><div className="relative flex aspect-[1.55/1] h-[clamp(300px,min(51svh,56vw),640px)] items-center max-md:h-auto max-md:aspect-auto max-md:w-full max-md:flex-col max-md:gap-3"><span className={`${ring} left-0 bg-(--c1) max-md:hidden`} /><span className={`${ring} right-0 bg-(--c2) mix-blend-multiply max-md:hidden`} />{[items[1], items[0], items[2]].map((item, i) => <div key={item[0]} className={`relative p-[1.5%] text-center max-md:w-full ${i === 1 ? 'md:w-[29%]' : 'md:flex-1 md:px-[3.5%]'} max-md:rounded-3xl max-md:p-6 ${['max-md:bg-(--c1)', 'max-md:bg-(--c3)', 'max-md:bg-(--c2)'][i]}`}><Item of={item} size={`${face} text-[clamp(18px,1.45vw,28px)] leading-[1.1]`} /></div>)}</div></div>
      </div>
    </Section>
  );
}

/** A row of doors, each open a little further. */
export function Ajar({ id, tone, h, items }) {
  const swing = ['md:[transform:perspective(1100px)_rotateY(38deg)]', 'md:[transform:perspective(1100px)_rotateY(56deg)]', 'md:[transform:perspective(1100px)_rotateY(66deg)]', 'md:[transform:perspective(1100px)_rotateY(74deg)]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <ul className="grid flex-1 grid-cols-4 gap-[clamp(16px,2.6vw,52px)] max-lg:grid-cols-2 max-md:grid-cols-1">{items.map(([title, line, img], i) => <li key={title} className="flex flex-col gap-4"><div className="relative min-h-[190px] flex-1 border-[clamp(6px,.7vw,12px)] border-b-0 border-current/70 overflow-hidden" aria-hidden="true"><Pic src={img} /><div className={`absolute inset-0 origin-left ${swing[i]} ${accents[i]} max-md:right-[62%]`}><span className="absolute top-1/2 right-[7%] size-[clamp(12px,1.3vw,22px)] rounded-full bg-[#16131f]" /></div></div><Item of={[title, line]} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** A footpath winds past four resting places. */
export function Footpath({ id, tone, h, items }) {
  const at = ['lg:top-[2%] lg:left-[33%]', 'lg:top-[27%] lg:left-[66%]', 'lg:top-[54%] lg:left-[28%]', 'lg:top-[79%] lg:left-[62%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner}`}>
        <h2 id={id} className={`${huge} max-w-[8em] max-lg:mb-8 lg:max-w-[26%]`}>{h}</h2>
        <svg className="absolute inset-0 h-full w-full max-lg:hidden" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M310 6C640 -14 780 90 640 180S170 300 290 420 620 420 610 490 640 590 800 600" className="stroke-(--c1)" strokeWidth="10" strokeDasharray="2 24" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
        <ol className="lg:absolute lg:inset-0 max-lg:grid max-lg:flex-1 max-lg:gap-4">{items.map(([title, line], i) => <li key={title} className={`${at[i]} flex items-center gap-[clamp(12px,1.4vw,24px)] lg:absolute lg:w-[33%]`}><span className={`${accents[i]} ${ink} ${face} grid size-[clamp(54px,6vw,104px)] shrink-0 place-items-center rounded-[50%_50%_50%_12%] text-[clamp(22px,2.6vw,44px)]`}>{i + 1}</span><Item of={[title, line]} /></li>)}</ol>
      </div>
    </Section>
  );
}

/** A signed sheet with three clauses. */
export function Agreement({ id, tone, h, items, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.1fr] items-center gap-0 max-lg:grid-cols-1`}>
        <div className="relative h-[70svh] overflow-hidden rounded-[clamp(20px,2.4vw,38px)] max-lg:h-[30svh]"><Pic src={img} /></div>
        <div className={`${ink} relative z-10 -ml-[8%] bg-white p-[clamp(22px,3.8vw,68px)] shadow-[0_30px_70px_#0000003d] max-lg:mx-3 max-lg:-mt-10`}><h2 id={id} className={head}>{h}</h2><ol className="mt-[clamp(18px,4svh,42px)] grid gap-[clamp(14px,2.8svh,30px)]">{items.map((item, i) => <li key={item[0]} className="grid grid-cols-[2em_1fr]"><span className={name}>{i + 1}.</span><Item of={item} /></li>)}</ol><p className="mt-[clamp(44px,7svh,70px)] flex gap-8" aria-hidden="true">{['You', 'Aynzenix'].map(who => <span key={who} className="flex-1 border-t-2 border-[#16131f] pt-2"><svg className="-mt-12 mb-1 h-10 text-(--brand-primary)" viewBox="0 0 160 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d={who === 'You' ? 'M8 36C30 4 38 6 30 34S62 14 66 26 84 34 92 18 120 34 150 22' : 'M8 34 24 8 38 36M16 24H34M46 20C70 10 50 44 78 26S96 40 112 20 132 34 152 16'} /></svg></span>)}</p></div>
      </div>
    </Section>
  );
}

/** Three jigsaw pieces that lock together. */
export function Jigsaw({ id, tone, h, lead: text, items }) {
  const knob = 'md:after:absolute md:after:top-1/2 md:after:-right-[clamp(24px,3vw,54px)] md:after:z-10 md:after:size-[clamp(48px,6vw,108px)] md:after:-translate-y-1/2 md:after:rounded-full md:after:bg-inherit';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-6 max-lg:grid-cols-1"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ul className="flex flex-1 overflow-hidden rounded-[clamp(18px,2vw,32px)] max-md:flex-col">{items.map((item, i) => <li key={item[0]} className={`${accents[i]} ${ink} relative flex flex-1 flex-col justify-end p-[clamp(18px,2.4vw,44px)] ${i ? 'md:pl-[clamp(40px,5vw,90px)]' : ''} ${i < 2 ? knob : ''}`} style={{ zIndex: 3 - i }}><Item of={item} size={`${face} text-[clamp(30px,4.2vw,74px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Two lists that face each other across a seam. */
export function Halves({ id, tone, h, sides }) {
  return (
    <Section id={id} tone={tone} className="px-0! pb-0!">
      <h2 id={id} className={`${head} px-6 pb-[clamp(18px,4svh,44px)] text-center`}>{h}</h2>
      <div className={`grid flex-1 grid-cols-2 ${ink} max-md:grid-cols-1`}>{sides.map(([who, list], i) => <div key={who} className={`${accents[i * 3]} flex flex-col justify-between gap-6 px-[clamp(18px,4vw,72px)] py-[clamp(22px,5svh,60px)] ${i ? '' : 'md:text-right'}`}><h3 className={`${face} text-[clamp(38px,min(5.4vw,10svh),100px)] leading-none`}>{who}</h3><ul className="grid gap-[clamp(8px,1.8svh,20px)] text-[clamp(17px,1.8vw,30px)] leading-tight">{list.map(line => <li key={line}>{line}</li>)}</ul></div>)}</div>
    </Section>
  );
}

/** Questions as a single long conversation in running text. */
export function Interview({ id, tone, h, items, img, alt }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.3fr_.7fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-7"><h2 id={id} className={head}>{h}</h2><dl className="grid gap-[clamp(16px,3.4svh,40px)]">{items.map(([q, a]) => <div key={q} className="border-l-4 border-(--c2) pl-[clamp(14px,1.8vw,30px)]"><dt className={`${name} text-(--c1)`}>{q}</dt><dd className={`${small} mt-2 max-w-[62ch]`}>{a}</dd></div>)}</dl></div>
        <div className="relative min-h-[220px] overflow-hidden rounded-t-full"><Pic src={img} alt={alt} /></div>
      </div>
    </Section>
  );
}
