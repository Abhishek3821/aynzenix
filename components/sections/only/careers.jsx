import { accents, Actions, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** Loose photo collage with the headline laid right across it. */
export function Collage({ id, tone, h, lead: text, actions, imgs }) {
  const at = ['top-0 left-0 h-[52%] w-[34%]', 'top-[6%] left-[36%] h-[34%] w-[26%]', 'top-0 right-0 h-[60%] w-[36%]', 'bottom-0 left-[6%] h-[40%] w-[30%] max-lg:hidden'];
  return (
    <Section id={id} tone={tone} className="hero">
      <div className={`${inner} justify-end`}>
        {imgs.map((img, i) => <div key={img} className={`absolute overflow-hidden rounded-[clamp(14px,1.8vw,30px)] ${at[i]}`}><Pic src={img} eager /></div>)}
        <h1 id={id} className={`${face} relative text-right ml-auto max-w-[15ch] text-[max(36px,calc(clamp(56px,min(10.4vw,18svh),200px)*var(--fit,1)))] leading-[1.2]`}><span className="rounded-[.12em] bg-(--c1) box-decoration-clone px-[.1em]">{h}</span></h1>
        <div className="relative mt-6 ml-auto lg:w-[42%]">{text && <p className={lead}>{text}</p>}<Actions actions={actions} className="mt-5" /></div>
      </div>
    </Section>
  );
}

/** Curious plus careful plus kind equals you. */
export function Sum({ id, tone, h, items, imgs }) {
  const sign = 'text-[clamp(40px,5vw,96px)] leading-none font-bold';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={huge}>{h}</h2>
        <ul className="flex flex-1 items-center gap-[clamp(8px,1.4vw,24px)] max-lg:flex-col">{items.flatMap((item, i) => [i > 0 && <li key={`${i}+`} className={sign} aria-hidden="true">+</li>, <li key={item[0]} className={`${accents[i]} ${ink} flex aspect-square min-w-0 flex-1 flex-col justify-end p-[clamp(16px,1.8vw,32px)] max-lg:aspect-auto max-lg:w-full ${['rounded-full rounded-bl-none', 'rounded-[clamp(20px,2vw,34px)]', 'rounded-full rounded-br-none text-right'][i]}`}><Item of={item} /></li>])}<li className={sign} aria-hidden="true">=</li><li className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-[50%_50%_46%_46%] max-lg:w-[52%] max-lg:flex-none"><Pic src={imgs[0]} /></li></ul>
      </div>
    </Section>
  );
}

/** Four staff passes on lanyards. */
export function Passes({ id, tone, h, lead: text, items }) {
  const len = ['lg:pt-[3svh]', 'lg:pt-[9svh]', 'lg:pt-0', 'lg:pt-[7svh]', 'lg:pt-[2svh]'];
  return (
    <Section id={id} tone={tone} className="pt-0!">
      <div className={`${inner} grid grid-cols-[.62fr_2fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1 max-lg:pt-[100px]`}>
        <div className="flex flex-col justify-end gap-5"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ul className="grid grid-cols-5 gap-[clamp(8px,.9vw,16px)] max-lg:grid-cols-3 max-md:grid-cols-1 max-md:gap-3">{items.map(([title, line, img], i) => <li key={title} className={`flex flex-col items-center ${len[i]}`}><span className={`min-h-[6svh] w-[18%] flex-1 [clip-path:polygon(0_0,38%_0,50%_88%,62%_0,100%_0,60%_100%,40%_100%)] ${accents[i % 4]} max-lg:hidden`} aria-hidden="true" /><div className={`${ink} w-full rounded-[clamp(14px,1.4vw,24px)] bg-white p-[clamp(8px,.8vw,14px)] shadow-[0_18px_44px_#00000033]`}><span className="mx-auto mb-2.5 block h-2 w-1/4 rounded-full bg-[#16131f]/25" /><div className="relative aspect-[5/4] overflow-hidden max-md:aspect-[5/2] rounded-xl"><Pic src={img} /></div><Item of={[title, line]} className="px-1 pt-3 pb-2" size={`${face} text-[clamp(18px,1.5vw,27px)] leading-[1.05]`} /></div></li>)}</ul>
      </div>
    </Section>
  );
}

/** One path that forks three ways. */
export function Fork({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.9fr_.8fr_1fr] items-center gap-0 max-lg:grid-cols-1 max-lg:gap-8`}>
        <div><h2 id={id} className={huge}>{h}</h2>{text && <p className={`${lead} mt-5`}>{text}</p>}</div>
        <svg className="h-[76svh] w-full max-lg:hidden" viewBox="0 0 300 600" preserveAspectRatio="none" fill="none" strokeWidth="26" aria-hidden="true"><path d="M0 300C150 300 150 90 300 90" className="stroke-(--c1)" vectorEffect="non-scaling-stroke" /><path d="M0 300H300" className="stroke-(--c2)" vectorEffect="non-scaling-stroke" /><path d="M0 300C150 300 150 510 300 510" className="stroke-(--c3)" vectorEffect="non-scaling-stroke" /></svg>
        <ul className="grid h-[76svh] grid-rows-3 max-lg:h-auto max-lg:gap-3">{items.map((item, i) => <li key={item[0]} className="flex items-center"><div className={`${accents[i]} ${ink} w-full rounded-r-full py-[clamp(18px,3.6svh,40px)] pr-[18%] pl-[clamp(16px,2vw,36px)] max-lg:rounded-full max-lg:px-9`}><Item of={item} size={`${face} text-[clamp(26px,2.8vw,50px)] leading-none`} /></div></li>)}</ul>
      </div>
    </Section>
  );
}

/** Four steps written into a diary, one per line. */
export function Diary({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.7fr_1.5fr] items-stretch gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <h2 id={id} className={`${huge} self-end`}>{h}</h2>
        <ol className={`divide-y-2 divide-[#16131f]/15 rounded-[clamp(14px,1.6vw,26px)] border-t-[clamp(16px,2.2vw,34px)] border-(--c2) bg-white ${ink} grid px-[clamp(16px,2.6vw,46px)]`}>{items.map(([title, line], i) => <li key={title} className="grid grid-cols-[clamp(58px,8vw,140px)_1fr] items-center gap-4 py-[clamp(14px,2.4svh,26px)]"><span className={`${face} text-[clamp(22px,2.6vw,46px)] text-(--brand-primary)`}>{i + 1}</span><Item of={[title, line]} /></li>)}</ol>
      </div>
    </Section>
  );
}

/** Moments of an example day around a clock face; `at` holds the hour of each dot. */
export function Clock({ id, tone, h, lead: text, hours, at }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_auto_1fr] items-center gap-[clamp(18px,3.6vw,64px)] max-lg:grid-cols-1`}>
        <div className="self-start"><h2 id={id} className={head}>{h}</h2>{text && <p className={`${lead} mt-4`}>{text}</p>}</div>
        <svg className="mx-auto w-[min(40vw,66svh)] max-lg:w-[70%]" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" className="fill-(--c1)" />{hours.map(([time], i) => { const a = (at[i] % 12) * Math.PI / 6 - Math.PI / 2; return <circle key={time} cx={100 + 78 * Math.cos(a)} cy={100 + 78 * Math.sin(a)} r="11" className={['fill-(--c2)', 'fill-(--c3)', 'fill-(--c4)', 'fill-white', 'fill-(--c2)'][i]} stroke="#16131f" strokeWidth="2" />; })}<path d="M100 100V46M100 100 138 122" stroke="#16131f" strokeWidth="8" strokeLinecap="round" /><circle cx="100" cy="100" r="7" fill="#16131f" /></svg>
        <ol className="grid gap-[clamp(12px,2.8svh,30px)]">{hours.map(([time, line]) => <li key={time} className="grid gap-1.5"><span className={`${face} block text-[clamp(20px,2vw,34px)] leading-[1.1]`}>{time}</span><span className={small}>{line}</span></li>)}</ol>
      </div>
    </Section>
  );
}

/** Short replies to nervous questions, one lifted out. */
export function Reassure({ id, tone, h, items }) {
  const [first, ...rest] = items;
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.1fr_1fr] gap-[clamp(16px,2.4vw,42px)] max-lg:grid-cols-1`}>
        <div className={`${ink} flex flex-col justify-between gap-10 rounded-[clamp(24px,2.8vw,48px)] bg-(--c4) p-[clamp(20px,3.4vw,60px)]`}><h2 id={id} className={head}>{h}</h2><div><h3 className={`${face} text-[clamp(28px,min(3.6vw,6.8svh),66px)] leading-[1.05]`}>{first[0]}</h3><p className={`${small} mt-5 max-w-[40ch]`}>{first[1]}</p></div></div>
        <ul className="grid">{rest.map(item => <li key={item[0]} className="flex items-center border-b border-current/20 py-5 last:border-0"><Item of={item} /></li>)}</ul>
      </div>
    </Section>
  );
}
