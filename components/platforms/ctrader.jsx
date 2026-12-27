import { body, Cutout, gap, inner, lead, Photo, primary, sans, Screen, secondary, slide, swipe } from './shared';

export function Hero() {
  return (
    <Screen id="ctrader-heading" tone="dark" className="hero isolate bg-[#b9c4ff]! pt-[clamp(76px,11svh,96px)]!">
      <div className={`${inner} max-w-none!`}>
        <div className="absolute inset-0 rounded-[clamp(26px,3vw,48px)] bg-[#17162b] [background-image:radial-gradient(ellipse_at_75%_45%,#5a45c4,transparent_60%)]" />
        {/* The step cut out of the lower-left corner. */}
        <div className="absolute bottom-0 left-0 h-[17%] w-[54%] bg-[#b9c4ff] [clip-path:polygon(0_0,86%_0,100%_100%,0_100%)] max-lg:hidden" />
        <div className="absolute bottom-0 left-0 flex h-[calc(17%-14px)] w-[51%] items-center gap-[clamp(18px,3vw,56px)] rounded-[26px] bg-[#17162b] px-[clamp(18px,3vw,52px)] [clip-path:polygon(0_0,88%_0,100%_100%,0_100%)] max-lg:hidden">
          {['See the depth', 'Build your own tools', 'Follow a strategy'].map(text => <span key={text} className="text-[clamp(14px,1.25vw,20px)] text-[#dcdcff]">{text}</span>)}
        </div>
        <div className="relative grid flex-1 grid-cols-[1.15fr_1fr] max-lg:flex max-lg:flex-col">
          <div className="p-[clamp(20px,4vw,72px)] lg:pb-[20svh]">
            <h1 id="ctrader-heading" className="text-[clamp(38px,min(6.2vw,11.5svh),112px)] leading-[1] font-normal tracking-[-.055em]">Precision, in plain sight.</h1>
            <p className={`${lead} mt-5 border-l-2 border-[#a68cff] pl-5 text-[#d5d3ee]!`}>cTrader shows traders the depth behind a price, on a clean and modern screen. We help you offer it under your own name.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className={`${primary} bg-linear-to-r from-[#8bb4ff] to-[#dba4ff] text-[#17162b]!`} href="/contact">Discuss cTrader</a>
              <a className={`${secondary} text-white`} href="#ctrader-arches">Look closer</a>
            </div>
          </div>
          <div className="relative min-h-0 flex-1"><Cutout name="ctrader-prototype-testing" alt="A phone with floating panels and a tick" eager className="p-[clamp(8px,2.5svh,28px)]" /></div>
        </div>
      </div>
    </Screen>
  );
}

const arches = [
  ['Deep', 'Traders can see the volume waiting at each price, not only the best one.', 'ctrader-accounts', '#ff9fa6', '#5a1118'],
  ['In step', 'Layouts and settings follow the trader from desktop to web to phone.', 'ctrader-offline', '#97b9d0', '#0f2f45'],
  ['Clear', 'Costs and order details are shown before the trade is sent.', 'ctrader-payments', '#ea86b8', '#4f0c30'],
];

export function Arches() {
  return (
    <Screen id="ctrader-arches" tone="light" className="bg-white!">
      <div className={`${inner} gap-[clamp(14px,3.5svh,38px)]`}>
        <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3">
          <h2 id="ctrader-arches" className={`${sans} max-w-[16ch]`}>Nothing hidden behind the price.</h2>
          <p className={`${lead} max-w-[400px]`}>That is why careful traders ask for it by name.</p>
        </div>
        <ul className={`${swipe} flex-1 gap-[clamp(10px,1.8vw,30px)] md:grid md:grid-cols-3`}>
          {arches.map(([name, text, image, colour, ink]) => (
            <li key={name} className={`${slide} relative isolate flex min-w-0 flex-col items-center overflow-hidden rounded-[clamp(60px,9vw,150px)] px-[clamp(20px,2.6vw,48px)] pt-[clamp(22px,4svh,46px)] pb-[clamp(14px,3svh,30px)] text-center`} style={{ background: colour, color: ink }}>
              <div className="absolute top-[52%] left-1/2 -z-10 h-[120%] w-[130%] -translate-x-1/2 rounded-[50%] bg-[#fdf8f2]" />
              <h3 className="text-[clamp(26px,2.9vw,50px)] font-semibold tracking-[-.045em]">{name}</h3>
              <p className="mt-2 max-w-[30ch] text-[clamp(14px,1.1vw,17px)] leading-[1.45]">{text}</p>
              <div className="relative mt-3 min-h-0 w-full flex-1"><Cutout name={image} /></div>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

const icon = { depth: 'M8 14h44M8 26h34M8 38h24M8 50h14', code: 'M20 16 6 30l14 14M40 16l14 14-14 14M34 10l-8 40', copy: 'M20 20h32v32H20zM8 40V8h32', api: 'M14 30h32M14 30a6 6 0 1 1-12 0 6 6 0 0 1 12 0M58 30a6 6 0 1 1-12 0 6 6 0 0 1 12 0M30 14v32' };
function Tile({ name, text, d, className = '' }) {
  return (
    <div className={`flex min-h-0 flex-col justify-between gap-3 rounded-[18px] bg-[#262626] p-[clamp(14px,1.7vw,30px)] text-white ${className}`}>
      <svg className="size-[clamp(24px,2.6vw,46px)]" viewBox="0 0 60 60" fill="none" stroke="#c6f135" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
      <div><h3 className="text-[clamp(17px,1.6vw,27px)] leading-[1.1] font-medium tracking-[-.03em]">{name}</h3><p className="mt-1.5 text-[clamp(12px,1vw,15px)] leading-[1.45] text-[#c5c5c5]">{text}</p></div>
    </div>
  );
}

export function Tiles() {
  return (
    <Screen id="ctrader-tiles" tone="dark" className="bg-black!">
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <h2 id="ctrader-tiles" className={`${sans} text-center`}>For people who like to look inside.</h2>
        <div className={`grid flex-1 grid-cols-[1fr_1.1fr_1fr] grid-rows-2 ${gap} max-lg:grid-cols-2 max-lg:grid-rows-[1.1fr_1fr_1fr]`}>
          <Tile name="Market depth" text="Several views of the volume behind each price." d={icon.depth} />
          <div className="relative row-span-2 grid min-h-0 place-items-center overflow-hidden rounded-[18px] max-lg:order-first max-lg:col-span-2 max-lg:row-span-1">
            <Photo name="ctrader-hero-components" alt="Glass interface panels floating above a dark desk" />
            <svg className="absolute top-[24%] h-[52%]" viewBox="0 0 100 100" aria-hidden="true"><path d="M82 30A38 38 0 1 0 82 70" fill="none" stroke="#c6f135" strokeWidth="22" /></svg>
          </div>
          <Tile name="cBots" text="Automated strategies and indicators, written in C#." d={icon.code} />
          <Tile name="cTrader Copy" text="Strategy following is part of the platform itself." d={icon.copy} />
          <Tile name="Open API" text="A door for your own apps and services to connect." d={icon.api} />
        </div>
      </div>
    </Screen>
  );
}

export function Stairs() {
  const card = 'flex min-h-0 flex-col gap-3 rounded-[28px] p-[clamp(16px,2vw,36px)] max-md:flex-1';
  const name = 'text-[clamp(21px,2.2vw,38px)] leading-[1.08] tracking-[-.04em]';
  const number = 'text-[clamp(38px,4.6vw,84px)] leading-[.9] tracking-[-.06em]';
  return (
    <Screen id="ctrader-stairs" tone="light">
      <div className={`${inner} ${gap}`}>
        <h2 id="ctrader-stairs" className={`${sans} font-normal! max-w-[16ch] lg:absolute lg:right-0 lg:left-[34.5%] lg:max-w-none`}>From your brand to their screen.</h2>
        <ol className={`grid flex-1 grid-cols-3 ${gap} max-md:flex max-md:flex-col`}>
          <li className={`${card} justify-between border border-(--pm-line) bg-white md:mt-[4svh] md:mb-[22svh]`}>
            <div><h3 className={name}>We listen</h3><p className={`${body} mt-2`}>Who are your traders, what do they trade and which regions are you serving?</p></div>
            <span className={`${number} max-md:hidden`}>1</span>
          </li>
          <li className={`${card} bg-[#b9efac] md:mt-[17svh]`}>
            <span className={`${number} max-md:hidden`}>2</span>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[20px]"><Photo name="ctrader-design-system" alt="A tablet showing interface parts and colours" /></div>
            <div><h3 className={name}>We dress it</h3><p className="mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.5] text-[#28471f]">Your name, colours and account types take their place in the platform.</p></div>
          </li>
          <li className={`${card} justify-between bg-[#dcff45] md:mt-[33svh]`}>
            <div><h3 className={name}>You open</h3><p className="mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.5] text-[#424c10]">Clients download, sign in and start. We stay close while they do.</p></div>
            <span className={`${number} max-md:hidden`}>3</span>
          </li>
        </ol>
      </div>
    </Screen>
  );
}

// left, top, width, height in percent of the canvas
const cluster = [
  ['sirix-banking-app', 0, 6, 14, 26], ['ctrader-hero', 16, 0, 15, 40], ['ctrader-accounts', 3, 40, 19, 38, '#d5ebe5', true],
  ['ctrader-hero-mobile-design', 24, 48, 13, 40], ['ctrader-offline', 9, 83, 12, 17, '#f3ddd6', true], ['vertex-mobile-first', 39, 50, 20, 46],
  ['ctrader-hero-responsive', 61, 42, 15, 38], ['ctrader-app-signups', 78, 38, 18, 58], ['ctrader-payments', 62, 83, 13, 17, '#e6e6df', true], ['ctrader-design-system', 84, 2, 16, 31],
];

export function Cluster() {
  return (
    <Screen id="ctrader-cluster" tone="dark" className="bg-[#101f2b]!">
      <div className={inner}>
        <div className="relative z-10 lg:absolute lg:top-[3%] lg:left-[35%] lg:w-[50%]">
          <h2 id="ctrader-cluster" className={sans}>One idea, on every device.</h2>
          <p className={`${lead} mt-3`}>Traders move around. Their charts, templates and watchlists should be waiting wherever they arrive.</p>
        </div>
        <div className="relative mt-6 flex-1 max-md:grid max-md:auto-rows-fr max-md:grid-cols-2 max-md:gap-3 lg:mt-0">
          {cluster.map(([name, left, top, width, height, colour, cut], i) => (
            <div key={name} className={`relative overflow-hidden rounded-[clamp(20px,2.4vw,42px)] md:absolute md:top-(--top) md:left-(--left) md:h-(--height) md:w-(--width) ${i > 5 ? 'max-md:hidden' : ''}`} style={{ '--left': `${left}%`, '--top': `${top}%`, '--width': `${width}%`, '--height': `${height}%`, background: colour }}>
              {cut ? <Cutout name={name} className="p-[8%]" /> : <Photo name={name} />}
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

export function Closing() {
  return (
    <Screen id="ctrader-closing" tone="light" className="bg-white!">
      <div className={`${inner} gap-[clamp(14px,4svh,44px)] text-[#1d5b57]`}>
        <h2 id="ctrader-closing" className="text-center font-[Georgia,serif] text-[clamp(32px,min(5vw,9.5svh),88px)] leading-[1.04] tracking-[-.04em] text-balance">Offer the platform careful traders ask for.</h2>
        <div className={`grid flex-1 grid-cols-2 ${gap} max-md:grid-cols-1 max-md:grid-rows-[1fr_auto]`}>
          <div className="relative min-h-0 overflow-hidden rounded-[30px]"><Photo name="ark-ui-planning" alt="Two colleagues planning at a table covered with printed layouts" /></div>
          <div className="flex flex-col justify-center rounded-[30px] bg-[#c9f3f4] p-[clamp(20px,4vw,72px)]">
            <h3 className="font-[Georgia,serif] text-[clamp(25px,3vw,54px)] leading-[1.1] tracking-[-.03em]">Start with a conversation, not a contract.</h3>
            <p className="mt-4 max-w-[48ch] text-[clamp(14px,1.2vw,18px)] leading-[1.6] text-[#2f5f5e]">Tell us about your traders. We will explain what cTrader needs, what we can prepare and what the first weeks look like.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className={`${primary} bg-[#1d5b57]! hover:bg-[#123f3c]!`} href="/contact">Discuss cTrader</a>
              <a className={`${secondary} border-[#1d5b57]`} href="/platforms/mt5">Compare with MT5</a>
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}
