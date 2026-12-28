import { accents, face, head, huge, ink, inner, Item, Pic, Section, small } from '../kit';

const team = [['Clients', 'One place to trade.'], ['Dealers', 'A clear view of the day.'], ['Support', 'Answers close at hand.'], ['Partners', 'Their own way in.'], ['Finance', 'Records that agree.'], ['Your brand', 'On every screen.']];

/** Six knots on a climbing rope. */
function Rope() {
  return (
    <Section id="vx-rope" tone="light" className="pt-0! pb-0!">
      <div className={`${inner} grid grid-cols-[1fr_auto_1fr] gap-x-[clamp(14px,2.6vw,48px)] py-[clamp(88px,13svh,112px)] max-lg:grid-cols-[auto_1fr]`}>
        <span className="absolute inset-y-0 left-1/2 w-[clamp(14px,1.4vw,24px)] -translate-x-1/2 bg-[repeating-linear-gradient(-55deg,var(--c1)_0_10px,#16131f_10px_13px)] max-lg:left-[22px]" aria-hidden="true" />
        <h2 id="vx-rope" className={`${face} text-[clamp(38px,min(5.4vw,10svh),96px)] leading-[1.02] tracking-[-.03em] max-w-[6.2em] lg:absolute lg:top-[clamp(88px,13svh,112px)] lg:left-0 max-lg:col-start-2 max-lg:mb-6`}>Your brokerage, roped together.</h2>
        {team.map((item, i) => <div key={item[0]} className="contents"><span className="grid size-[clamp(38px,3.8vw,62px)] place-items-center self-center max-lg:col-start-1 lg:col-start-2" aria-hidden="true"><i className={`relative h-3/4 w-full rounded-full border-[5px] border-[#16131f] ${accents[i % 4]}`} /></span><div className="self-center py-[clamp(6px,1.4svh,16px)] lg:col-start-3"><Item of={item} /></div></div>)}
      </div>
    </Section>
  );
}

/** Kit laid out on a cloth before the climb. */
function FlatLay() {
  const place = ['col-span-3 row-span-2', 'col-span-2', 'col-span-2', 'col-span-4'];
  return (
    <Section id="vx-pack" tone="dark">
      <div className={`${inner} grid grid-cols-7 grid-rows-[auto_1fr_1fr_1fr] gap-[clamp(10px,1.2vw,20px)] max-lg:flex!`}>
        <h2 id="vx-pack" className={`${head} col-span-7 pb-3`}>Pack for the climb.</h2>
        {[['Accounts', 'Decide the types you will offer.'], ['Markets', 'Choose what clients can trade.'], ['People', 'Give each role its access.'], ['Practice', 'Run a full day on demo.']].map((item, i) => <article key={item[0]} className={`${place[i]} ${accents[i]} ${ink} flex flex-1 flex-col justify-end p-[clamp(16px,2vw,36px)] ${['rounded-[clamp(30px,4vw,70px)] rounded-tl-none', 'rounded-full px-[clamp(30px,3vw,56px)]!', 'rounded-lg', 'rounded-[clamp(30px,4vw,70px)] rounded-br-none'][i]}`}><Item of={item} /></article>)}
        <div className="relative col-span-3 overflow-hidden rounded-[clamp(20px,2vw,34px)] max-lg:hidden"><Pic src="van-road" /></div>
        <p className={`${small} col-span-4 self-end`}>Everything else can be sent up later. These four cannot wait until launch day.</p>
      </div>
    </Section>
  );
}

const camps = [['Base camp', 'Choose the setup', 'lg:left-[1%] lg:bottom-[27%]'], ['Camp one', 'Invite your team', 'lg:left-[21%] lg:bottom-[50%]'], ['Camp two', 'Open to a few clients', 'lg:left-[42%] lg:bottom-[66%]'], ['Summit', 'Open to everyone', 'lg:right-[3%] lg:bottom-[98%]']];

/** The route to launch as a mountain in profile. */
function Profile() {
  return (
    <Section id="vx-profile" tone="light" className="pb-0!">
      <div className={inner}>
        <h2 id="vx-profile" className={`${huge} max-w-[8em]`}>Rest at every camp.</h2>
        <div className="relative mt-auto h-[56svh] max-lg:mt-6 max-lg:h-auto max-lg:flex-1"><svg className="absolute inset-x-[calc(50%-50vw)] bottom-0 h-full w-screen max-lg:hidden" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true"><path d="M0 420V360L140 320 260 330 380 230 470 250 640 170 720 190 900 60 1020 20 1200 90V420Z" className="fill-(--c1)" /><path d="M0 420V400L200 380 420 310 600 320 760 230 960 180 1200 250V420Z" className="fill-(--pd)" /></svg><ol className="max-lg:grid max-lg:gap-3 max-lg:pb-6">{camps.map(([title, line, at], i) => <li key={title} className={`${at} ${ink} flex items-start gap-3 lg:absolute max-lg:rounded-2xl max-lg:p-5 ${['max-lg:bg-(--c1)', 'max-lg:bg-(--c2)', 'max-lg:bg-(--c3)', 'max-lg:bg-(--c4)'][i]}`}><svg className="w-[clamp(30px,2.8vw,46px)] shrink-0" viewBox="0 0 40 34" aria-hidden="true"><path d="M20 2 38 32H2Z" className={['fill-(--c2)', 'fill-(--c3)', 'fill-(--c4)', 'fill-(--c2)'][i]} stroke="#16131f" strokeWidth="3" strokeLinejoin="round" /><path d="m20 14 7 18H13Z" fill="#16131f" /></svg><Item of={[title, line]} /></li>)}</ol></div>
      </div>
    </Section>
  );
}

const points = [['North', 'Where you want to be in a year.', 'items-start justify-center text-center'], ['East', 'What starts tomorrow.', 'items-center justify-end text-right'], ['South', 'What keeps you grounded: rules and records.', 'items-end justify-center text-center'], ['West', 'What you have already learned.', 'items-center justify-start']];

/** A compass with a question in each direction. */
function Compass() {
  return (
    <Section id="vx-compass" tone="dark">
      <h2 id="vx-compass" className={`${head} lg:absolute lg:top-[13svh] lg:left-[clamp(16px,3.5vw,56px)] lg:max-w-[6em]`}>Four questions before you set off.</h2>
      <div className={`${inner} max-lg:gap-5 max-lg:pt-6`}>
        <svg className="absolute top-1/2 left-1/2 w-[min(46svh,40vw)] -translate-1/2 max-lg:static max-lg:mx-auto max-lg:w-[52vw] max-lg:translate-0" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 8" /><path d="M100 4 116 100H84Z" className="fill-(--c1)" /><path d="M196 100 100 116V84Z" className="fill-(--c2)" /><path d="M100 196 84 100H116Z" className="fill-(--c3)" /><path d="M4 100 100 84V116Z" className="fill-(--c4)" /><circle cx="100" cy="100" r="12" className="fill-(--pd)" /></svg>
        <ul className="lg:absolute lg:inset-0 max-lg:grid max-lg:gap-4">{points.map(([title, line, place]) => <li key={title} className={`flex ${place} lg:pointer-events-none lg:absolute lg:inset-0 max-lg:justify-start max-lg:text-left`}><Item of={[title, line]} className="lg:w-[24%]" size={`${face} text-[clamp(26px,3.2vw,56px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

export default function VertexExtra() { return <><Rope /><FlatLay /><Profile /><Compass /></>; }
