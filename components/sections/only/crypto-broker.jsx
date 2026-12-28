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

const week = [
  ['Monday', 'Open all day', 'New clients sign up after the weekend.'],
  ['Tuesday', 'Open all day', 'Deposits arrive from every time zone.'],
  ['Wednesday', 'Open all day', 'Support answers questions about wallets.'],
  ['Thursday', 'Open all day', 'The team reviews limits and fees.'],
  ['Friday', 'Closes at about 22:00', 'Trading carries on into the night.'],
  ['Saturday', 'Closed', 'Still open. Clients trade and withdraw.'],
  ['Sunday', 'Opens at about 22:00', 'Still open. Someone is on call.'],
];

/** One week in words: forex rests on Saturday, crypto does not. */
export function WeekPlan() {
  const cell = 'px-[clamp(8px,1.1vw,20px)] py-[clamp(7px,1.35svh,15px)] text-left align-middle';
  return (
    <Look colours={colours}>
      <Section id="cb-week" tone="dark">
        <div className={`${inner} grid grid-cols-[.7fr_1.3fr] gap-[clamp(20px,4vw,76px)] max-lg:grid-cols-1`}>
          <div className="flex flex-col justify-between gap-5"><h2 id="cb-week" className={huge}>Saturday, 3 a.m. Still open.</h2><p className={lead}>Crypto has no closing bell, so plan for the weekend: who answers, who watches payments and what can wait until Monday.</p></div>
          <div className="flex flex-col justify-between gap-4">
            <table className="w-full flex-1 border-collapse text-[clamp(13px,min(1.25vw,2.4svh),21px)] leading-[1.35]">
              <caption className="sr-only">An example week in forex and in crypto</caption>
              <thead><tr><td /><th scope="col" className={`${cell} ${name}`}>Forex</th><th scope="col" className={`${cell} ${name}`}>Crypto</th></tr></thead>
              <tbody>{week.map(([day, forex, crypto]) => <tr key={day} className={day === 'Saturday' ? `bg-(--c2) ${ink}` : 'border-t border-white/20'}><th scope="row" className={`${cell} font-semibold`}>{day}</th><td className={`${cell} ${day === 'Saturday' ? 'font-semibold' : 'text-(--brand-muted-dark)'}`}>{forex}</td><td className={`${cell} ${day === 'Saturday' ? 'font-semibold' : ''}`}>{crypto}</td></tr>)}</tbody>
            </table>
            <p className={small}>An example week. Forex hours are approximate, in UTC.</p>
          </div>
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
