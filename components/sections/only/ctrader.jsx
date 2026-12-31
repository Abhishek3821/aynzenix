import { accents, face, head, huge, ink, inner, Item, lead, name, Pic, Section, small } from '../kit';

const people = [['The Analyst', 'Studies depth before every entry.', 'phone-laptop'], ['The Coder', 'Turns ideas into working robots.', 'code-red'], ['The Copier', 'Tracks experienced strategy providers.', 'shared-laptop'], ['The Commuter', 'Manages open positions from a phone anywhere.', 'wing'], ['The Beginner', 'Practises on demo accounts before risking real money.', 'study-group']];

/** A rail of tall photos to slide sideways. */
function Rail() {
  return (
    <Section id="ct-rail" tone="light" className="pr-0!" fit={0.8}>
      <div className={`${inner} max-w-none! gap-[clamp(16px,3.4svh,38px)]`}>
        <div className="flex items-end justify-between gap-8 pr-[clamp(16px,3.5vw,56px)] max-lg:flex-col max-lg:items-start"><h2 id="ct-rail" className={huge}>Which Traders Will You Welcome?</h2><p className={lead}>A cTrader white label for forex brokers suits many styles, including these five.</p></div>
        <ul className="flex flex-1 snap-x gap-[clamp(10px,1.2vw,20px)] overflow-x-auto pb-4" tabIndex={0} aria-label="Kinds of trader">{people.map(([title, line, img], i) => <li key={title} className="relative flex min-h-[340px] w-[clamp(250px,29vw,480px)] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[clamp(18px,2vw,32px)]"><Pic src={img} /><div className={`${accents[i % 4]} ${ink} relative m-2.5 rounded-[clamp(12px,1.4vw,22px)] p-[clamp(14px,1.5vw,26px)]`}><Item of={[title, line]} /></div></li>)}</ul>
      </div>
    </Section>
  );
}

const elements = [['Br', 'Brand Identity', 'Name, logo and colours.'], ['Tp', 'Trader Portal', 'Signups, documents and accounts.'], ['Mm', 'Money Movement', 'Deposits and withdrawals handled.'], ['Li', 'Liquidity Access', 'Pricing from chosen providers.'], ['Ib', 'IB Network', 'Track referrals and commissions.'], ['Oh', 'Ongoing Help', 'Technical assistance after launch.']];

/** Six elements from a periodic table. */
function Elements() {
  return (
    <Section id="ct-elements" tone="dark">
      <div className={`${inner} grid grid-cols-4 grid-rows-2 gap-[clamp(8px,.9vw,16px)] max-lg:grid-cols-2 max-lg:grid-rows-[auto_repeat(3,1fr)]`}>
        <h2 id="ct-elements" className={`${head} col-span-2 self-center pr-6`}>A Complete cTrader Broker Solution</h2>
        {elements.map(([symbol, title, line], i) => <article key={symbol} className={`${accents[i % 4]} ${ink} flex min-w-0 flex-col justify-between p-[clamp(12px,1.4vw,26px)]`}><p className="flex justify-between"><span className={`${face} text-[clamp(56px,min(8.4vw,15svh),150px)] leading-[.8]`} aria-hidden="true">{symbol}</span><span className={small}>{i + 1}</span></p><Item of={[title, line]} className="mt-4" /></article>)}
      </div>
    </Section>
  );
}

/** Buyers and sellers drawn as two hillsides. */
function DepthHills() {
  return (
    <Section id="ct-depth" tone="light" className="pb-0!">
      <div className={`${inner} items-center gap-4 text-center`}><h2 id="ct-depth" className={huge}>Reading the Order Book</h2><p className={lead}>Bids gather below the current price while asks sit above it. The distance between the best two quotes is what a trader pays to enter.</p></div>
      <div className="relative -mx-[clamp(16px,3.5vw,56px)] h-[48svh]"><svg className="h-full w-full" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H120V60H240V120H330V190H420V250H500V320H570V400H0Z" className="fill-(--c3)" /><path d="M1200 40H1090V90H980V130H880V210H790V260H710V330H630V400H1200Z" className="fill-(--c4)" /><path d="M600 60V400" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" /></svg><p className={`${ink} ${name} absolute bottom-6 left-[4%]`}>Bids</p><p className={`${ink} ${name} absolute right-[4%] bottom-6`}>Asks</p><p className={`${small} absolute top-0 left-1/2 -translate-x-1/2`}>The spread</p></div>
    </Section>
  );
}

/** A sentence typed on keycaps. */
function Keycaps() {
  const rows = ['PUT EVERY', 'CHARGE', 'UP FRONT']; let n = 0;
  return (
    <Section id="ct-keys" tone="dark">
      <div className={`${inner} justify-between gap-8`}>
        <h2 id="ct-keys" className="flex flex-1 flex-col justify-center gap-[clamp(6px,.9vw,14px)]"><span className="sr-only">Put Every Charge Up Front</span>{rows.map((row, r) => <span key={row} className={`flex gap-[clamp(4px,.7vw,12px)] ${['', 'lg:pl-[5vw]', 'lg:pl-[11vw]'][r]}`} aria-hidden="true">{[...row].map((letter, i) => letter === ' ' ? <span key={i} className="w-[2vw]" /> : <span key={i} className={`${accents[n++ % 4]} ${ink} ${face} grid aspect-square w-[clamp(36px,min(9vw,17svh),160px)] place-items-center rounded-[18%] text-[clamp(24px,min(5vw,9.6svh),88px)] shadow-[inset_0_-.14em_0_#00000038]`}>{letter}</span>)}</span>)}</h2>
        <p className={`${lead} lg:ml-auto`}>Display spread, commission and overnight swap beside the order button. Clients who understand expenses before clicking tend to raise fewer disputes and trust your brokerage for longer.</p>
      </div>
    </Section>
  );
}

export default function CtraderExtra() { return <><Rail /><Elements /><DepthHills /><Keycaps /></>; }
