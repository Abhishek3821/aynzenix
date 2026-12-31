import { accents, face, head, huge, inner, Item, lead, name, Pic, Section, small } from '../kit';

const faders = [['Layout', 'Charts, headlines and orders in one frame.', 'h-[82%]'], ['Watchlists', 'The symbols each user chooses to follow.', 'h-[56%]'], ['Access', 'Which markets show up for which group.', 'h-[70%]'], ['Pricing feeds', 'Quotes streamed from your liquidity partners.', 'h-[40%]']];

/** Four faders on a mixing desk. */
function Mixer() {
  return (
    <Section id="market-mixer" tone="dark" fit={0.72}>
      <div className={`${inner} grid grid-cols-[.8fr_1.4fr] gap-[clamp(20px,4vw,72px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-5"><h2 id="market-mixer" className={huge}>A forex and crypto trading platform you can shape.</h2><p className={lead}>Adjust features for one client group and tone them down for another, while the remaining layout stays clean.</p></div>
        <ul className="grid grid-cols-4 gap-[clamp(12px,2vw,36px)] rounded-[clamp(20px,2.4vw,40px)] bg-(--pm-panel) p-[clamp(18px,2.6vw,46px)] max-md:grid-cols-2">{faders.map(([title, line, level], i) => <li key={title} className="flex flex-col gap-5"><div className="relative mx-auto min-h-[150px] w-[clamp(10px,1vw,16px)] flex-1 rounded-full bg-white/15" aria-hidden="true"><span className={`absolute inset-x-0 bottom-0 rounded-full ${level} ${accents[i]}`}><i className={`absolute -top-3 left-1/2 h-[clamp(26px,3vw,44px)] w-[clamp(54px,5.4vw,90px)] -translate-x-1/2 rounded-lg ${accents[i]} shadow-lg after:absolute after:inset-x-2 after:top-1/2 after:h-0.5 after:bg-[#16131f]`} /></span></div><Item of={[title, line]} /></li>)}</ul>
      </div>
    </Section>
  );
}

/** The day as an arc the sun travels along. */
function SunPath() {
  return (
    <Section id="market-day" tone="light" fit={0.72}>
      <div className={`${inner} items-center justify-between gap-6 text-center`}>
        <svg className="w-full flex-1 max-md:max-h-[34svh]" viewBox="0 0 1200 420" aria-hidden="true"><path d="M60 400A540 370 0 0 1 1140 400" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" /><path d="M0 402H1200" stroke="currentColor" strokeWidth="3" /><circle cx="165" cy="190" r="46" className="fill-(--c2)" /><circle cx="600" cy="72" r="68" className="fill-(--c2)" /><circle cx="1035" cy="190" r="46" className="fill-(--c3)" /><circle cx="1055" cy="176" r="42" className="fill-(--pl)" /></svg>
        <h2 id="market-day" className={`${huge} -mt-[37svh] mb-[13svh] max-w-[16ch] max-md:my-0`}>How traders use AynX Market each day.</h2>
        <ul className="grid w-full grid-cols-3 gap-6 pt-[3svh] max-md:grid-cols-1">{[['Before work', 'An AI powered market analysis platform summarises what shifted while they slept.'], ['Lunch break', 'Check a short list of favourite symbols.'], ['After hours', 'Save notes and set alerts for the next day.']].map(item => <li key={item[0]}><Item of={item} size={`${face} text-[clamp(26px,3.2vw,54px)] leading-none`} /></li>)}</ul>
      </div>
    </Section>
  );
}

const list = [['Gold', 'XAUUSD', '0,30 14,22 28,26 42,12 56,16 70,6', 'Rising'], ['Pound sterling', 'GBPUSD', '0,10 14,14 28,8 42,20 56,18 70,28', 'Falling'], ['US 500 index', 'US500', '0,20 14,18 28,22 42,18 56,20 70,18', 'Flat'], ['Ethereum', 'ETHUSD', '0,32 14,20 28,28 42,8 56,18 70,4', 'Active']];

/** A short watchlist, written the way people talk. */
function Watch() {
  return (
    <Section id="market-watch" tone="dark">
      <div className={`${inner} justify-between gap-7`}>
        <h2 id="market-watch" className={head}>Search by name; see the ticker.</h2>
        <ul className="grid flex-1">{list.map(([title, ticker, points, mood], i) => <li key={title} className="grid grid-cols-[1.4fr_1fr_1fr] items-center gap-5 border-t border-white/20 py-3 max-md:grid-cols-[1fr_auto]"><h3 className={`${face} text-[clamp(32px,min(5.4vw,10svh),96px)] leading-none`}>{title}</h3><svg className="h-[clamp(40px,8svh,86px)] w-full max-md:hidden" viewBox="0 0 70 36" preserveAspectRatio="none" fill="none" aria-hidden="true"><polyline points={points} strokeWidth="4" strokeLinejoin="round" className={['stroke-(--c1)', 'stroke-(--c2)', 'stroke-(--c3)', 'stroke-(--c4)'][i]} vectorEffect="non-scaling-stroke" /></svg><p className={`${small} text-right`}><b className="block">{mood}</b>{ticker}</p></li>)}</ul>
        <p className={lead}>Sample list with invented price changes. Traders type everyday names, so the platform shows everyday names.</p>
      </div>
    </Section>
  );
}

/** Two round lenses, near and far. */
function Binoculars() {
  return (
    <Section id="market-lens" tone="light">
      <div className={`${inner} justify-between gap-6`}>
        <div className="mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center max-md:flex-col max-md:gap-3">{[['misty-hills', 'Wide view', 'Spot which markets are open and what is scheduled on the economic calendar.'], ['forest-light', 'Close view', 'A single chart with clean space around it for focused analysis.']].map(([img, title, line], i) => <figure key={img} className={`flex min-w-0 flex-1 flex-col items-center gap-4 text-center ${i ? '-ml-[2%] max-md:ml-0' : ''}`}><div className="relative aspect-square w-[min(100%,52svh)] overflow-hidden rounded-full border-[clamp(12px,1.6vw,28px)] border-(--pd) max-md:w-[min(64%,26svh)]"><Pic src={img} /></div><figcaption><b className={name}>{title}</b><span className={`${small} mt-1.5 block`}>{line}</span></figcaption></figure>)}</div>
        <h2 id="market-lens" className={`${head} text-center`}>A forex crypto and indices trading platform for wide and close views.</h2>
      </div>
    </Section>
  );
}

export default function MarketExtra() { return <><Mixer /><SunPath /><Watch /><Binoculars /></>; }
