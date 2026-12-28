import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** A list that grows louder, then quieter, down the middle of the screen. */
export function Swell({ id, tone, h, lead: text, words, imgs }) {
  const size = ['text-[clamp(26px,min(3.4vw,6svh),60px)] opacity-60', 'text-[clamp(38px,min(5.6vw,9svh),96px)] opacity-80', 'text-[clamp(56px,min(9vw,14.5svh),156px)]', 'text-[clamp(56px,min(9vw,14.5svh),156px)]', 'text-[clamp(38px,min(5.6vw,9svh),96px)] opacity-80', 'text-[clamp(26px,min(3.4vw,6svh),60px)] opacity-60'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_auto_1fr] items-center gap-6 max-lg:flex! max-lg:justify-between max-lg:text-center`}>
        <div className="self-start"><h2 id={id} className={head}>{h}</h2></div>
        <ul className="text-center">{words.map((word, i) => <li key={word} className={`${face} ${size[i]} leading-[1.06] ${i === 2 ? 'text-(--c1)' : i === 3 ? 'text-(--c2)' : ''}`}>{word}</li>)}</ul>
        <div className="flex flex-col items-end gap-6 self-end max-lg:items-center"><div className="relative aspect-square w-[min(16vw,240px)] overflow-hidden rounded-full max-lg:hidden"><Pic src={imgs[0]} /></div><p className={`${lead} max-w-[30ch] lg:text-right`}>{text}</p></div>
      </div>
    </Section>
  );
}

/** Four rungs of an order book, buyers on one side and sellers on the other. */
export function Ladder({ id, tone, h, lead: text, items }) {
  const wide = ['w-[42%]', 'w-[68%]', 'w-[88%]', 'w-full'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,48px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ul className="grid flex-1 gap-2">{items.map(([title, line], i) => <li key={title} className="grid grid-cols-2 gap-2">
          <div className="flex justify-end"><div className={`${wide[i]} ${accents[0]} ${ink} flex min-w-fit items-center justify-end rounded-l-2xl px-[clamp(12px,2vw,34px)] py-3 max-md:w-full`}><h3 className={name}>{title}</h3></div></div>
          <div><div className={`${wide[i]} ${accents[3]} ${ink} flex h-full items-center rounded-r-2xl px-[clamp(12px,2vw,34px)] py-3 max-lg:w-full`}><p className={small}>{line}</p></div></div>
        </li>)}</ul>
      </div>
    </Section>
  );
}

/** Three notes, each pinned over its own half of a photo pair. */
export function Pairs({ id, tone, h, items, imgs }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <h2 id={id} className={`${head} ml-auto max-w-[17ch] text-right`}>{h}</h2>
        <ul className="grid flex-1 grid-cols-3 gap-[clamp(14px,2vw,34px)] max-md:grid-cols-1">{items.map((item, i) => <li key={item[0]} className={`relative flex min-h-[260px] items-center ${i === 1 ? 'lg:mt-[6svh]' : 'lg:mb-[6svh]'}`}><div className="absolute inset-0 grid grid-rows-2 gap-2 max-md:grid-cols-2 max-md:grid-rows-1"><div className="relative overflow-hidden rounded-t-[80px] rounded-b-lg"><Pic src={imgs[i]} /></div><div className="relative overflow-hidden rounded-t-lg rounded-b-[80px]"><Pic src={imgs[(i + 1) % imgs.length]} className="object-bottom" /></div></div><Item of={item} className={`relative mx-auto w-[84%] rounded-2xl p-[clamp(16px,1.8vw,30px)] text-center ${accents[i]} ${ink}`} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Three promises written as comments in a cBot. */
export function Code({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.8fr_1.3fr] items-center gap-[clamp(20px,4.4vw,80px)] max-lg:grid-cols-1`}>
        <div><h2 id={id} className={head}>{h}</h2><p className={`${lead} mt-4`}>{text}</p></div>
        <div className="overflow-hidden rounded-[clamp(16px,1.6vw,26px)] bg-[#15101a] font-mono text-white shadow-[0_30px_70px_#0000003d]">
          <p className="border-b border-white/15 px-6 py-4 text-[14px] text-white/75">Promises.cs</p>
          <ol className="grid gap-[clamp(18px,4svh,42px)] p-[clamp(18px,2.6vw,46px)]">{items.map(([title, line], i) => <li key={title} className="grid grid-cols-[2ch_1fr] gap-[clamp(12px,2vw,30px)]"><span className="text-white/60" aria-hidden="true">{i * 4 + 1}</span><div><p className={`${small} text-white/75`}>{'// '}{line}</p><h3 className="mt-1.5 text-[clamp(18px,2vw,34px)] tracking-[-.03em]"><span className="text-(--c1)">keep</span> {title.replace(' ', '_')}<span className="text-(--c2)">();</span></h3></div></li>)}</ol>
        </div>
      </div>
    </Section>
  );
}

/** Four photos. The chosen one opens wide, the others wait as slim doors. */
export function Doors({ id, tone, h, items }) {
  const open = ['has-checked:flex-[5]', 'has-checked:flex-[5]', 'has-checked:flex-[5]', 'has-checked:flex-[5]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <h2 id={id} className={huge}>{h}</h2>
        <div role="radiogroup" aria-label="Choose a step to open it" className="flex min-h-[420px] min-w-0 flex-1 gap-2 max-md:flex-col">{items.map(([title, line, img], i) => <label key={title} className={`group relative flex flex-1 cursor-pointer items-end overflow-hidden rounded-[clamp(18px,2vw,32px)] text-white transition-[flex] duration-500 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 motion-reduce:transition-none ${open[i]}`}><input type="radio" name={id} defaultChecked={i === 0} className="peer sr-only" /><Pic src={img} /><span className="absolute inset-0 bg-linear-to-t from-black/85 to-black/15" /><span className={`${name} absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap peer-checked:hidden [writing-mode:vertical-rl] max-md:static max-md:translate-x-0 max-md:p-4 max-md:[writing-mode:horizontal-tb] relative`}>{title}</span><span className="relative hidden w-full p-[clamp(18px,2.6vw,44px)] peer-checked:block"><span className={`${huge} block`}>{title}</span><span className={`${small} mt-3 block`}>{line}</span></span></label>)}</div>
      </div>
    </Section>
  );
}

/** The same task twice: how it was, how it is. */
export function BeforeAfter({ id, tone, h, rows, labels }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center gap-[clamp(20px,4.6svh,54px)]`}>
        <h2 id={id} className={`${huge} text-center`}>{h}</h2>
        <table className="w-full table-fixed border-separate border-spacing-y-2 text-left"><thead><tr>{labels.map((label, i) => <th key={label} scope="col" className={`${small} px-[clamp(12px,2.4vw,40px)] pb-2 font-normal ${i ? '' : 'opacity-80'}`}>{label}</th>)}</tr></thead><tbody>{rows.map(([before, after]) => <tr key={before}><td className="rounded-l-2xl bg-(--pm-panel) px-[clamp(12px,2.4vw,40px)] py-[clamp(14px,2.8svh,30px)] text-[clamp(15px,1.7vw,28px)] leading-tight line-through decoration-(--c1) decoration-2 max-md:align-top">{before}</td><td className={`${ink} rounded-r-2xl bg-(--c4) px-[clamp(12px,2.4vw,40px)] py-[clamp(14px,2.8svh,30px)] text-[clamp(15px,1.7vw,28px)] leading-tight font-semibold max-md:align-top`}>{after}</td></tr>)}</tbody></table>
      </div>
    </Section>
  );
}

/** Client questions in large speech bubbles, with our reply tucked under each. */
export function Bubbles({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <ul className="grid flex-1 grid-cols-3 gap-[clamp(16px,2.6vw,44px)] max-lg:grid-cols-1">{items.map(([q, a], i) => <li key={q} className={`flex flex-col ${['', 'lg:pt-[9svh]', 'lg:pt-[3svh]'][i]}`}><p className={`${ink} ${accents[i]} ${face} relative rounded-[clamp(22px,2.6vw,44px)] p-[clamp(20px,2.4vw,42px)] text-[clamp(21px,2.2vw,38px)] leading-[1.1] after:absolute after:-bottom-5 after:left-12 after:size-10 after:bg-inherit after:[clip-path:polygon(0_0,100%_0,0_100%)]`}>{q}</p><p className={`${small} mt-9 pl-12`}>{a}</p></li>)}</ul>
      </div>
    </Section>
  );
}

/** Two giant words at opposite corners, balanced by a round photo. */
export function Wedge({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={`${face} relative flex flex-1 flex-col justify-center text-[clamp(84px,min(20vw,34svh),390px)] leading-[.84]`}><span>{h[0]}</span> <span className="text-right">{h[1]}</span><span className="absolute top-[4%] right-[4%] aspect-square h-[min(44%,24vw)] overflow-hidden rounded-full max-md:top-[14%] max-md:h-[26vw]" aria-hidden="true"><Pic src={img} /></span></h2>
        <div className="flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start"><p className={lead}>{text}</p><Actions actions={actions} /></div>
      </div>
    </Section>
  );
}
