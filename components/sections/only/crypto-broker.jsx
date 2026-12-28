import { Actions, huge, ink, inner, Item, lead, Look, name, Section, small } from '../kit';

const colours = ['#08090f', '#f7f5fc', '#b899f5', '#8fe3e0', '#f5b6d6', '#ffd27a'];
const steps = [['Sent', 'The client sends coins from a wallet.', 1], ['Seen', 'The network knows about it, but it can still change.', 2], ['Confirmed', 'New blocks are added on top. Each one makes it safer.', 4], ['Credited', 'Your rule is met and the balance appears.', 5]];

/** A deposit gathers blocks until it counts. */
export function Blocks() {
  const cube = (y, last) => <g key={y} transform={`translate(0 ${y})`}><path d="M60 0 116 28 60 56 4 28Z" fill={last ? '#ffd27a' : '#d9c8fb'} /><path d="M4 28 60 56V84L4 56Z" fill={last ? '#e0a93f' : '#b899f5'} /><path d="M116 28 60 56V84L116 56Z" fill={last ? '#c48d28' : '#8f68d8'} /></g>;
  return (
    <Look colours={colours}>
      <Section id="cb-blocks" tone="light">
        <div className={`${inner} justify-between gap-6`}>
          <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="cb-blocks" className={huge}>When does a deposit count?</h2><p className={lead}>You decide how many confirmations a coin needs. Show clients the wait, and they will not have to ask support.</p></div>
          <ol className="grid grid-cols-4 items-end gap-[clamp(12px,2.4vw,44px)] max-md:grid-cols-2 max-md:gap-y-5">{steps.map(([title, line, count], step) => <li key={title}><svg className="mx-auto block h-[40svh] w-full max-md:h-[17svh]" viewBox="0 0 120 224" preserveAspectRatio="xMidYMax meet" aria-hidden="true">{Array.from({ length: count }, (_, i) => cube(136 - i * 30, step === 3 && i === count - 1))}</svg><Item of={[title, line]} className="mt-5 border-t-2 border-[#22203333] pt-4 max-md:mt-2 max-md:pt-2" /></li>)}</ol>
        </div>
      </Section>
    </Look>
  );
}

function Week({ title, line, open }) {
  return <article className="flex flex-col gap-4"><svg className="w-full" viewBox="0 0 242 72" aria-hidden="true">{Array.from({ length: 168 }, (_, i) => { const day = Math.floor(i / 24); return <circle key={i} cx={6 + (i % 24) * 10} cy={6 + day * 10} r="3.6" fill={open(day, i % 24) ? 'var(--c2)' : '#ffffff1f'} />; })}</svg><div className="flex items-baseline justify-between gap-5 max-md:flex-col max-md:gap-1"><h3 className={name}>{title}</h3><p className={small}>{line}</p></div></article>;
}

/** Every hour of a week as a dot: forex rests, crypto does not. */
export function WeekDots() {
  return (
    <Look colours={colours}>
      <Section id="cb-week" tone="dark">
        <div className={`${inner} grid grid-cols-[.8fr_1.2fr] gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1`}>
          <div className="flex flex-col justify-between gap-5"><h2 id="cb-week" className={huge}>Saturday, 3 a.m. Still open.</h2><p className={lead}>Crypto has no closing bell, so plan for the weekend: who answers, who watches payments and what can wait until Monday.</p></div>
          <div className="flex flex-col justify-between gap-6"><Week title="A forex week" line="Rests at the weekend" open={(day, hour) => day < 4 || (day === 4 && hour < 22) || (day === 6 && hour > 21)} /><Week title="A crypto week" line="All 168 hours" open={() => true} /><p className={small}>Each dot is one hour, each row one day from Monday to Sunday. Forex hours are approximate, in UTC.</p></div>
        </div>
      </Section>
    </Look>
  );
}

/** An oversized coin rising into the last screen. */
export function BigCoin() {
  return (
    <Look colours={colours}>
      <Section id="cb-coin" tone="light" className="py-0!">
        <div className={`absolute top-[clamp(84px,12svh,110px)] left-1/2 aspect-square w-[max(104vw,150svh)] -translate-x-1/2 rounded-full bg-(--c4) shadow-[inset_0_0_0_clamp(10px,1.4vw,24px)_#e0a93f,inset_0_0_0_clamp(20px,2.4vw,42px)_#ffe2a6] max-md:w-[190vw]`} aria-hidden="true" />
        <div className={`${inner} items-center justify-center gap-[clamp(16px,3.6svh,40px)] pt-[22svh] pb-[6svh] text-center ${ink}`}><h2 id="cb-coin" className={`${huge} max-w-[9em]`}>Find your place in the world of crypto.</h2><p className={`${lead} text-[#4a3a12]!`}>Tell us where you want to begin and who you want to serve. We will talk through the first steps together.</p><Actions className="justify-center" actions={[['/contact', 'Start the conversation'], ['/turnkey/crypto-exchange', 'See Crypto Exchange']]} /></div>
      </Section>
    </Look>
  );
}
