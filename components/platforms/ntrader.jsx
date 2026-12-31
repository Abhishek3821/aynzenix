import { body, Cutout, gap, inner, lead, Photo, poster, primary, Screen, secondary } from './shared';

const paper = 'bg-[#f3ede2]! text-[#1b1d17]!';

export function Hero() {
  return (
    <Screen id="ntrader-heading" tone="dark" className="hero bg-[#22241d]!">
      <div className={`${inner} gap-[clamp(12px,2.5svh,28px)]`}>
        <h1 id="ntrader-heading" className={`${poster} text-[clamp(88px,min(27vw,56svh),520px)] leading-[.8]! whitespace-nowrap text-[#f3ede2] max-md:text-[26vw]`}><span className="normal-case">n</span>Trader<span className="sr-only"> Platform for Brokers</span></h1>
        <div className="grid flex-1 grid-cols-[1fr_2fr] items-stretch gap-[clamp(14px,2.4vw,40px)] max-lg:flex max-lg:flex-col">
          <div className="flex flex-col justify-between gap-5">
            <p className={`${poster} text-[clamp(30px,min(4.4vw,8.5svh),80px)] text-[#c3c08a]`} aria-hidden="true">Platform for Brokers</p>
            <div>
              <p className={`${lead} text-[#dcd8cc]!`}>The nTrader platform for brokers gives market-focused teams a serious working space. Let us help you make it yours.</p>
              <div className="mt-5 flex flex-wrap gap-3"><a className={`${primary} bg-[#c3c08a]! text-[#1b1d17]! hover:bg-[#dcd9a4]!`} href="/contact">Discuss nTrader</a><a className={`${secondary} border-[#c3c08a]`} href="#ntrader-desk">Take a look</a></div>
            </div>
          </div>
          <div className="relative min-h-[150px] flex-1 overflow-hidden"><Photo name="ntrader-campaign-growth-hero" alt="A wooden desk with several screens in warm evening light" eager className="object-[80%_60%]" /></div>
        </div>
      </div>
    </Screen>
  );
}

export function Desk() {
  return (
    <Screen id="ntrader-desk" tone="light" className={paper}>
      <div className={`${inner} grid grid-cols-[1.15fr_1fr] gap-[clamp(14px,2.6vw,48px)] max-lg:flex`}>
        <div className="relative min-h-0 flex-1 basis-0 overflow-hidden"><Photo name="ntrader-hero-design-studio" alt="A person working at a desk by the window, in black and white" className="object-[50%_35%]" /></div>
        <div className="flex flex-col justify-between gap-5">
          <div>
            <p className={`${body} max-w-[52ch] lg:text-[clamp(16px,1.3vw,21px)]!`}>Small interruptions cost experienced users dearly: buried controls, shifting panels, forgotten symbols. nTrader keeps things where people expect them, so habit handles the clicks while attention remains on price.</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-[clamp(13px,1vw,15px)]">
              <li className="rounded-full bg-[#22241d] px-5 py-2 text-white">Quick to pick up</li><li className="rounded-full bg-[#c3c08a] px-5 py-2">Consistent through sessions</li><li className="rounded-full border border-[#22241d] px-5 py-2">Shaped your way</li>
            </ul>
          </div>
          <h2 id="ntrader-desk" className={`${poster} text-[clamp(44px,min(6.8vw,13.5svh),130px)] leading-[.94]! text-balance`}>The <span className="normal-case">n</span>Trader Trading Platform, Close at Hand</h2>
        </div>
      </div>
    </Screen>
  );
}

const tags = [['Speed', 'left-[-1%] top-[52%] -rotate-12', '#ffb31a'], ['Calm screens', 'right-[-2%] top-[62%] rotate-10', '#2b2116'], ['Settings that stay untouched', 'left-[6%] top-[84%] -rotate-3', '#ffb31a']];

export function People() {
  return (
    <Screen id="ntrader-people" tone="dark" className="bg-[#1a1007]!">
      <div className={`${inner} grid grid-cols-2 items-stretch gap-[clamp(14px,5vw,96px)] max-lg:flex`}>
        <div className="relative mx-[3vw] min-h-0 flex-1 basis-0">
          <div className="absolute inset-x-0 top-[14%] bottom-0 bg-[#ffa400] [clip-path:polygon(9%_0,91%_0,100%_12%,100%_88%,91%_100%,9%_100%,0_88%,0_12%)]" />
          <Cutout name="ntrader-people-first-team" alt="A woman in an ochre jacket holding a tablet" className="object-bottom!" />
          {tags.map(([text, place, colour]) => <span key={text} aria-hidden="true" className={`absolute rounded-full px-[clamp(12px,1.4vw,24px)] py-[clamp(6px,.7vw,12px)] text-[clamp(13px,1.15vw,19px)] whitespace-nowrap shadow-[0_8px_20px_#0006] ${place}`} style={{ background: colour, color: colour === '#2b2116' ? '#ffe2ad' : '#1a1007' }}>{text}</span>)}
        </div>
        <div className="flex flex-col justify-center">
          <h2 id="ntrader-people" className={`${poster} text-[clamp(44px,min(7.6vw,15.5svh),144px)]`}>Who is <span className="normal-case">n</span>Trader <span className="text-[#ffb31a]">Made For?</span></h2>
          <p className={`${lead} mt-5 text-[#e2d6c6]!`}>Users who log in early and sign off late. They expect speed, calm screens and settings that stay untouched.</p>
          <p className={`${lead} mt-3 text-[#e2d6c6]!`}>Our nTrader white label is organised around your company’s roles, giving every member a relevant view without everybody else’s clutter.</p>
        </div>
      </div>
    </Screen>
  );
}

const plan = [['One', 'Discover', 'We study your instruments, customers and routines.'], ['Two', 'Configure', 'Logins, screens and identity come together.'], ['Three', 'Practise', 'Staff test an nTrader demo and report snags.'], ['Four', 'Launch', 'Customers join while we remain nearby.']];

export function Plan() {
  return (
    <Screen id="ntrader-plan" tone="light" className={paper}>
      <div className={`${inner} grid grid-cols-[2.7fr_1fr] grid-rows-[1fr_auto] gap-x-[clamp(14px,2.6vw,48px)] gap-y-[clamp(12px,3svh,32px)] max-lg:flex`}>
        <ol className="grid grid-cols-4 gap-[clamp(8px,1vw,18px)] max-md:flex-1 max-md:grid-cols-2">
          {plan.map(([number, name, text], i) => (
            <li key={name} className="flex flex-col">
              <span className={`${poster} grid aspect-square w-full place-items-center rounded-full text-[clamp(26px,3.6vw,66px)] max-md:max-w-[16svh] ${i % 2 ? 'bg-[#c3c08a]' : 'bg-[#22241d] text-[#f3ede2]'}`}>{number}</span>
              <h3 className="mt-[clamp(8px,2.4svh,24px)] border-t-2 border-current pt-2 text-[clamp(18px,1.8vw,31px)] font-bold tracking-[-.035em]">{name}</h3>
              <p className={`${body} mt-1`}>{text}</p>
            </li>
          ))}
        </ol>
        <div className="relative row-span-2 min-h-0 overflow-hidden max-lg:flex-1 max-md:hidden"><Photo name="ntrader-recruitment-onboarding" alt="A golden path leading through an archway" /></div>
        <h2 id="ntrader-plan" className={`${poster} text-[clamp(44px,min(7vw,14svh),134px)] leading-[.94]! text-balance max-lg:order-first`}><span className="normal-case">n</span>Trader White Label Software: Rollout</h2>
      </div>
    </Screen>
  );
}

export function Time() {
  return (
    <Screen id="ntrader-time" tone="dark" className="bg-[#14150f]!">
      <div className={`${inner} grid grid-cols-2 ${gap} max-lg:flex`}>
        <div className="flex flex-col justify-between gap-6 rounded-[clamp(22px,2.4vw,40px)] bg-[#30332a] p-[clamp(20px,3.4vw,60px)] max-lg:flex-1">
          <h2 id="ntrader-time" className="text-[clamp(34px,min(5.4vw,10.5svh),98px)] leading-[1] font-bold tracking-[-.055em]">Fewer chores. <span className="block text-[#a5a591]">Sharper focus.</span></h2>
          <div>
            <p className={`${lead} text-[#dcd8cc]!`}>With profiles, statements and queries connected to the terminal, clients spend less effort chasing documents and helpdesks answer fewer repeats.</p>
            <div className="mt-6 flex items-center gap-4 rounded-[22px] border border-white/20 p-3">
              <div className="relative size-[clamp(64px,6vw,104px)] shrink-0 overflow-hidden rounded-[14px]"><Photo name="ntrader-recruitment-onboarding" /></div>
              <p className="text-[clamp(15px,1.3vw,21px)] leading-[1.35]">Pair nTrader CRM and back office needs with <a className="text-[#e4e09a] underline underline-offset-4" href="/products/aynx-core">AynX Core</a>, our brokerage management system.</p>
            </div>
          </div>
        </div>
        <div className="relative flex min-h-0 items-end overflow-hidden rounded-[clamp(22px,2.4vw,40px)] p-[clamp(12px,1.6vw,26px)] max-lg:flex-1">
          <Photo name="ntrader-strategy" alt="A woman reading at a desk with a laptop and printed notes" className="object-[50%_25%]" />
          <p className="relative rounded-[20px] bg-white p-[clamp(14px,1.6vw,28px)] text-[clamp(16px,1.5vw,25px)] leading-[1.3] tracking-[-.02em] text-[#1b1d17]">Good software hands concentration back to people.</p>
        </div>
      </div>
    </Screen>
  );
}

export function Closing() {
  const photo = 'relative min-h-0 overflow-hidden';
  return (
    <Screen id="ntrader-closing" tone="light" className={paper}>
      <div className={`${inner} ${gap} grid grid-cols-3 grid-rows-[1fr_.7fr_1fr] max-lg:grid-cols-2 max-lg:grid-rows-[1fr_auto_1fr]`}>
        <div className={`${photo} row-span-2 max-lg:row-span-1`}><Photo name="ntrader-attendance-tracking" alt="A brass desk clock in warm light" /></div>
        <div className={photo}><Photo name="ntrader-leave-management" alt="A desk calendar with a phone and a tick" /></div>
        <div className={`${photo} max-lg:hidden`}><Photo name="ntrader-employee-records" alt="A folder of records with a brass padlock" className="object-[50%_70%]" /></div>
        <div className="col-span-2 row-span-2 flex flex-col justify-between gap-4 bg-[#22241d] p-[clamp(18px,3vw,54px)] text-[#f3ede2]">
          <h2 id="ntrader-closing" className={`${poster} text-[clamp(38px,min(6.4vw,12.5svh),122px)] text-balance`}><span className="normal-case">n</span>Trader White Label for Forex Brokers</h2>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="max-w-[48ch] text-[clamp(14px,1.2vw,18px)] leading-[1.6] text-[#dcd8cc]">Describe your clients’ typical routine. We’ll explain where a high performance trading platform for brokers fits, cover nTrader platform setup and discuss your nTrader white label price.</p>
            <div className="flex flex-wrap gap-3"><a className={`${primary} bg-[#c3c08a]! text-[#1b1d17]! hover:bg-[#dcd9a4]!`} href="/contact">Discuss nTrader</a><a className={`${secondary} border-[#c3c08a]`} href="/platforms/ctrader">See cTrader</a></div>
          </div>
        </div>
        <div className={`${photo} max-lg:col-span-2`}><Photo name="ntrader-workflow-automation" alt="A clock between a calendar and a tick, joined by golden arrows" /></div>
      </div>
    </Screen>
  );
}
