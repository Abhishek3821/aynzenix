import { accents, Actions, face, gap, head, huge, ink, inner, Item, lead, Pic, Section, small } from '../kit';

/** Six plugs hang from one rail on cables of different lengths. */
export function Plugs({ id, tone, h, lead: text, items }) {
  const drop = ['lg:h-[4svh]', 'lg:h-[12svh]', 'lg:h-[4svh]', 'lg:h-[8svh]', 'lg:h-[12svh]', 'lg:h-[6svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(18px,4svh,44px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-4"><h2 id={id} className={`${head} max-w-[20ch]`}>{h}</h2><p className={lead}>{text}</p></div>
        <ul className="grid flex-1 grid-cols-6 border-t-[clamp(8px,1vw,14px)] border-(--c1) max-lg:grid-cols-2 max-lg:gap-y-6">
          {items.map((item, i) => (
            <li key={item[0]} className="flex min-w-0 flex-col items-center px-2 text-center">
              <span className={`h-6 w-1.5 ${drop[i]} ${accents[i % 4]}`} />
              <span className={`flex h-[clamp(54px,6vw,92px)] w-[clamp(44px,4.6vw,70px)] items-end justify-center gap-[24%] rounded-t-[12px] rounded-b-[26px] pb-3 ${accents[i % 4]}`} aria-hidden="true"><i className="h-1/3 w-1.5 rounded bg-[#16131f]" /><i className="h-1/3 w-1.5 rounded bg-[#16131f]" /></span>
              <Item of={item} className="mt-3" size={`${face} text-[clamp(18px,1.6vw,28px)] leading-[1.1]`} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Four boxes, each one inside the last. */
export function Nested({ id, tone, h, lead: text, items }) {
  const box = i => i < items.length && (
    <div className={`${accents[i]} ${ink} flex flex-1 flex-col gap-[clamp(12px,2.4svh,26px)] rounded-[clamp(18px,2.2vw,36px)] p-[clamp(14px,2vw,32px)] ${i ? 'lg:ml-[16%]' : ''}`}>
      <Item of={items[i]} />{box(i + 1)}
    </div>
  );
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[.8fr_1.5fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-end gap-5"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <div className="flex">{box(0)}</div>
      </div>
    </Section>
  );
}

/** A thin panorama runs edge to edge behind an oversized sentence. */
export function Panorama({ id, tone, h, items, img, note }) {
  return (
    <Section id={id} tone={tone}>
      <div className="absolute inset-x-0 top-[30%] h-[30%]"><Pic src={img} /></div>
      <div className={`${inner} justify-between gap-10`}>
        <h2 id={id} className={`${face} max-w-[15ch] text-[max(36px,calc(clamp(44px,min(8vw,15svh),148px)*var(--fit,1)))] leading-[1.06]`}><span className={`box-decoration-clone px-[.14em] ${tone === 'dark' ? 'bg-(--pd)' : 'bg-(--pl)'}`}>{h}</span></h2>
        <ul className="grid grid-cols-3 gap-[clamp(14px,3vw,56px)] max-md:grid-cols-1">{items.map((item, i) => <li key={item[0]} className={`${accents[i]} ${ink} rounded-2xl p-[clamp(14px,1.6vw,26px)]`}><Item of={item} /></li>)}{note && <li className={`${small} col-span-full -mt-1 font-semibold`}>{note}</li>}</ul>
      </div>
    </Section>
  );
}

/** Four stations on one underground line. */
export function Metro({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-6`}>
        <h2 id={id} className={huge}>{h}</h2>
        <ol className="relative grid flex-1 grid-cols-4 max-lg:grid-cols-1 max-lg:gap-6 max-lg:pt-4">
          <span className="absolute inset-x-0 top-1/2 h-[clamp(10px,1.2vw,18px)] -translate-y-1/2 rounded-full bg-(--c1) max-lg:inset-x-auto max-lg:inset-y-0 max-lg:left-[13px] max-lg:h-auto max-lg:w-2.5 max-lg:translate-y-0" />
          {items.map((item, i) => (
            <li key={item[0]} className={`relative grid min-w-0 max-lg:content-center max-lg:pl-14 lg:grid-rows-2 lg:px-3`}>
              <span className={`absolute top-1/2 left-3 size-[clamp(34px,3.4vw,54px)] -translate-y-1/2 rounded-full border-[clamp(7px,.8vw,12px)] border-[#16131f] max-lg:left-0 ${accents[(i + 1) % 4]}`} aria-hidden="true" />
              <Item of={item} className={i % 2 ? 'lg:row-start-2 lg:pt-[clamp(28px,3vw,48px)]' : 'lg:self-end lg:pb-[clamp(28px,3vw,48px)]'} size={`${face} text-[clamp(22px,2.8vw,46px)] leading-none`} />
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** Two bright ribbons of words cross the page, with what each word means underneath. */
export function Ticker({ id, tone, h, lead: text, items, imgs }) {
  const ribbon = (list, photos, look, back) => (
    <div className={`absolute left-1/2 w-[112vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden py-[clamp(8px,1.5svh,18px)] shadow-[0_18px_40px_#0b1f2a26] ${ink} ${look}`}>
      <div className="flex w-max animate-trader-tick group-hover/ribbons:[animation-play-state:paused] motion-reduce:animate-none" style={back ? { animationDirection: 'reverse' } : undefined} data-bleed>
        {[0, 1].map(copy => <div key={copy} className="flex shrink-0 items-center">{[...list, ...list, ...list].map(([word], i) => <span key={i} className={`${face} flex items-center text-[clamp(38px,min(5.6vw,9.6svh),110px)] leading-[1.12] whitespace-nowrap`}>{word}<span className="relative mx-[.34em] h-[.68em] w-[1.3em] overflow-hidden rounded-full"><Pic src={photos[i % photos.length]} /></span></span>)}</div>)}
      </div>
    </div>
  );
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-[clamp(14px,3svh,34px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-3"><h2 id={id} className={head}>{h}</h2>{text && <p className={`${lead} text-[clamp(15px,1.2vw,20px)]!`}>{text}</p>}</div>
        <div className="group/ribbons relative -mx-[50vw] min-h-[clamp(200px,40svh,400px)] flex-1 max-lg:min-h-[210px]" aria-hidden="true">{ribbon(items.slice(3), imgs.slice(0, 2), 'top-[77%] rotate-[2deg] bg-(--c2)', true)}{ribbon(items.slice(0, 3), imgs.slice(2), 'top-[23%] -rotate-[2deg] bg-(--c1)')}</div>
        <ul className="grid grid-cols-6 gap-[clamp(12px,1.6vw,30px)] max-lg:grid-cols-3 max-md:grid-cols-2">{items.map((item, i) => <li key={item[0]} className={`border-t-[5px] pt-3 ${i < 3 ? 'border-(--c1)' : 'border-(--c2)'}`}><Item of={item} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** A strip of film with four frames. */
export function Film({ id, tone, h, lead: text, items }) {
  const holes = <div className="h-[clamp(14px,1.6vw,24px)] bg-[radial-gradient(#0000_0_0)] [background:repeating-linear-gradient(90deg,transparent_0_14px,#f4f1ea_14px_34px)] [mask:linear-gradient(#000_0_0)_center/100%_60%_no-repeat]" aria-hidden="true" />;
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-6`}>
        <div className="grid grid-cols-[1.4fr_1fr] items-end gap-6 max-lg:grid-cols-1"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <div className="-mx-[clamp(16px,3.5vw,56px)] flex flex-1 flex-col gap-3 bg-[#0c0b10] py-3 text-white">
          {holes}
          <ul className="grid flex-1 grid-cols-4 gap-3 px-3 max-lg:grid-cols-2">
            {items.map(([title, line, img]) => <li key={title} className="relative flex min-h-[210px] flex-col justify-end overflow-hidden rounded-md p-[clamp(12px,1.4vw,24px)]"><Pic src={img} /><div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/70 via-35% to-transparent to-80%" /><Item of={[title, line]} className="relative" /></li>)}
          </ul>
          {holes}
        </div>
      </div>
    </Section>
  );
}

/** Systems talking to each other, line by line. `me` speaks from the right. */
export function Dialogue({ id, tone, h, lead: text, me, lines }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.3fr] items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col gap-5"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <div className="rounded-[clamp(20px,2.4vw,40px)] border border-(--pm-line) bg-(--pm-panel) p-[clamp(16px,2.4vw,40px)]">
          <ol className="grid gap-[clamp(8px,1.6svh,14px)]">{lines.map(([who, line]) => <li key={line} className={`${ink} w-fit max-w-[78%] px-5 py-[clamp(8px,1.5svh,14px)] ${small} ${who === me ? 'ml-auto rounded-[22px] rounded-br-md bg-(--c2)' : 'rounded-[22px] rounded-bl-md bg-(--c1)'}`}><b className="block text-[15px]">{who}:</b> {line}</li>)}</ol>
        </div>
      </div>
    </Section>
  );
}

/** Four photos cut into a cluster of diamonds, beside the last word. */
export function Diamonds({ id, tone, h, lead: text, actions, imgs }) {
  const at = ['top-0 left-1/4', 'top-1/4 left-1/2', 'top-1/4 left-0', 'top-1/2 left-1/4'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.1fr_1fr] items-center gap-[clamp(20px,4vw,70px)] max-lg:grid-cols-1`}>
        <div><h2 id={id} className={huge}>{h}</h2>{text && <p className={`${lead} mt-6`}>{text}</p>}<Actions actions={actions} className="mt-7" /></div>
        <div className="relative mx-auto aspect-square w-[min(100%,74svh)]" aria-hidden="true">
          {imgs.map((img, i) => <div key={img} className={`absolute size-1/2 p-[1.1%] ${at[i]}`}><div className="relative h-full w-full [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"><Pic src={img} /></div></div>)}
          <span className="absolute top-0 right-0 size-1/4 bg-(--c2) [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]" /><span className="absolute bottom-0 left-0 size-1/4 bg-(--c3) [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]" />
        </div>
      </div>
    </Section>
  );
}
