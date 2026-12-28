import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** A signpost with four arms. */
export function Signpost({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.6fr_1.5fr] gap-8 max-lg:grid-cols-1`}>
        <h2 id={id} className={huge}>{h}</h2>
        <ul className="relative flex flex-col justify-evenly gap-4 before:absolute before:-inset-y-10 before:left-1/2 before:w-[clamp(14px,1.6vw,28px)] before:-translate-x-1/2 before:bg-current/30">{items.map(([title, line, img], i) => <li key={title} className={`relative flex w-[78%] items-center gap-5 py-[clamp(12px,2.2svh,24px)] max-md:w-[94%] ${accents[i]} ${ink} ${i % 2 ? 'ml-auto flex-row-reverse pr-[clamp(12px,1.4vw,24px)] pl-[clamp(34px,5vw,84px)] [clip-path:polygon(0_50%,clamp(24px,3.4vw,58px)_0,100%_0,100%_100%,clamp(24px,3.4vw,58px)_100%)]' : 'pr-[clamp(34px,5vw,84px)] pl-[clamp(12px,1.4vw,24px)] [clip-path:polygon(0_0,calc(100%-clamp(24px,3.4vw,58px))_0,100%_50%,calc(100%-clamp(24px,3.4vw,58px))_100%,0_100%)]'}`}><span className="relative aspect-square w-[clamp(56px,6.4vw,110px)] shrink-0 overflow-hidden rounded-full"><Pic src={img} /></span><Item of={[title, line]} className="flex-1" /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Study cards that turn over when pressed. */
export function StudyCards({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4.4svh,52px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ul className="grid flex-1 grid-cols-4 gap-[clamp(10px,1.4vw,24px)] max-lg:grid-cols-2 max-md:grid-cols-1">{items.map(([title, line], i) => <li key={title} className="flex"><details open={i === 0} className={`group flex w-full flex-col rounded-[clamp(16px,1.6vw,28px)] shadow-[inset_0_0_0_3px_var(--card)] open:bg-(--card) open:text-[#16131f]`} style={{ '--card': `var(--c${i + 1})` }}><summary className="flex h-full cursor-pointer list-none flex-col justify-between gap-6 p-[clamp(18px,2vw,34px)] [&::-webkit-details-marker]:hidden"><span className={`${face} text-[clamp(26px,3vw,52px)] leading-none`}>{title}</span><span className={`${small} group-open:hidden`}>Press to see the meaning</span></summary><p className="px-[clamp(18px,2vw,34px)] pb-[clamp(18px,2vw,34px)] text-[clamp(16px,1.6vw,26px)] leading-snug">{line}</p></details></li>)}</ul>
      </div>
    </Section>
  );
}

/** Four overlapping app windows, each one step ahead of the last. */
export function Cascade({ id, tone, h, items }) {
  const at = ['lg:mr-[45%]', 'lg:mr-[30%] lg:ml-[15%]', 'lg:mr-[15%] lg:ml-[30%]', 'lg:ml-[45%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner}`}>
        <h2 id={id} className={`${head} lg:absolute lg:top-0 lg:right-0 lg:max-w-[9em] lg:text-right max-lg:mb-6`}>{h}</h2>
        <ol className="flex flex-1 flex-col justify-center gap-3 lg:-space-y-6 lg:gap-0">{items.map(([title, line], i) => <li key={title} className={`${at[i]} relative overflow-hidden rounded-[clamp(12px,1.2vw,22px)] bg-white shadow-[0_18px_44px_#00000033] ${ink}`}><p className={`${accents[i]} flex items-center gap-1.5 px-4 py-2.5`} aria-hidden="true">{[0, 1, 2].map(k => <i key={k} className="size-2.5 rounded-full bg-[#16131f]/45" />)}</p><div className="flex items-baseline gap-5 px-[clamp(16px,2vw,36px)] pt-[clamp(12px,2.4svh,26px)] pb-[clamp(20px,5svh,54px)]"><span className={`${face} text-[clamp(30px,3.6vw,62px)] leading-none text-(--brand-primary)`}>{i + 1}</span><Item of={[title, line]} /></div></li>)}</ol>
      </div>
    </Section>
  );
}

/** Six moments snake across two rows, joined by arrows. */
export function Snake({ id, tone, h, items, img, alt }) {
  const order = ['', '', '', 'lg:order-6', 'lg:order-5', 'lg:order-4'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,3.6svh,42px)]`}>
        <div className="flex items-center justify-between gap-6"><h2 id={id} className={head}>{h}</h2><div className="relative aspect-[2/1] w-[min(26vw,360px)] shrink-0 overflow-hidden rounded-full max-md:hidden"><Pic src={img} alt={alt} /></div></div>
        <ol className="grid flex-1 grid-cols-3 gap-[clamp(26px,3.4vw,58px)] max-lg:grid-cols-2 max-md:gap-3">{items.map((item, i) => <li key={item[0]} className={`${order[i]} ${accents[i % 4]} ${ink} relative flex flex-col justify-end rounded-[clamp(16px,1.6vw,28px)] p-[clamp(14px,1.8vw,32px)]`}><Item of={item} />{i < 5 && <svg className={`absolute hidden w-[clamp(20px,2.6vw,44px)] text-(--brand-ink) lg:block ${tone === 'dark' ? 'text-white!' : ''} ${i === 2 ? '-bottom-[clamp(24px,3.1vw,52px)] left-1/2 rotate-90' : i < 2 ? 'top-1/2 -right-[clamp(23px,3vw,51px)]' : 'top-1/2 -left-[clamp(23px,3vw,51px)] rotate-180'}`} viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12H36M26 3l10 9-10 9" /></svg>}</li>)}</ol>
      </div>
    </Section>
  );
}

/** Which product suits which kind of business. */
export function Matrix({ id, tone, h, lead: text, columns, rows }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-6`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={head}>{h}</h2><p className={lead}>{text}</p></div>
        <table className="w-full table-fixed border-separate border-spacing-1.5 text-[clamp(13px,1.3vw,21px)]"><thead><tr><th className="w-[27%]"><span className="sr-only">Product</span></th>{columns.map(c => <th key={c} scope="col" className="pb-3 align-bottom leading-tight">{c}</th>)}</tr></thead><tbody>{rows.map(([product, href, level], r) => <tr key={product}><th scope="row" className="text-left"><a href={href} className={`${face} text-[clamp(16px,2.1vw,36px)] underline decoration-2 underline-offset-6`}>{product}</a></th>{level.map((value, i) => <td key={columns[i]} className="h-[clamp(50px,9svh,90px)] rounded-xl bg-(--pm-panel) p-1.5 text-center"><span className={`${value === 2 ? `${accents[r % 4]} ${ink}` : value ? 'border-2 border-current/40' : ''} grid h-full place-items-center rounded-lg text-[clamp(12px,1.1vw,17px)] leading-tight`}>{['–', 'Often', 'Start here'][value]}</span></td>)}</tr>)}</tbody></table>
      </div>
    </Section>
  );
}

/** A help search with its results already showing. */
export function Finder({ id, tone, h, query, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} items-center justify-center gap-[clamp(18px,4svh,48px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <div className={`${ink} w-full max-w-[1080px] overflow-hidden rounded-[clamp(20px,2.4vw,40px)] bg-white shadow-[0_30px_80px_#00000047]`}><p className="flex items-center gap-4 border-b-2 border-[#16131f]/15 px-[clamp(18px,2.6vw,46px)] py-[clamp(14px,2.8svh,30px)] text-[clamp(20px,2.4vw,40px)]"><svg className="w-[1.1em] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15.500 15.500 6 6" /></svg>{query}<span className="h-[1.1em] w-0.5 bg-(--brand-primary)" aria-hidden="true" /></p><ul>{items.map(([q, a, href]) => <li key={q} className="border-b border-[#16131f]/10 last:border-0"><a href={href} className="block px-[clamp(18px,2.6vw,46px)] py-[clamp(12px,2.2svh,24px)] no-underline hover:bg-(--c1)/35"><h3 className={name}>{q}</h3><p className={`${small} mt-1`}>{a}</p></a></li>)}</ul></div>
      </div>
    </Section>
  );
}

/** An open book. The last page is an invitation. */
export function OpenBook({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center`}><div className={`${ink} mx-auto grid w-full max-w-[1300px] grid-cols-2 [perspective:1800px] max-lg:grid-cols-1 lg:h-[68svh]`}><div className="relative overflow-hidden rounded-l-[16px] shadow-[0_30px_70px_#0000004d] max-lg:h-[26svh] max-lg:rounded-t-[16px] max-lg:rounded-bl-none lg:origin-right lg:[transform:rotateY(9deg)]"><Pic src={img} /></div><div className="flex flex-col justify-between gap-8 rounded-r-[16px] bg-linear-to-r from-[#e6dcc6] to-[#fffaf0] to-15% p-[clamp(24px,4vw,72px)] shadow-[0_30px_70px_#0000004d] max-lg:rounded-b-[16px] max-lg:rounded-tr-none lg:origin-left lg:[transform:rotateY(-9deg)]"><h2 id={id} className={huge}>{h}</h2><div><p className={`${lead} text-current!`}>{text}</p><Actions actions={actions} className="mt-6" /></div></div></div></div>
    </Section>
  );
}
