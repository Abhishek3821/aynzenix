import { accents, face, head, huge, ink, inner, Item, lead, Pic, Section } from '../kit';

const floors = [['Plan ahead', 'Choices made now should still make sense in years.', 'white-building'], ['Expand in stages', 'Ark Trader white label for brokers lets you add one market or region at a time.', 'glass-museum'], ['Document everything', 'Each setup decision is recorded for later.', 'planning-desk'], ['Onboard easily', 'New team members find their feet quickly.', 'quiet-office']];

/** A building in section, with a lift that stops on every floor. */
function Floors() {
  return (
    <Section id="ark-floors" tone="light" fit={0.66}>
      <div className={`${inner} grid grid-cols-[.8fr_1.4fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <h2 id="ark-floors" className={`${huge} self-end`}>Ark Trader White Label, Made for The Long Haul</h2>
        <div className="relative flex flex-col pr-[clamp(48px,7vw,130px)]"><ol className="flex flex-1 flex-col-reverse gap-1.5">{floors.map(([title, line, img], i) => <li key={title} className={`flex min-h-[96px] flex-1 items-stretch ${accents[i]} ${ink}`}><div className="relative w-[30%]"><Pic src={img} /></div><div className="flex flex-1 items-center gap-5 px-[clamp(14px,2vw,36px)] py-3"><span className={`${face} text-[clamp(30px,4vw,70px)] leading-none max-md:hidden`}>{i}</span><Item of={[title, line]} /></div></li>)}</ol><span className="absolute inset-y-0 right-0 w-[clamp(40px,6vw,112px)] bg-(--pd)" aria-hidden="true"><i className="absolute inset-x-[12%] top-[28%] h-[19%] bg-(--c1)" /><i className="absolute top-0 left-1/2 h-[28%] w-1 bg-(--c1)" /></span></div>
      </div>
    </Section>
  );
}

const stones = [['Fewer modules', 'Only what your brokerage truly needs.'], ['Familiar modules', 'Your team can explain how each one works.'], ['Backup modules', 'A plan ready for the day something breaks.']];

/** A stone arch: each part holds the others up. */
function Keystone() {
  const wedge = i => { const a = Math.PI * (1 + i / 5) + .012, b = Math.PI * (1 + (i + 1) / 5) - .012, p = (r, t) => `${(300 + r * Math.cos(t)).toFixed(1)} ${(310 + r * Math.sin(t)).toFixed(1)}`; return `M${p(290, a)}A290 290 0 0 1 ${p(290, b)}L${p(165, b)}A165 165 0 0 0 ${p(165, a)}Z`; };
  return (
    <Section id="ark-stones" tone="dark" fit={0.6}>
      <div className={`${inner} grid grid-cols-[1.15fr_1fr] items-end gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <svg className="w-full max-lg:order-2" viewBox="0 0 600 420" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <path key={i} d={wedge(i)} className={['fill-(--c4)', 'fill-(--c3)', 'fill-(--c1)', 'fill-(--c3)', 'fill-(--c4)'][i]} />)}<path d="M10 316H135V416H10ZM465 316H590V416H465Z" className="fill-(--c2)" /></svg>
        <div className="flex flex-col gap-[clamp(20px,5svh,56px)]"><h2 id="ark-stones" className={huge}>Simple by Design: The Ark Technologies Trading Platform</h2><ul className="grid gap-5">{stones.map(item => <li key={item[0]} className="border-t border-white/25 pt-4"><Item of={item} /></li>)}</ul></div>
      </div>
    </Section>
  );
}

const marks = [['Month 1', 'Foundation', 'Accounts, markets and permissions.'], ['Month 3', 'Routine', 'Weekly reports your team actually uses.'], ['Month 6', 'Expansion', 'A second region or a new product.'], ['Year 1', 'Review', 'We check what to keep and what to improve.']];

/** A tape measure pulled across the page. */
function Tape() {
  return (
    <Section id="ark-tape" tone="light">
      <div className={`${inner} justify-between gap-8`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="ark-tape" className={head}>Progress You Can Count in Months</h2><p className={lead}>A sample path for Ark Trader platform setup. You set the speed.</p></div>
        <ol className={`-mr-[clamp(16px,3.5vw,56px)] grid flex-1 grid-cols-4 rounded-l-[clamp(14px,1.6vw,28px)] bg-(--c1) max-lg:grid-cols-1 ${ink} lg:my-[5svh]`}>{marks.map(([time, title, line]) => <li key={time} className="relative flex flex-col justify-between gap-6 border-l-4 border-[#16131f] p-[clamp(14px,1.8vw,30px)] first:border-0 lg:pb-[13svh]"><span className={`${face} text-[clamp(30px,4vw,68px)] leading-none`}>{time}</span><Item of={[title, line]} /><span className="absolute inset-x-0 bottom-0 h-[9svh] bg-[repeating-linear-gradient(90deg,#16131f_0_2px,transparent_2px_12.5%)] max-lg:hidden" aria-hidden="true" /></li>)}</ol>
      </div>
    </Section>
  );
}

/** A floor plan with a room for every team. */
function FloorPlan() {
  const wall = 'relative flex flex-col justify-end border-[clamp(4px,.45vw,8px)] border-(--pl) p-[clamp(14px,1.8vw,32px)] -m-[clamp(2px,.23vw,4px)]';
  const door = 'after:absolute after:bg-(--pd)';
  return (
    <Section id="ark-plan" tone="dark">
      <div className={`${inner} gap-[clamp(16px,3.6svh,40px)]`}>
        <h2 id="ark-plan" className={head}>Every Team Gets Its Own Space</h2>
        <ul className="grid flex-1 grid-cols-5 grid-rows-2 max-lg:grid-cols-2 max-lg:grid-rows-3">
          <li className={`${wall} ${door} col-span-2 after:-right-2 after:bottom-6 after:h-16 after:w-4 max-lg:after:hidden`}><Item of={['Dealing', 'Prices, sessions and orders within easy reach.']} /></li>
          <li className={`${wall} ${door} bg-(--c1) text-[#16131f] after:-bottom-2 after:left-6 after:h-4 after:w-16 max-lg:after:hidden`}><Item of={['Risk', 'A calm, focused corner.']} /></li>
          <li className={`${wall} lg:col-start-4 lg:row-start-1 col-span-2 row-span-2 max-lg:col-span-1 max-lg:row-span-1`}><Item of={['Clients', 'The largest space, with everything built around it.']} size={`${face} text-[clamp(26px,4.6vw,84px)] leading-none`} /></li>
          <li className={`${wall} ${door} after:-top-2 after:left-6 after:h-4 after:w-16 max-lg:after:hidden`}><Item of={['Finance', 'Securely locked.']} /></li>
          <li className={`${wall} ${door} col-span-2 after:top-6 after:-right-2 after:h-16 after:w-4 max-lg:after:hidden`}><Item of={['Support', 'One entry to dealing, another to clients.']} /></li>
        </ul>
      </div>
    </Section>
  );
}

export default function ArkExtra() { return <><Floors /><Keystone /><Tape /><FloorPlan /></>; }
