import { body, Cutout, gap, inner, lead, Photo, primary, sans, Screen, secondary, serif } from './shared';

const light = 'font-normal! tracking-[-.05em]';

export function Hero() {
  return (
    <Screen id="ark-heading" tone="dark" className="hero isolate bg-[#0d1033]!">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[29%] rounded-t-[clamp(40px,6vw,110px)] bg-[#2f64f0]" />
      <div className={`${inner} grid grid-cols-[1fr_1.05fr] gap-[clamp(10px,3vw,56px)] max-lg:flex`}>
        <div className="flex flex-col justify-between gap-6 max-lg:contents">
          <div className="lg:pt-[5svh]">
            <h1 id="ark-heading" className={`${serif} text-[clamp(33px,min(4.5vw,8.8svh),84px)]! leading-[1.04]!`}>Ark Trading Platform: Steady Technology for Brokers in It for the Long Run</h1>
            <p className={`${lead} mt-5 text-[#cfd3ef]!`}>Our Ark trading platform suits brokerages that think in years, not weeks. Aynzenix handles launch, branding and daily upkeep.</p>
          </div>
          <div className="flex flex-wrap gap-3 pb-[3svh] max-lg:order-last max-lg:pb-0">
            <a className={`${secondary} border-transparent bg-white text-[#0d1033] hover:bg-[#dfe6ff]!`} href="/contact">Discuss Ark Trading</a>
            <a className={`${secondary} border-white/60 text-white`} href="#ark-work">See how we work</a>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 560" aria-hidden="true"><circle cx="350" cy="90" r="72" fill="#ffd20a" /><circle cx="150" cy="260" r="130" fill="#24248f" /><circle cx="440" cy="280" r="150" fill="#f3962b" /></svg>
          <Cutout name="ark-hero" alt="A laptop, tablet and phone with a shield and a speed dial" eager />
        </div>
      </div>
    </Screen>
  );
}

export function Work() {
  return (
    <Screen id="ark-work" tone="light" className="bg-[#fff9e6]!">
      <div className={`${inner} grid grid-cols-[1fr_1.7fr] gap-[clamp(14px,3vw,56px)] max-lg:flex`}>
        <div className="flex flex-col justify-between gap-5">
          <h2 id="ark-work" className={`${sans} ${light}`}>Ark Trading Platform for Brokers Starts With Your Workflow</h2>
          <div>
            <p className={lead}>We meet the people who will run the system daily before a single setting is changed.</p>
            <ul className="mt-5 text-[clamp(15px,1.3vw,21px)] leading-[1.9] text-[#1f4fd6] max-lg:mt-3 max-lg:leading-[1.6]">
              <li>Dealers and risk managers</li><li>Support agents</li><li>Compliance officers</li><li>Sales and introducing brokers</li>
            </ul>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="250" cy="380" r="200" fill="#24248f" /><circle cx="440" cy="310" r="300" fill="#2f64f0" /><circle cx="730" cy="480" r="150" fill="#f3962b" /><circle cx="820" cy="80" r="46" fill="#ffd20a" /></svg>
          <div className="absolute top-[6%] right-[4%] h-[52%] w-[56%] overflow-hidden rounded-[24px] border-[5px] border-[#fff9e6]"><Photo name="ark-ui-planning" alt="Two colleagues planning over printed layouts" /></div>
          <div className="absolute bottom-[5%] left-[2%] h-[52%] w-[60%] overflow-hidden rounded-[24px] border-[5px] border-[#fff9e6]"><Photo name="ark-testing" alt="Two colleagues trying a layout on several screens" /></div>
        </div>
      </div>
    </Screen>
  );
}

const parts = [
  ['Client accounts', 'Account types and terms for every client group.', '#2f64f0', '#fff', 'M20 12a8 8 0 1 1 0 16 8 8 0 0 1 0-16M6 50a14 14 0 0 1 28 0M40 16a6 6 0 1 1 0 12M42 36a12 12 0 0 1 12 14'],
  ['Instruments', 'Forex, indices, commodities and bullion, offered as you choose.', '#f3962b', '#2b1700', 'M30 6a24 24 0 1 1 0 48 24 24 0 0 1 0-48M6 30h48M30 6c-16 14-16 34 0 48M30 6c16 14 16 34 0 48'],
  ['Payments', 'Simple deposit and withdrawal flows for client funds.', '#fff', '#0d1033', 'M8 18h44v30H8zM8 26h44M16 40h10'],
  ['Access control', 'Permissions that follow each person’s job role.', '#ffd20a', '#2b2300', 'M30 6l20 8v14c0 14-9 22-20 26-11-4-20-12-20-26V14zM21 30l7 7 12-14'],
  ['Assistance', 'A real team to reach when something seems off.', '#7fa0ff', '#0d1033', 'M10 34v-6a20 20 0 0 1 40 0v6M10 32h8v14h-8zM42 32h8v14h-8zM46 46c0 6-6 8-14 8'],
];

export function Circles() {
  return (
    <Screen id="ark-parts" tone="dark" className="bg-[#0d1033]!">
      <div className={`${inner} justify-between gap-[clamp(14px,4svh,40px)]`}>
        <h2 id="ark-parts" className={`${sans} ${light} max-w-[22ch] lg:text-[clamp(40px,min(4.6vw,9svh),80px)]!`}>Five Core Modules in One Enterprise Trading Platform</h2>
        <ul className={`grid grid-cols-5 items-end ${gap} max-lg:flex max-lg:flex-1 max-lg:flex-col max-lg:items-stretch max-lg:justify-between`}>
          {parts.map(([name, text, colour, ink, path], i) => (
            <li key={name} className={`flex flex-col gap-[clamp(10px,3svh,28px)] max-lg:flex-1 max-lg:flex-row max-lg:items-center max-lg:gap-4 ${i % 2 ? 'lg:pb-[9svh]' : ''}`}>
              <div className="lg:min-h-[96px] lg:px-2">
                <h3 className="text-[clamp(20px,1.9vw,32px)] font-medium tracking-[-.03em]">{name}</h3>
                <p className={`${body} mt-1.5 text-[#bfc4e6]!`}>{text}</p>
              </div>
              <div className="grid aspect-square lg:mx-auto w-full place-items-center rounded-full lg:max-w-[34svh] max-lg:order-first max-lg:w-[clamp(72px,12svh,150px)] max-lg:shrink-0" style={{ background: colour }}>
                <svg className="w-[34%]" viewBox="0 0 60 60" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

const around = [
  ['Quick to open', 'Accounts load without a frustrating wait.', '#f3962b', 'lg:col-start-1 lg:row-start-1'],
  ['Works on every device', 'Desktop, web and the Ark Trader mobile app feel the same.', '#2f64f0', 'lg:col-start-3 lg:row-start-1'],
  ['Carries your identity', 'Your logo, palette and voice stay front and centre.', '#24248f', 'lg:col-start-1 lg:row-start-2'],
  ['Space to expand', 'New products and regions can be added over time.', '#ffd20a', 'lg:col-start-3 lg:row-start-2'],
];

export function Around() {
  return (
    <Screen id="ark-around" tone="light" className="bg-[#fff9e6]!">
      <div className={`${inner} gap-[clamp(12px,3svh,30px)]`}>
        <h2 id="ark-around" className={`${sans} ${light} text-center`}>What Your Clients Notice About Ark Trader</h2>
        <div className="grid flex-1 grid-cols-[1fr_1.5fr_1fr] grid-rows-2 gap-x-[clamp(16px,3vw,56px)] gap-y-4 max-lg:grid-cols-2 max-lg:grid-rows-[1fr_auto_auto]">
          <div className="relative col-start-2 row-span-2 row-start-1 min-h-0 max-lg:col-span-2 max-lg:col-start-1 max-lg:row-span-1"><Cutout name="ark-success" alt="A cluster of screens, a shield and a speed dial" /></div>
          {around.map(([name, text, colour, place], i) => (
            <div key={name} className={`flex flex-col justify-center ${place} ${i % 2 ? '' : 'lg:items-end lg:text-right'}`}>
              <span className="mb-3 block size-[clamp(26px,3.6vw,58px)] rounded-full" style={{ background: colour }} aria-hidden="true" />
              <h3 className="text-[clamp(18px,1.9vw,32px)] leading-[1.15] tracking-[-.03em]">{name}</h3>
              <p className={`${body} mt-2 max-w-[28ch]`}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

export function Steps() {
  const slab = 'flex flex-col justify-center rounded-[22px] p-[clamp(16px,2.4vw,42px)] max-lg:flex-1';
  const name = 'font-[Georgia,serif] text-[clamp(22px,2.5vw,44px)] leading-[1.1]';
  const text = 'mt-2 max-w-[52ch] text-[clamp(13px,1.15vw,18px)] leading-[1.55]';
  return (
    <Screen id="ark-steps" tone="dark" className="bg-[#0d1033]!">
      <div className={`${inner} ${gap} grid grid-cols-12 grid-rows-3 max-lg:flex`}>
        <h2 id="ark-steps" className={`${sans} ${light} col-span-6 self-center max-lg:pb-2`}>How the Ark Trader Platform is Built, Step By Step</h2>
        <div className={`${slab} col-span-6 bg-[#f3962b] text-[#2b1700] max-lg:order-last`}><h3 className={name}>Expansion comes last</h3><p className={text}>New markets and partners join a base that already works.</p></div>
        <div className={`${slab} col-span-7 col-start-4 bg-[#3a3ab8] max-lg:order-2`}><h3 className={name}>Daily operations next</h3><p className={text}>Support, payments and reports are rehearsed before launch.</p></div>
        <div className={`${slab} col-span-7 bg-[#2f64f0] max-lg:order-1`}><h3 className={name}>Foundations come first</h3><p className={text}>Accounts, permissions and terms are tested with your team.</p></div>
        <p className="col-span-5 flex items-center rounded-[22px] bg-[#fff9e6] p-[clamp(16px,2vw,34px)] font-[Georgia,serif] text-[clamp(18px,1.8vw,30px)] leading-[1.3] text-[#0d1033] max-lg:order-last">An enterprise grade trading platform for brokerages is a promise to still be working tomorrow.</p>
      </div>
    </Screen>
  );
}

export function Closing() {
  return (
    <Screen id="ark-closing" tone="light" className="isolate bg-[#fff9e6]!">
      <div className="absolute right-0 bottom-0 left-[3.5vw] -z-10 h-[40%] rounded-tl-[clamp(40px,7vw,130px)] bg-[#2f64f0] max-lg:left-0" />
      <div className={`${inner} grid grid-cols-[1.25fr_1fr] gap-[clamp(10px,3vw,56px)] max-lg:flex`}>
        <div className="flex flex-col justify-between gap-6 max-lg:contents">
          <div>
            <h2 id="ark-closing" className={`${serif} text-[clamp(38px,min(6.2vw,12svh),110px)]! leading-[1.02]!`}>Time to Break Ground</h2>
            <p className={`${lead} mt-5`}>Share your brokerage’s current status. We will recommend a practical first step with the Ark trading platform.</p>
          </div>
          <div className="flex flex-wrap gap-3 pb-[6svh] pl-[5vw] max-lg:order-last max-lg:p-0">
            <a className={`${secondary} border-transparent bg-white text-[#0d1033] hover:bg-[#dfe6ff]!`} href="/contact">Request an Ark Trader demo</a>
            <a className={`${secondary} border-white/70 text-white`} href="/turnkey/forex-broker">See forex broker setup</a>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 500 560" aria-hidden="true"><circle cx="260" cy="270" r="225" fill="#ffdf52" /></svg>
          <Cutout name="ark-customer-experience" alt="A phone with a shield, a speed dial and a smiling speech bubble" />
        </div>
      </div>
    </Screen>
  );
}
