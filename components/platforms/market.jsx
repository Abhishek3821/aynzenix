import { body, gap, inner, lead, Photo, primary, sans, Screen, secondary, slide, swipe } from './shared';

function Market({ name, text, image, className, position = '' }) {
  return (
    <li className={`relative flex min-h-0 min-w-0 flex-col justify-end overflow-hidden rounded-[clamp(18px,2vw,30px)] p-[clamp(12px,1.5vw,24px)] ${className}`}>
      <Photo name={image} className={position} />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-[#06201a] to-transparent" />
      <h3 className="relative text-[clamp(19px,2vw,34px)] font-semibold tracking-[-.03em] text-white">{name}</h3>
      <p className="relative mt-1 text-[clamp(12px,1vw,15px)] leading-[1.5] text-[#dcebe5]">{text}</p>
    </li>
  );
}

export function Markets() {
  return (
    <Screen id="market-range" tone="dark">
      <ul className={`${inner} ${gap} grid grid-cols-12 grid-rows-2 max-lg:grid-cols-2 max-lg:grid-rows-[auto_1fr_1fr_1fr]`}>
        <li className="col-span-5 flex flex-col justify-center gap-4 pr-6 max-lg:col-span-2 max-lg:pr-0 max-lg:pb-2">
          <h2 id="market-range" className={sans}>Every market, seen from one place.</h2>
          <p className={lead}>Choose the markets your clients care about and present them side by side, in one calm workspace.</p>
        </li>
        <Market name="Forex" text="The world’s currencies, around the clock on weekdays." image="market-client-partnerships" className="col-span-3 row-span-2 max-lg:col-span-1" />
        <Market name="Energy" text="Follow oil and gas as the news moves." image="market-connected-growth" className="col-span-4 max-lg:col-span-1" />
        <Market name="Indices" text="Whole economies in a single instrument." image="market-gurugram-base" position="object-[50%_40%]" className="col-span-5 max-lg:col-span-1" />
        <Market name="Metals" text="Gold, silver and the classics." image="market-client-rating" position="object-[50%_35%]" className="col-span-4 max-lg:col-span-2" />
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
            <span className={`${tab} block rounded-br-[26px]`}>Built to look</span>
            <span className={`${tab} block rounded-r-[26px] pl-[clamp(0px,3vw,48px)] text-[#17664f]`}>further,</span>
            <span className={`${tab} block rounded-r-[26px] pl-[clamp(0px,6vw,96px)]`}>not busier.</span>
          </h2>
        </div>
        <div className={`flex min-h-0 flex-col ${gap} max-lg:flex-1 max-lg:flex-row`}>
          <div className="flex flex-col gap-3 max-lg:flex-1 max-lg:justify-center">
            <p className="text-[clamp(18px,1.7vw,28px)] leading-[1.2] font-medium tracking-[-.03em]">A direction for every session</p>
            <p className={body}>Clients open the workspace, find their markets where they left them and pick up the thought they had yesterday.</p>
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
          <h2 id="market-focus" className={`${sans} max-w-[13ch]`}>Less noise. Better attention.</h2>
          <p className={lead}>A good market workspace is mostly about what it leaves out.</p>
        </div>
        <div className={`grid flex-1 grid-cols-[2.1fr_1fr_1fr] ${gap} max-lg:grid-cols-2 max-lg:grid-rows-[1.4fr_1fr]`}>
          <article className={`${card} relative overflow-hidden bg-[#c9c0ee] text-(--brand-ink) max-lg:col-span-2`}>
            <Photo name="market-budget-optimization" className="object-right" />
            <h3 className={`${name} relative max-w-[9ch]`}>Only what matters today</h3>
            <p className="relative max-w-[26ch] text-[clamp(13px,1.1vw,17px)] leading-[1.55] max-md:max-w-[20ch]">Many instruments go in. The handful your client actually follows comes out.</p>
          </article>
          <article className={`${card} bg-[#2b2540]`}>
            <h3 className={name}>A list for each idea</h3>
            <p className={body}>Group instruments by theme, session or mood, and move between them freely.</p>
          </article>
          <article className={`${card} bg-[#174b40]`}>
            <h3 className={name}>Plain words first</h3>
            <p className={`${body} text-[#d3e8e1]!`}>Names and descriptions a new client understands, without a glossary.</p>
          </article>
        </div>
      </div>
    </Screen>
  );
}

const worries = [
  ['Too much at once', 'New clients leave when the first screen shouts.', '#5b47e8', '0% 0%', 'lg:-rotate-6 lg:mt-[9svh] lg:mb-[6svh]'],
  ['Unclear costs', 'Say what a trade costs before it is placed.', '#1f7a35', '33.33% 0%', 'lg:rotate-6 lg:mt-[15svh]'],
  ['Scattered tools', 'News, watchlists and orders belong together.', '#b9500c', '66.66% 0%', 'lg:-rotate-3 lg:mb-[15svh]'],
  ['No clear way in', 'One path from sign-up to first market.', '#1768ae', '100% 0%', 'lg:rotate-6 lg:mt-[14svh] lg:mb-[1svh]'],
  ['Wrong audience', 'Beginners and professionals need different starts.', '#6a35d9', '0% 100%', 'lg:-rotate-2 lg:mt-[4svh] lg:mb-[11svh]'],
  ['Silence after', 'Keep clients informed once they are on board.', '#a83a78', '33.33% 100%', 'lg:rotate-5 lg:mt-[10svh] lg:mb-[5svh]'],
];

export function Worries() {
  return (
    <Screen id="market-worries" tone="light">
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <div className="flex items-start justify-between gap-8 max-md:flex-col max-md:gap-3">
          <h2 id="market-worries" className={`${sans} max-w-[24ch]`}>Six things we settle before launch.</h2>
          <p className={`${lead} max-w-[380px]`}>Most platforms lose people for simple reasons. We talk through each one with you first.</p>
        </div>
        <ul className={`${swipe} flex-1 md:grid md:grid-cols-3 md:gap-4 max-md:gap-3 lg:flex lg:gap-0 lg:px-6`}>
          {worries.map(([name, text, colour, position, tilt]) => (
            <li key={name} className={`${slide} ${tilt} flex min-w-0 flex-col rounded-[24px] p-[clamp(14px,1.3vw,22px)] text-white shadow-[0_18px_40px_#22203330] lg:flex-1 lg:-mx-1.5`} style={{ background: colour }}>
              <h3 className="text-[clamp(20px,1.8vw,30px)] leading-[1.08] font-medium tracking-[-.03em]">{name}</h3>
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
          <h2 id="market-closing" className="relative max-w-[11ch] text-[clamp(36px,min(6vw,11svh),104px)] leading-[1] font-semibold tracking-[-.05em]">Bring your markets together.</h2>
          <p className="relative mt-5 max-w-[46ch] text-[clamp(14px,1.2vw,18px)] leading-[1.6] text-[#d6e6ee]">Tell us which markets you offer and who you serve. We will plan the AynX Market workspace around them.</p>
          <div className="relative mt-7 flex flex-wrap gap-3">
            <a className={primary} href="/contact">Plan your workspace</a>
            <a className={`${secondary} border-white/50 bg-black/20`} href="/products/aynx-trader">See AynX Trader</a>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-[30px] bg-[#cdeef0] p-[clamp(18px,2vw,34px)] text-[#0d3540]">
          <span className="font-[Georgia,serif] text-[70px] leading-[.6] max-lg:hidden" aria-hidden="true">“</span>
          <p className="text-[clamp(18px,1.9vw,32px)] leading-[1.3] tracking-[-.02em]">We stay after launch: listening, adjusting and fixing small things before clients notice them.</p>
          <p className="text-[13px]">The Aynzenix team</p>
        </div>
      </div>
    </Screen>
  );
}
