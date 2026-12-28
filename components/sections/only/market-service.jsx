import { accents, Actions, body, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

/** A centred headline over five photos that step down and up again. */
export function Skyline({ id, tone, h, lead: text, actions, imgs }) {
  const tall = ['h-[28svh]', 'h-[36svh]', 'h-[44svh]', 'h-[36svh]', 'h-[28svh]'];
  return (
    <Section id={id} tone={tone} className="hero">
      <div className={`${inner} items-center gap-[clamp(18px,4svh,44px)] pt-[2svh] text-center`}>
        <div className="flex flex-col items-center"><h1 id={id} className={huge}>{h}</h1><p className={`${lead} mt-4`}>{text}</p><Actions actions={actions} className="mt-5 justify-center" /></div>
        <div className="flex min-h-[260px] w-full flex-1 items-end gap-[clamp(6px,1.2vw,20px)]">{imgs.map((img, i) => <div key={img} className={`relative flex-1 overflow-hidden rounded-t-[clamp(12px,1.8vw,30px)] ${tall[i]} ${i % 4 === 0 ? 'max-md:hidden' : ''}`}><Pic src={img} eager={i === 2} /></div>)}</div>
      </div>
    </Section>
  );
}

/** Three large circles that overlap where the work does. */
export function Rings({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-6`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id={id} className={huge}>{h}</h2><p className={lead}>{text}</p></div>
        <ul className="flex flex-1 items-center justify-center max-md:flex-col">
          {items.map((item, i) => <li key={item[0]} className={`flex aspect-square w-[min(37%,60svh)] flex-col items-center justify-center rounded-full p-[clamp(28px,4.4vw,80px)] text-center mix-blend-screen max-md:w-[82%] ${ink} ${accents[i]} ${i ? '-ml-[5%] max-md:-mt-[9%] max-md:ml-0' : ''} ${tone === 'light' ? 'mix-blend-multiply!' : ''}`}><Item of={item} /></li>)}
        </ul>
      </div>
    </Section>
  );
}

/** Four lines of very large type, each with a short note at the end. */
export function Lines({ id, tone, h, lead: text, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex justify-between gap-8 max-lg:flex-col max-lg:gap-3"><h2 id={id} className={`${name} max-w-[22ch]`}>{h}</h2><p className={lead}>{text}</p></div>
        <ul>{items.map(([title, line]) => <li key={title} className="flex items-baseline justify-between gap-8 border-t border-current/25 py-[clamp(10px,2svh,22px)] max-lg:flex-col max-lg:gap-1"><h3 className={`${face} text-[clamp(40px,min(8vw,13svh),136px)] leading-[.98]`}>{title}</h3><p className={`${small} w-[24ch] shrink-0`}>{line}</p></li>)}</ul>
      </div>
    </Section>
  );
}

/** Three photos cut on a slant and pushed together. */
export function Slant({ id, tone, h, items }) {
  const cut = ['lg:[clip-path:polygon(0_0,100%_0,80%_100%,0_100%)]', 'lg:-ml-[6%] lg:[clip-path:polygon(20%_0,100%_0,80%_100%,0_100%)]', 'lg:-ml-[6%] lg:[clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,3.4svh,36px)]`}>
        <h2 id={id} className={huge}>{h}</h2>
        <div className="flex min-h-[300px] flex-1 gap-1 max-md:flex-col" aria-hidden="true">{items.map(([title, , img], i) => <div key={title} className={`relative flex-1 max-lg:overflow-hidden max-lg:rounded-2xl ${cut[i]}`}><Pic src={img} /></div>)}</div>
        <ul className="grid grid-cols-3 gap-[clamp(14px,3vw,56px)] max-md:grid-cols-1">{items.map((item, i) => <li key={item[0]} className="flex gap-4"><span className={`w-2 shrink-0 rounded-full ${accents[i]}`} /><Item of={item} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** Requests narrow down from a question to an answer. */
export function Funnel({ id, tone, h, lead: text, items }) {
  const width = ['w-full', 'w-[84%] max-md:w-[94%]', 'w-[68%] max-md:w-[88%]', 'w-[52%] max-md:w-[82%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} items-center gap-[clamp(16px,3.6svh,40px)] text-center`}>
        <div><h2 id={id} className={head}>{h}</h2><p className={`${lead} mx-auto mt-3`}>{text}</p></div>
        <ol className="flex w-full flex-1 flex-col items-center gap-2">{items.map((item, i) => <li key={item[0]} className={`${width[i]} ${accents[i]} ${ink} flex flex-1 items-center justify-center gap-[clamp(12px,3vw,48px)] px-[7%] py-4 [clip-path:polygon(0_0,100%_0,calc(100%-clamp(14px,3.4vw,58px))_100%,clamp(14px,3.4vw,58px)_100%)] max-md:flex-col max-md:gap-1`}><h3 className={`${face} text-[clamp(22px,3.2vw,54px)] leading-none`}>{item[0]}</h3><p className={`${small} text-left max-md:text-center`}>{item[1]}</p></li>)}</ol>
      </div>
    </Section>
  );
}

/** An open notebook: a photo on one page, notes on the ruled page. */
export function Notebook({ id, tone, h, lead: text, items, img, alt }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-2 overflow-hidden rounded-[clamp(18px,2vw,32px)] bg-white shadow-[0_30px_70px_#0000002e] max-lg:grid-cols-1 ${ink}`}>
        <div className="relative min-h-[220px]"><Pic src={img} alt={alt} /><span className="absolute inset-y-0 right-0 w-16 bg-linear-to-l from-black/35 to-transparent" /></div>
        <div className="relative flex flex-col justify-between gap-6 bg-[repeating-linear-gradient(#fffdf6_0_37px,#cfe0ee_37px_38px)] p-[clamp(20px,3.4vw,60px)] before:absolute before:inset-y-0 before:left-[clamp(8px,1.6vw,26px)] before:w-0.5 before:bg-[#f0a0a0]">
          <div><h2 id={id} className={head}>{h}</h2><p className="mt-4 max-w-[50ch] text-[clamp(15px,1.2vw,18px)] leading-[38px]">{text}</p></div>
          <ul className="grid gap-4">{items.map((item, i) => <li key={item[0]} className={`w-fit -rotate-1 px-5 py-3 ${accents[i]} ${i === 1 ? 'ml-[14%] rotate-1' : i === 2 ? 'ml-[4%]' : ''}`}><Item of={item} /></li>)}</ul>
        </div>
      </div>
    </Section>
  );
}

/** A month of small jobs on a wall calendar. */
export function Month({ id, tone, h, lead: text, jobs }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.6fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-6"><h2 id={id} className={huge}>{h}</h2><div><p className={lead}>{text}</p><ul className="mt-5 grid gap-2.5">{jobs.map(([job], i) => <li key={job} className="flex items-center gap-3"><span className={`size-5 rounded-md ring-1 ring-current/30 ${accents[i]}`} />{job}</li>)}</ul></div></div>
        <ol className="grid grid-cols-5 gap-[clamp(4px,.6vw,10px)]" aria-label="Example month, twenty working days">
          {Array.from({ length: 20 }, (_, day) => { const job = jobs.findIndex(([, days]) => days.includes(day + 1)); return <li key={day} className={`flex min-h-[64px] flex-col justify-between rounded-[clamp(10px,1.1vw,18px)] p-[clamp(8px,1vw,16px)] ${job < 0 ? 'bg-(--pm-panel)' : `${accents[job]} ${ink}`}`}><span className="text-[clamp(15px,1.8vw,28px)] font-semibold">{day + 1}</span><span className="text-[13px] leading-tight max-md:sr-only">{job < 0 ? '' : jobs[job][0]}</span></li>; })}
        </ol>
      </div>
    </Section>
  );
}

/** Questions in two loose columns, already answered. */
export function OpenAnswers({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(20px,5svh,60px)]`}>
        <h2 id={id} className={`${huge} max-w-[14ch]`}>{h}</h2>
        <dl className="columns-2 gap-[clamp(24px,6vw,110px)] max-md:columns-1">{items.map(([q, a]) => <div key={q} className="mb-[clamp(20px,4.4svh,48px)] break-inside-avoid"><dt className={name}>{q}</dt><dd className={`${body} mt-3 max-w-[52ch] text-[clamp(15px,1.15vw,18px)]!`}>{a}</dd></div>)}</dl>
      </div>
    </Section>
  );
}
