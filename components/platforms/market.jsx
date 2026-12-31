import { body, gap, inner, lead, Photo, primary, sans, Screen, secondary, slide, swipe } from './shared';

function Market({ name, text, image, className, position = '' }) {
  return (
    <li className={`relative flex min-h-0 min-w-0 flex-col justify-end overflow-hidden rounded-[clamp(18px,2vw,30px)] p-[clamp(12px,1.5vw,24px)] ${className}`}>
      <Photo name={image} className={position} />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-[#06201a] to-transparent" />
      <h3 className="relative text-[clamp(19px,2vw,34px)] font-semibold tracking-[-.03em] text-white">{name}</h3>
      <p className="relative mt-1 text-[clamp(13px,1.05vw,16px)] leading-[1.45] text-[#dcebe5]">{text}</p>
    </li>
  );
}

export function Markets() {
  return (
    <Screen id="market-range" tone="dark">
      <ul className={`${inner} ${gap} grid grid-cols-12 grid-rows-2 max-lg:grid-cols-2 max-lg:grid-rows-[auto_1fr_1fr]`}>
        <li className="col-span-5 flex flex-col justify-center gap-4 pr-6 max-lg:col-span-2 max-lg:pr-0 max-lg:pb-2">
          <h2 id="market-range" className={sans}>A global markets trading platform in one view.</h2>
          <p className={lead}>Offer a platform to track global markets in real time, with every instrument your traders follow shown side by side.</p>
        </li>
        <Market name="Currency pairs" text="Major, minor and exotic pairs, open through the working week." image="market-client-partnerships" className="col-span-3 row-span-2 max-lg:col-span-1 max-lg:row-span-1" />
        <Market name="Stock indices" text="Follow a country’s economy through one benchmark number." image="market-gurugram-base" position="object-[50%_40%]" className="col-span-4 max-lg:col-span-1" />
        <Market name="Digital assets" text="Bitcoin, Ethereum and other coins, available at any hour." image="market-connected-growth" position="object-[50%_35%]" className="col-span-5 max-lg:col-span-1" />
        <Market name="Commodities" text="Gold, silver, oil and gas with live price moves." image="market-client-rating" position="object-[50%_35%]" className="col-span-4 max-lg:col-span-1" />
      </ul>
    </Screen>
  );
}

export function Perspective() {
  const tab = 'w-fit bg-(--brand-paper) pr-[clamp(16px,2.4vw,40px)] pb-[clamp(4px,1svh,12px)]';
  return (
    <Screen id="market-perspective" tone="light">
      <div className={`${inner} ${gap} grid grid-cols-[1fr_clamp(240px,23vw,360px)] max-lg:flex`}>
        <div className="relative min-h-0 overflow-hidden rounded-[30px] max-lg:flex-[2] max-lg:basis-0">
          <Photo name="market-unified-team" alt="A glass and stone workspace overlooking a city" />
          <h2 id="market-perspective" className="relative text-[clamp(31px,min(5.2vw,9.5svh),88px)] leading-[1.08] font-medium tracking-[-.05em]">
            <span className={`${tab} block rounded-br-[26px]`}>An online trading{' '}</span>
            <span className={`${tab} block rounded-r-[26px] pl-[clamp(0px,3vw,48px)] text-[#17664f]`}>workspace built{' '}</span>
            <span className={`${tab} block rounded-r-[26px] pl-[clamp(0px,6vw,96px)]`}>for focus.</span>
          </h2>
        </div>
        <div className={`flex min-h-0 flex-col ${gap} max-lg:flex-1 max-lg:flex-row`}>
          <div className="flex flex-col gap-3 max-lg:flex-1 max-lg:justify-center">
            <p className="text-[clamp(18px,1.7vw,28px)] leading-[1.2] font-medium tracking-[-.03em]">Ready every time they log in</p>
            <p className={body}>Traders sign in to a customizable trading workspace that remembers their layout, lists and charts, so they can continue where they stopped.</p>
          </div>
          <div className="relative min-h-[120px] flex-1 overflow-hidden rounded-[30px]"><Photo name="market-growth-planning" alt="A green compass on a stone plinth" /></div>
        </div>
      </div>
    </Screen>
  );
}

export function Focus() {
  const card = 'flex min-h-0 flex-col justify-between gap-4 rounded-[26px] p-[clamp(16px,2vw,34px)]';
  const name = 'text-[clamp(20px,2.1vw,36px)] leading-[1.12] font-medium tracking-[-.03em]';
  return (
    <Screen id="market-focus" tone="dark">
      <div className={`${inner} gap-[clamp(16px,4svh,40px)]`}>
        <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3">
          <h2 id="market-focus" className={`${sans} max-w-[20ch]`}>A market analysis platform that cuts the clutter.</h2>
          <p className={lead}>Good analysis tools depend as much on what they hide as on what they show.</p>
        </div>
        <div className={`grid flex-1 grid-cols-[2.1fr_1fr_1fr] ${gap} max-lg:grid-cols-2 max-lg:grid-rows-[1.4fr_1fr]`}>
          <article className={`${card} relative overflow-hidden bg-[#c9c0ee] text-(--brand-ink) max-lg:col-span-2`}>
            <Photo name="market-budget-optimization" className="object-right" />
            <h3 className={`${name} relative max-w-[11ch]`}>Focus on the day’s key moves</h3>
            <p className="relative max-w-[26ch] text-[clamp(13px,1.1vw,17px)] leading-[1.55] max-md:max-w-[20ch]">Hundreds of symbols sit behind the screen, while traders see only the few they track.</p>
          </article>
          <article className={`${card} bg-[#2b2540]`}>
            <h3 className={name}>Watchlists for every plan</h3>
            <p className={body}>Our trading platform with market watchlist tools lets traders group symbols by theme, session or strategy and switch lists in a tap.</p>
          </article>
          <article className={`${card} bg-[#174b40]`}>
            <h3 className={name}>Clear labels throughout</h3>
            <p className={`${body} text-[#d3e8e1]!`}>Every symbol has a readable name and a short note, so newcomers understand it without looking anything up.</p>
          </article>
        </div>
      </div>
    </Screen>
  );
}

const worries = [
  ['Crowded first screen', 'A busy opening page pushes new users away.', '#5b47e8', '0% 0%', 'lg:-rotate-6 lg:mt-[9svh] lg:mb-[6svh]'],
  ['Hidden charges', 'Show spreads and fees before an order is confirmed.', '#1f7a35', '33.33% 0%', 'lg:rotate-6 lg:mt-[15svh]'],
  ['Split-up tools', 'Keep news, watchlists and order tickets in one place.', '#b9500c', '66.66% 0%', 'lg:-rotate-3 lg:mb-[15svh]'],
  ['Confusing onboarding', 'Give users one simple path from registration to first trade.', '#1768ae', '100% 0%', 'lg:rotate-6 lg:mt-[14svh] lg:mb-[1svh]'],
  ['One size for all', 'Beginners and experts need different starting screens.', '#6a35d9', '0% 100%', 'lg:-rotate-2 lg:mt-[4svh] lg:mb-[11svh]'],
  ['No follow-up', 'Keep communicating once traders have joined.', '#a83a78', '33.33% 100%', 'lg:rotate-5 lg:mt-[10svh] lg:mb-[5svh]'],
];

export function Worries() {
  return (
    <Screen id="market-worries" tone="light">
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <div className="flex items-start justify-between gap-8 max-md:flex-col max-md:gap-3">
          <h2 id="market-worries" className={`${sans} max-w-[24ch]`}>Six launch checks for your all in one trading platform.</h2>
          <p className={`${lead} max-w-[380px]`}>Traders usually leave for ordinary reasons. We review each one with you before go-live.</p>
        </div>
        <ul className={`${swipe} flex-1 md:grid md:grid-cols-3 md:gap-4 max-md:gap-3 lg:flex lg:gap-0 lg:px-6`}>
          {worries.map(([name, text, colour, position, tilt]) => (
            <li key={name} className={`${slide} ${tilt} flex min-w-0 flex-col rounded-[24px] p-[clamp(14px,1.3vw,22px)] text-white shadow-[0_18px_40px_#22203330] lg:flex-1 lg:-mx-1 lg:pr-[clamp(18px,1.8vw,30px)]`} style={{ background: colour }}>
              <h3 className="text-[clamp(20px,1.65vw,28px)] leading-[1.08] font-medium tracking-[-.03em]">{name}</h3>
              <p className="mt-2 mb-4 text-[clamp(13px,1vw,15px)] leading-[1.45]">{text}</p>
              <div className="mt-auto min-h-[120px] w-full flex-1 rounded-[14px] bg-[length:400%_200%]" style={{ backgroundImage: 'url(/images/platforms/market-campaign-challenges-atlas.webp)', backgroundPosition: position }} />
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

export function Closing() {
  return (
    <Screen id="market-closing" tone="dark">
      <div className={`${inner} ${gap} grid grid-cols-[3fr_1fr] max-lg:flex`}>
        <div className="relative flex min-h-0 flex-col justify-end overflow-hidden rounded-[30px] p-[clamp(20px,4vw,64px)] max-lg:flex-[2]">
          <Photo name="market-growth-partner" alt="Two colleagues reviewing their work late in the evening" className="object-[70%_50%]" />
          <div className="absolute inset-0 bg-linear-to-r from-[#04202e] via-[#04202ea0] to-transparent max-md:bg-linear-to-t" />
          <h2 id="market-closing" className="relative max-w-[12ch] text-[clamp(36px,min(6vw,11svh),104px)] leading-[1] font-semibold tracking-[-.05em]">Bring every market together.</h2>
          <p className="relative mt-5 max-w-[46ch] text-[clamp(14px,1.2vw,18px)] leading-[1.6] text-[#d6e6ee]">Tell us which markets you offer and who you serve. We will shape AynX Market so your clients can trade forex indices and digital assets in one workspace.</p>
          <div className="relative mt-7 flex flex-wrap gap-3">
            <a className={primary} href="/contact">Plan your workspace</a>
            <a className={`${secondary} border-white/50 bg-black/20`} href="/products/aynx-trader">See AynX Trader</a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-[30px] bg-[#cdeef0] p-[clamp(18px,2vw,34px)] text-[#0d3540]">
          <span className="font-[Georgia,serif] text-[70px] leading-[.6] max-lg:hidden" aria-hidden="true">“</span>
          <p className="text-[clamp(18px,1.65vw,28px)] leading-[1.3] tracking-[-.02em]">Our support continues after go-live, with regular check-ins and quick fixes for minor issues before users spot them.</p>
          <p className="text-[13px]">The Aynzenix team</p>
        </div>
      </div>
    </Screen>
  );
}
