import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** Headline words share the screen with photo windows of the same height. */
export function Windows({ id, tone, h, lead: text, actions, imgs }) {
  const [a, b, c] = h; const cell = 'relative overflow-hidden rounded-[clamp(18px,2.4vw,44px)]';
  const word = `${face} flex items-center text-[clamp(38px,min(9.4vw,17svh),176px)] leading-[.9]`;
  return (
    <Section id={id} tone={tone} className="hero">
      <div className={`${inner} gap-[clamp(8px,1vw,18px)]`}>
        <h1 id={id} className="grid flex-1 grid-rows-3 gap-[clamp(8px,1vw,18px)]">
          <span className="flex gap-[clamp(10px,2vw,36px)]"><span className={word}>{a}</span> <span className={`${cell} flex-1`}><Pic src={imgs[0]} eager /></span></span>
          <span className="flex gap-[clamp(10px,2vw,36px)]"><span className={`${cell} w-[22%]`}><Pic src={imgs[1]} eager /></span> <span className={`${word} text-(--c1)`}>{b}</span> <span className={`${cell} flex-1 max-md:hidden`}><Pic src={imgs[2]} eager /></span></span>
          <span className={word}>{c}</span>
        </h1>
        <div className="flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start">{text && <p className={lead}>{text}</p>}<Actions actions={actions} /></div>
      </div>
    </Section>
  );
}

/** Four folders with their tabs showing. */
export function Folders({ id, tone, h, lead: text, items }) {
  const tab = ['ml-0', 'ml-[24%]', 'ml-[48%]', 'ml-[72%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,48px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ul className="flex flex-1 flex-col">{items.map(([title, line], i) => <li key={title} className={`relative flex flex-1 flex-col ${ink} ${i ? '-mt-[clamp(14px,2svh,22px)]' : ''}`}><h3 className={`${name} ${tab[i]} ${accents[i]} w-[27%] rounded-t-2xl px-[clamp(12px,1.6vw,28px)] pt-3 pb-1 max-md:w-fit max-md:min-w-[27%] max-md:ml-0`}>{title}</h3><p className={`${small} ${accents[i]} flex-1 rounded-2xl rounded-t-none px-[clamp(12px,1.6vw,28px)] pt-2 pb-[clamp(26px,4svh,44px)] shadow-[0_-6px_18px_#0000001f]`}><span className={`${tab[i]} block max-md:ml-0`}>{line}</span></p></li>)}</ul>
      </div>
    </Section>
  );
}

/** Four lit windows in one tall building. */
export function Facade({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone} className="pb-0!">
      <div className={`${inner} grid grid-cols-[.7fr_1.5fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="self-center max-lg:pb-2"><h2 id={id} className={huge}>{h}</h2><p className={`${lead} mt-5`}>{text}</p></div>
        <ul className="grid grid-cols-2 gap-[clamp(12px,1.6vw,28px)] rounded-t-[clamp(20px,2.4vw,38px)] bg-(--c1) p-[clamp(16px,2.2vw,40px)] pb-0">{items.map(([title, line, img]) => <li key={title} className={`flex min-h-0 flex-col ${ink}`}><div className="relative min-h-[110px] flex-1 overflow-hidden rounded-t-[999px] border-[clamp(5px,.5vw,9px)] border-(--pl) before:absolute before:inset-y-0 before:left-1/2 before:z-10 before:w-[clamp(4px,.5vw,8px)] before:-translate-x-1/2 before:bg-(--pl)"><Pic src={img} /></div><Item of={[title, line]} className="-mx-1.5 border-t-[10px] border-(--pl) pt-3 pb-[clamp(12px,2.4svh,26px)] pl-1.5" /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Large running prose with the three habits marked in it. */
export function Highlighter({ id, tone, h, lead: text, items }) {
  const mark = ['from-(--c1)', 'from-(--c2)', 'from-(--c3)'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center gap-[clamp(22px,5svh,60px)]`}>
        <h2 id={id} className={head}>{h}</h2>
        <div className={`${face} grid gap-[clamp(16px,3.4svh,40px)] text-[clamp(24px,min(3.7vw,6.4svh),62px)] leading-[1.22]`}>{text && <p>{text}</p>}{items.map(([title, line], i) => <p key={title}><span className={`${mark[i]} bg-linear-to-r to-transparent to-100% box-decoration-clone px-[.2em] ${tone === 'light' ? '' : ink}`}>{title}</span> <span className="opacity-80">{line}</span></p>)}</div>
      </div>
    </Section>
  );
}

/** Three round notes hold hands along a string, with photos in the gaps. */
export function Beads({ id, tone, h, items, imgs }) {
  const bead = 'relative aspect-square w-[min(25%,46svh)] shrink-0 overflow-hidden max-md:w-[62%]';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={`${huge} text-center`}>{h}</h2>
        <ul className="flex flex-1 items-center justify-center max-md:flex-col [&>*+*]:-ml-[2.4%] max-md:[&>*+*]:-mt-5 max-md:[&>*+*]:ml-0">{items.flatMap((item, i) => [<li key={item[0]} className={`${bead} ${accents[i]} ${ink} flex flex-col items-center justify-center rounded-full p-[3.4%] text-center`}><Item of={item} /></li>, imgs[i] && <li key={imgs[i]} aria-hidden="true" className={`${bead} z-10 w-[min(17%,32svh)]! rounded-[30%] max-md:hidden`}><Pic src={imgs[i]} /></li>])}</ul>
      </div>
    </Section>
  );
}

/** A linked chain: word, photo, word, photo. */
export function Chain({ id, tone, h, lead: text, links }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ol className="flex h-[clamp(240px,46svh,460px)] max-lg:h-auto max-lg:flex-col">{links.map(([title, line, img], i) => <li key={title} className={`relative flex min-w-0 flex-1 max-lg:min-h-[150px]`}><div className={`relative w-1/2 overflow-hidden ${i % 2 ? '' : 'rounded-l-full'} ${accents[i]}`}><Pic src={img} /></div><div className={`${accents[i]} ${ink} flex w-1/2 flex-col justify-center p-[clamp(10px,1.2vw,22px)] ${i % 2 ? 'rounded-r-full pr-[4%]' : ''} max-lg:rounded-r-full max-lg:pr-7`}><Item of={[title, line]} size={`${face} text-[clamp(18px,1.4vw,27px)] leading-[1.1]`} /></div></li>)}</ol>
      </div>
    </Section>
  );
}

/** A wall of snapshots with the heading hung among them. */
export function Wall({ id, tone, h, imgs, note }) {
  const span = ['', 'col-span-2 row-span-2', '', 'row-span-2', '', '', 'col-span-2', '', ''];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid auto-rows-fr grid-flow-dense grid-cols-6 gap-[clamp(6px,.8vw,14px)] max-lg:auto-rows-[110px] max-lg:grid-cols-3`}>
        <h2 id={id} className={`${head} col-span-2 row-span-2 flex items-center pr-4 max-lg:col-span-3`}>{h}</h2>
        {imgs.map((img, i) => <div key={img} className={`relative min-h-[90px] overflow-hidden rounded-[clamp(12px,1.2vw,22px)] ${span[i] ?? ''}`}><Pic src={img} /></div>)}
        <p className={`${small} ${ink} col-span-2 flex items-end rounded-[clamp(12px,1.2vw,22px)] bg-(--c2) p-[clamp(14px,1.6vw,28px)]`}>{note}</p>
      </div>
    </Section>
  );
}

/** The company's details as an open file: four entries on one sheet. */
export function Profile({ id, tone, eyebrow, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.8fr_1.5fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-6"><p className={`${name} w-fit rounded-full bg-(--c1) px-5 py-2.5 ${ink}`}>{eyebrow}</p><h2 id={id} className={huge}>{h}</h2></div>
        <dl className={`${ink} grid content-stretch rounded-[clamp(20px,2.4vw,38px)] bg-white px-[clamp(18px,3vw,52px)] shadow-[0_24px_60px_#0000001f]`}>{items.map(([title, line], i) => <div key={title} className="grid grid-cols-[clamp(14px,1.4vw,22px)_1fr_1.35fr] items-center gap-x-[clamp(12px,1.8vw,30px)] border-b-2 border-[#16131f]/12 py-[clamp(14px,2.6svh,30px)] last:border-0 max-md:grid-cols-[14px_1fr]"><span className={`aspect-square rounded-full ${accents[i]}`} aria-hidden="true" /><dt className={name}>{title}</dt><dd className={`${small} max-md:col-start-2 max-md:mt-2`}>{line}</dd></div>)}</dl>
      </div>
    </Section>
  );
}
