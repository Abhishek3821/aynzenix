import { body, gap, inner, lead, Photo, primary, sans, Screen, secondary, serif, slide, swipe } from './shared';

export function Hero() {
  const tile = 'relative min-h-0 overflow-hidden rounded-[clamp(18px,1.8vw,30px)] p-[clamp(14px,min(2.4vw,4svh),42px)]';
  return (
    <Screen id="mt5-heading" tone="dark" className="hero bg-black!">
      <div className={`${inner} ${gap} grid grid-cols-[1.5fr_1fr] grid-rows-[2.2fr_1fr] max-lg:grid-cols-2 max-lg:grid-rows-[auto_1fr_auto]`}>
        <div className={`${tile} flex flex-col justify-between gap-5 bg-white text-black max-lg:col-span-2`}>
          <h1 id="mt5-heading" className="text-[clamp(38px,min(6.7vw,12svh),124px)] leading-[.94] font-black tracking-[-.065em]">MT5 Platform for Brokers</h1>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="max-w-[46ch] text-[clamp(14px,1.15vw,18px)] leading-[1.55] text-[#4a4752]">Give clients an MT5 platform for brokers that handles forex and beyond. Aynzenix plans, configures and supports your launch.</p>
            <a className={`${primary} bg-black! hover:bg-(--brand-primary)!`} href="/contact">Discuss MT5</a>
          </div>
        </div>
        <div className={`${tile} flex items-end`}>
          <Photo name="mt5-hero" alt="A laptop with floating profile cards in a rose-coloured studio" eager className="object-[50%_25%]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#4a1a1a] to-transparent" />
          <p className="relative text-[clamp(20px,2.4vw,42px)] leading-[1.05] font-bold tracking-[-.04em]">Recognised at first login</p>
        </div>
        <div className={`${tile} flex items-center gap-[clamp(14px,2.4vw,44px)] bg-[#f0b4aa] text-black max-lg:order-last max-lg:col-span-2`}>
          <div className="relative h-full min-h-[84px] w-[30%] shrink-0 overflow-hidden rounded-[18px]"><Photo name="mt5-support" alt="A white headset on a yellow background" className="object-[50%_38%]" /></div>
          <div><p className="text-[clamp(20px,2.3vw,40px)] leading-[1.05] font-black tracking-[-.045em]">Build and backup together</p><p className="mt-2 text-[clamp(13px,1.05vw,16px)] text-[#4b2a26]">We configure servers, bridges and plugins, then stay within reach.</p></div>
        </div>
        <div className={`${tile} flex flex-col justify-center gap-3 bg-[#d8ff70] text-black`}>
          <p className="text-[clamp(20px,2.1vw,36px)] leading-[1.05] font-black tracking-[-.045em]">Every screen covered</p>
          <p className="text-[clamp(13px,1.05vw,16px)] leading-[1.45] text-[#3b4715]">MT5 web and mobile trading for brokers, alongside desktop terminals.</p>
        </div>
      </div>
    </Screen>
  );
}

const path = [
  ['Map', 'Planning to start a brokerage with MT5? Define markets, clients and licensing first.', 'lg:order-1'],
  ['Build', 'We arrange servers, symbols, client groups and the liquidity bridge.', 'lg:order-2'],
  ['Rehearse', 'Your staff run demo trades and reports until surprises disappear.', 'lg:order-4'],
  ['Launch', 'Switch on live accounts and welcome traders, with us on call.', 'lg:order-3'],
];

export function Path() {
  return (
    <Screen id="mt5-path" tone="light" className="bg-[#e4f7fb]!">
      <div className={`${inner} gap-[clamp(14px,3.5svh,48px)]`}>
        <h2 id="mt5-path" className={`${sans} max-w-[20ch]`}>Your MT5 Broker Solution, Step By Step</h2>
        <div className="relative flex flex-1 flex-col">
          <svg className="absolute inset-0 h-full w-full max-lg:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M20 22H98V78H2" fill="none" stroke="#4a4560" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
          <ol className="relative grid flex-1 grid-cols-2 gap-x-[clamp(24px,6vw,110px)] gap-y-[clamp(12px,3svh,48px)] pr-[4vw] pl-[4vw] max-lg:grid-cols-1 max-lg:p-0">
            {path.map(([name, text, order], i) => (
              <li key={name} className={`relative flex pt-[clamp(10px,3svh,30px)] pl-[clamp(34px,3.4vw,60px)] ${order}`}>
                <span className="absolute top-0 left-0 grid h-[clamp(64px,7.5vw,130px)] w-[clamp(64px,7.5vw,130px)] rounded-[22px] bg-linear-to-br from-[#6a22d8] to-[#3a118f] p-[clamp(9px,1vw,18px)] text-[clamp(18px,2vw,34px)] text-white">{i + 1}</span>
                <div className="relative flex flex-1 flex-col justify-center rounded-[26px] border border-white/80 bg-linear-to-br from-white/60 to-[#cfcde4d9] px-[clamp(16px,2.6vw,46px)] py-[clamp(12px,3svh,40px)] max-md:py-2.5 pl-[clamp(44px,5vw,90px)]! shadow-[0_18px_36px_#3a2d6622] backdrop-blur-[10px]">
                  <h3 className="text-[clamp(23px,2.7vw,46px)] tracking-[-.02em]">{name}</h3>
                  <p className="mt-1.5 text-[clamp(13px,1.15vw,18px)] leading-[1.5] text-[#4d4960]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Screen>
  );
}

const teams = [
  ['Dealing room', 'Watch exposure, review order flow and tune symbol settings before spreads or volumes catch anyone off guard.', 'Alert', 'mt5-startups', '#6f7dff', '#fff'],
  ['Client managers', 'Check account activity, notice stalled traders and follow up while a conversation can still help them.', 'Attentive', 'mt5-smes', '#c8f560', '#111'],
  ['Leadership', 'Study volumes, revenue and risk summaries, then decide where next quarter’s effort should go.', 'Clear-sighted', 'mt5-enterprises', '#d5dcff', '#111'],
];

export function Teams() {
  return (
    <Screen id="mt5-teams" tone="dark">
      <div className={`${inner} grid grid-cols-[1fr_2.5fr] gap-[clamp(16px,3vw,52px)] max-lg:flex`}>
        <div className="flex flex-col justify-between gap-4">
          <h2 id="mt5-teams" className={sans}>MetaTrader 5 for Brokers: Three Desks</h2>
          <p className={lead}>Each team meets MT5 differently, so permissions, reports and alerts should suit the job in front of them.</p>
        </div>
        <ul className={`${swipe} ${gap} flex-1 md:grid md:grid-cols-3`}>
          {teams.map(([name, text, tag, image, colour, ink]) => (
            <li key={name} className={`${slide} relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[30px] bg-[#0a0d14] p-[clamp(14px,1.5vw,26px)] text-white`}>
              <Photo name={image} className="object-top" />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#070a12] via-[#070a12e0] to-transparent" />
              <h3 className="relative text-[clamp(21px,1.9vw,33px)] leading-[1.1] font-semibold tracking-[-.03em]">{name}</h3>
              <p className="relative mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.5] text-[#d4d8e4]">{text}</p>
              <span className="relative mt-4 rounded-full px-4 py-2.5 text-[14px]" style={{ background: colour, color: ink }}>{tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

export function Everyday() {
  const photo = 'relative min-h-0 overflow-hidden rounded-[8px]';
  return (
    <Screen id="mt5-everyday" tone="light" className="bg-white!">
      <div className={`${inner} grid grid-cols-12 grid-rows-12 gap-[clamp(8px,1vw,18px)] max-lg:grid-cols-6 max-lg:grid-rows-[auto_repeat(6,1fr)_auto]`}>
        <div className="col-span-6 row-span-6 lg:col-start-1 lg:row-start-1 flex flex-col justify-center pr-[2vw] max-lg:col-span-6 max-lg:row-span-1 max-lg:pb-3">
          <h2 id="mt5-everyday" className="text-[clamp(24px,min(3.3vw,6svh),58px)] leading-[1.16] font-normal tracking-[-.04em] text-balance">MT5 trading platform freedom: click orders manually, automate with Expert Advisors, net positions or hedge them, as each client prefers.</h2>
        </div>
        <div className={`${photo} col-span-3 row-span-8 lg:col-start-7 lg:row-start-1 max-lg:col-span-3 max-lg:row-span-4`}><Photo name="mt5-testing" alt="Two colleagues comparing a phone and a tablet" /></div>
        <div className={`${photo} col-span-3 row-span-6 lg:col-start-10 lg:row-start-2 max-lg:col-span-3 max-lg:row-span-2`}><Photo name="mt5-hr-operations" alt="A woman thinking at her desk" className="object-[50%_25%]" /></div>
        <div className={`${photo} col-span-3 row-span-6 lg:col-start-1 lg:row-start-7 max-lg:col-span-3 max-lg:row-span-2`}><Photo name="mt5-discovery" alt="Two colleagues working through printed plans" /></div>
        <div className={`${photo} col-span-3 row-span-4 lg:col-start-4 lg:row-start-7 max-lg:col-span-6 max-lg:row-span-2`}><Photo name="mt5-team" alt="Three colleagues around a laptop" className="object-[50%_35%]" /></div>
        <p className={`${body} col-span-6 row-span-4 lg:col-start-7 lg:row-start-9 self-end lg:pl-4 lg:text-[clamp(15px,1.3vw,21px)]! max-lg:row-span-1`}>Depth of market, pending order types and a strategy tester let active traders refine ideas before risking real money.</p>
      </div>
    </Screen>
  );
}

export function Safety() {
  const side = 'flex min-h-0 flex-col justify-between gap-4 rounded-[28px] p-[clamp(16px,1.8vw,32px)] text-[#101a14]';
  const name = 'text-[clamp(19px,1.9vw,33px)] leading-[1.1] font-medium tracking-[-.035em]';
  return (
    <Screen id="mt5-safety" tone="dark" className="bg-[#0a1622]!">
      <div className={`${inner} grid grid-cols-[1.1fr_1.3fr_.8fr] grid-rows-2 ${gap} max-lg:grid-cols-2 max-lg:grid-rows-[auto_1.5fr_1fr]`}>
        <div className="row-span-2 flex flex-col justify-between gap-4 pr-4 max-lg:col-span-2 max-lg:row-span-1">
          <h2 id="mt5-safety" className={sans}>MetaTrader 5 White Label, Guarded</h2>
          <div>
            <p className={lead}>Your brand rests on infrastructure that demands discipline. We agree who may touch what, and how changes happen.</p>
            <a className={`${primary} mt-6 max-lg:hidden`} href="/contact">Ask about our setup</a>
          </div>
        </div>
        <div className="relative row-span-2 min-h-0 overflow-hidden rounded-[28px] max-lg:col-span-2 max-lg:row-span-1">
          <Photo name="mt5-security" alt="A glass shield with a padlock beside stacks of clear blocks" className="object-[50%_25%]" />
          <div className="absolute right-4 bottom-4 left-4 rounded-[20px] bg-white p-[clamp(14px,1.6vw,28px)] text-(--brand-ink)"><h3 className={name}>Rights by duty</h3><p className="mt-1.5 text-[clamp(13px,1.05vw,16px)] leading-[1.5] text-[#55525f]">Staff receive only what their work requires.</p></div>
        </div>
        <div className={`${side} bg-[#c9f57a]`}><h3 className={name}>Tested updates</h3><p className="text-[clamp(13px,1.05vw,16px)] leading-[1.5]">Configuration changes pass demo checks before going live.</p></div>
        <div className={`${side} bg-[#c3d5ff]`}><h3 className={name}>Humans nearby</h3><p className="text-[clamp(13px,1.05vw,16px)] leading-[1.5]">Escalate server or bridge trouble to our team.</p></div>
      </div>
    </Screen>
  );
}

export function Closing() {
  return (
    <Screen id="mt5-closing" tone="light" className="bg-[#efe9e5]!">
      <div className={`${inner} grid grid-cols-[1.25fr_1fr] items-stretch gap-[clamp(18px,5vw,96px)] max-lg:flex`}>
        <div className="relative min-h-0 flex-1 basis-0">
          <svg className="absolute top-0 left-0 w-[16%]" viewBox="0 0 100 100" aria-hidden="true">{[[20, 60, 9], [50, 20, 13], [75, 55, 8], [45, 60, 14], [22, 25, 6], [55, 88, 7]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#17120f" />)}</svg>
          <div className="absolute top-[4%] right-0 bottom-[10%] left-[18%] overflow-hidden bg-[#c5ab8b]"><Photo name="mt5-hr-technology-experts" alt="Two colleagues reviewing work on a laptop" className="mix-blend-multiply contrast-125 grayscale" /></div>
          <svg className="absolute right-[-3%] bottom-[24%] w-[46%]" viewBox="0 0 300 90" aria-hidden="true"><path d="M6 24 290 6l-6 14 12 2-10 14 8 6-12 12 6 8L20 84l8-12-18-4 12-10L4 50l14-10z" fill="#f04a23" /></svg>
          <span className="absolute bottom-0 left-0 font-[Georgia,serif] text-[clamp(72px,11vw,210px)] leading-[.8] tracking-[-.1em] text-[#17120f]" aria-hidden="true">MT5</span>
        </div>
        <div className="flex flex-col justify-center">
          <h2 id="mt5-closing" className={`${serif} text-[clamp(34px,min(5.2vw,10svh),92px)]!`}>Your brand, Your MT5</h2>
          <p className={`${lead} mt-5`}>An MT5 white label for forex brokers suits lean teams. Compare MT5 main label vs white label, or ask about grey label MT5.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={primary} href="/contact">Map your MT5 launch</a>
            <a className={secondary} href="/products/mam">Explore MAM tools</a>
          </div>
        </div>
      </div>
    </Screen>
  );
}
