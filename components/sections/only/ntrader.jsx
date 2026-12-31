import { accents, face, head, huge, ink, inner, Item, lead, Pic, Section, small } from '../kit';

/** A wall of six monitors that remembers its arrangement. */
function Monitors() {
  const look = ['col-span-3 row-span-2', 'col-span-2', 'col-span-1', 'col-span-1', 'col-span-2'];
  return (
    <Section id="nt-monitors" tone="light">
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <div className="grid flex-1 grid-cols-6 grid-rows-2 gap-[clamp(6px,.7vw,12px)] max-md:grid-cols-3 max-md:grid-rows-4">
          <div className={`${look[0]} flex flex-col justify-between rounded-xl border-[clamp(6px,.7vw,12px)] border-[#1a1b15] bg-(--c2) p-[clamp(16px,2.4vw,42px)] ${ink}`}><h2 id="nt-monitors" className={head}>nTrader Forex Software That Remembers</h2><p className={small}>Familiar panels, saved symbols and unchanged arrangements greet you again.</p></div>
          {[['Get comfortable', 'Sign in, then continue.'], 'coffee-desk', 'typing', ['Keep clarity', 'Tuck away extras.']].map((cell, i) => Array.isArray(cell) ? <div key={cell[0]} className={`${look[i + 1]} flex items-end rounded-xl border-[clamp(6px,.7vw,12px)] border-[#1a1b15] ${accents[i ? 3 : 0]} p-[clamp(12px,1.6vw,28px)] ${ink}`}><Item of={cell} /></div> : <div key={cell} className={`${look[i + 1]} relative overflow-hidden rounded-xl border-[clamp(6px,.7vw,12px)] border-[#1a1b15]`}><Pic src={cell} /></div>)}
        </div>
        <span className="mx-auto h-4 w-[70%] rounded-full bg-[#1a1b15]" aria-hidden="true" />
      </div>
    </Section>
  );
}

const cups = [['Ahead of opening', 'Review, prepare and decide what deserves attention.', 'h-[88%]'], ['During the rush', 'Follow your strategy.', 'h-[62%]'], ['As things slow', 'Clear up clutter.', 'h-[34%]'], ['Once it ends', 'Record lessons.', 'h-[8%]']];

/** The trading day, told by how much coffee is left. */
function Coffee() {
  return (
    <Section id="nt-coffee" tone="dark">
      <div className={`${inner} justify-between gap-8`}>
        <h2 id="nt-coffee" className={huge}>Across the Market Day</h2>
        <ol className="grid grid-cols-4 gap-[clamp(18px,3.4vw,64px)] max-lg:grid-cols-2">{cups.map(([title, line, level]) => <li key={title} className="flex flex-col gap-6"><div className="relative mr-[22%] h-[clamp(100px,30svh,280px)]" aria-hidden="true"><span className="absolute top-[18%] -right-[22%] h-1/2 w-[34%] rounded-r-full border-[clamp(8px,1vw,18px)] border-l-0 border-(--pl)" /><span className="absolute inset-0 flex items-end overflow-hidden rounded-t-lg rounded-b-[clamp(28px,4vw,74px)] border-[clamp(7px,.8vw,14px)] border-(--pl) bg-(--pd)"><i className={`w-full bg-(--c2) ${level}`} /></span></div><Item of={[title, line]} /></li>)}</ol>
      </div>
    </Section>
  );
}

const chores = [['Relabel your symbol groups', true], ['Shut unused graphs', true], ['Keep one key notification', true], ['Note the reasoning behind today’s positions', false], ['Step outdoors', false]];

/** A to-do list in poster type. */
function Chores() {
  return (
    <Section id="nt-chores" tone="light">
      <div className={`${inner} justify-between gap-6`}>
        <h2 id="nt-chores" className={head}>Weekly Reset, Ten Minutes</h2>
        <ul className="font-[Impact,Haettenschweiler,sans-serif] text-[clamp(28px,min(5.2vw,10.4svh),100px)] leading-[1.06] uppercase">{chores.map(([job, done]) => <li key={job} className="flex items-start gap-[.35em]"><span className={`mt-[.16em] grid size-[.68em] shrink-0 place-items-center border-[.07em] border-current ${done ? 'bg-(--c2)' : ''}`} aria-hidden="true">{done && <svg className="w-3/4" viewBox="0 0 24 24" fill="none" stroke="#16131f" strokeWidth="5"><path d="m3 12 6 6L21 5" /></svg>}</span><span className={done ? 'line-through decoration-[.06em] opacity-70' : ''}>{job}</span></li>)}</ul>
        <p className={lead}>An orderly screen tonight makes next week feel lighter.</p>
      </div>
    </Section>
  );
}

/** Three chairs seen from above, for three ways of working. */
function Seating() {
  const rows = [['The corner office', 'One independent trader, a broad monitor and limited notifications.', 'quiet-office'], ['The team bench', 'Several colleagues sharing identical symbol lists and labels.', 'meeting-table'], ['The daily commute', 'A mobile, a thumb and brief watchlists.', 'station']];
  return (
    <Section id="nt-seating" tone="dark">
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <h2 id="nt-seating" className={`${head} text-right`}>Choose Your Spot</h2>
        <ul className="grid flex-1 grid-rows-3 gap-[clamp(8px,.9vw,14px)]">{rows.map(([title, line, img], i) => <li key={title} className={`relative flex min-h-[130px] items-center overflow-hidden ${['lg:mr-[16%] rounded-r-[clamp(40px,8vw,160px)]', 'lg:mx-[8%] rounded-[clamp(40px,8vw,160px)]', 'lg:ml-[16%] rounded-l-[clamp(40px,8vw,160px)]'][i]}`}><Pic src={img} /><span className="absolute inset-0 bg-(--pd)/65" /><Item of={[title, line]} className={`relative px-[clamp(26px,5vw,96px)] ${['', 'mx-auto text-center', 'ml-auto text-right'][i]}`} size={`${face} text-[clamp(30px,min(5.4vw,9.6svh),96px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

export default function NtraderExtra() { return <><Monitors /><Coffee /><Chores /><Seating /></>; }
