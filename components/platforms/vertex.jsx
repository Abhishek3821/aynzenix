import { body, gap, inner, lead, Photo, primary, sans, Screen, secondary, serif, slide, swipe } from './shared';

const stages = [
  ['Discover', 'First we study your current operation and the services your traders request most often.', 'vertex-process-discovery', false],
  ['Configure', 'VertexFX setup for new brokers arranges symbols, groups and layouts.', 'vertex-process-structure', true],
  ['Launch', 'We coach your staff, welcome early clients and remain right beside you afterwards.', 'vertex-process-launch', false],
];

export function Stages() {
  return (
    <Screen id="vertex-stages" tone="light">
      <div className={`${inner} gap-[clamp(16px,4svh,44px)]`}>
        <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3">
          <h2 id="vertex-stages" className={`${sans} max-w-[17ch]`}>VertexFX for brokers: pitch to launch.</h2>
          <p className={`${lead} max-w-[380px]`}>Three phases, one crew guiding you from start to finish.</p>
        </div>
        <ol className={`${swipe} ${gap} flex-1 md:grid md:grid-cols-3`}>
          {stages.map(([name, text, image, filled]) => (
            <li key={name} className={`${slide} flex min-w-0 flex-col rounded-[34px] border-[1.5px] p-[clamp(14px,1.4vw,24px)] ${filled ? 'border-[#7f669f] bg-[#76609a] text-white' : 'border-[#8d8799]'}`}>
              <h3 className="px-2 pt-2 text-[clamp(24px,2.5vw,42px)] font-medium tracking-[-.04em]">{name}</h3>
              <p className={`mx-2 mt-3 mb-4 border-t pt-3 text-[clamp(13px,1.1vw,17px)] leading-[1.55] ${filled ? 'border-white/40' : 'border-[#8d879966]'}`}>{text}</p>
              <div className="relative min-h-[140px] flex-1 overflow-hidden rounded-[24px]"><Photo name={image} /></div>
            </li>
          ))}
        </ol>
      </div>
    </Screen>
  );
}

export function Toolkit() {
  return (
    <Screen id="vertex-toolkit" tone="dark">
      <div className={`${inner} gap-[clamp(16px,4svh,40px)]`}>
        <div className="relative min-h-[180px] flex-1 overflow-hidden rounded-[34px]"><Photo name="vertex-design-toolkit" alt="Glowing violet screens and tools standing on dark stone" /></div>
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-[clamp(14px,3vw,52px)] max-md:grid-cols-2">
          <h2 id="vertex-toolkit" className={`${serif} max-md:col-span-2`}>One VertexFX workspace, shaped to fit.</h2>
          <div>
            <h3 className="text-[clamp(17px,1.5vw,24px)] font-medium">For the VertexFX trader</h3>
            <p className={`${body} mt-2`}>Panels, price lists and trade tickets sit where users want them.</p>
          </div>
          <div>
            <h3 className="text-[clamp(17px,1.5vw,24px)] font-medium">Automated strategies</h3>
            <p className={`${body} mt-2`}>Space for coded strategies and bespoke studies next to manual orders.</p>
          </div>
        </div>
      </div>
    </Screen>
  );
}

const flower = 'M50 50C35 20 65 20 50 50C80 35 80 65 50 50C65 80 35 80 50 50C20 65 20 35 50 50Z';
function Flower({ className, fill = '#fff' }) {
  return <svg className={`absolute ${className}`} viewBox="24 24 52 52" aria-hidden="true"><path d={flower} fill={fill} stroke={fill} strokeWidth="9" strokeLinejoin="round" /></svg>;
}

export function Confidence() {
  const block = 'relative flex min-h-0 flex-col justify-end overflow-hidden rounded-[22px] p-[clamp(12px,1.6vw,26px)]';
  const name = 'relative text-[clamp(17px,1.9vw,32px)] leading-[1.1] font-medium tracking-[-.03em]';
  const text = 'relative mt-2 text-[clamp(13px,1.05vw,16px)] leading-[1.45]';
  return (
    <Screen id="vertex-confidence" tone="light" className="bg-[#fdf4ea]!">
      <div className="absolute -top-24 -left-24 h-[90px] w-[150%] origin-top-left rotate-[28deg] bg-[#ff8a1f]" aria-hidden="true" />
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <h2 id="vertex-confidence" className={`${sans} mx-auto rounded-[18px] bg-[#fdf4ea] px-5 text-center`}>Steady reliability throughout the platform.</h2>
        <div className={`grid flex-1 grid-cols-3 grid-rows-[repeat(6,1fr)] ${gap} max-md:grid-cols-2 max-md:grid-rows-[1.3fr_1fr_1fr]`}>
          <div className={`${block} row-span-4 justify-between! bg-white max-md:row-span-1`}>
            <span className="font-[Georgia,serif] text-[60px] leading-[.7] text-[#d9640a] max-md:hidden" aria-hidden="true">“</span>
            <p className="text-[clamp(17px,2.2vw,38px)] leading-[1.14] tracking-[-.04em]">Reliability is earned when software performs identically every single trading morning.</p>
          </div>
          <div className={`${block} row-span-3 bg-[#ffd60a] max-md:row-span-1`}>
            <svg className="absolute top-[10%] right-[8%] h-[34%] max-md:hidden" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#fff" opacity=".55" /><path d="M18 34q12 14 24 0M21 22v4M39 22v4" fill="none" stroke="#5d4700" strokeWidth="3" strokeLinecap="round" /></svg>
            <h3 className={name}>Designed around real users, never passing fashions</h3>
            <p className={text}>Routine actions stay exactly where customers already look.</p>
          </div>
          <div className={`${block} row-span-2 bg-[#ff8a1f] max-md:row-span-1`}>
            <h3 className={name}>Simple under pressure</h3>
            <p className={text}>Every choice appears obvious, even while prices swing wildly today.</p>
          </div>
          <div className={`${block} row-span-4 bg-[#ff5fae] max-md:row-span-1`}>
            <Flower className="-top-[8%] -left-[8%] w-[46%] max-md:hidden" />
            <Flower className="top-[14%] -right-[12%] w-[38%] max-md:hidden" />
            <h3 className={name}>Scales alongside your business</h3>
            <p className={text}>Begin with limited account types, then extend them whenever client demand appears.</p>
          </div>
          <div className={`${block} row-span-3 bg-[#38acf5] max-md:row-span-1`}>
            <h3 className={name}>Each client type fits neatly</h3>
            <p className={text}>Varied traders, varied terms, one organised framework.</p>
          </div>
          <div className={`${block} row-span-2 bg-[#a5ea63] max-md:row-span-1`}>
            <Flower className="-right-[4%] -bottom-[24%] w-[30%]" />
            <h3 className={`${name} max-w-[80%]`}>Your VertexFX white label brand</h3>
            <p className={`${text} max-w-[75%]`}>Customers notice your identity first.</p>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function Place({ name, text, image, className, big = false }) {
  return (
    <li className={`relative flex min-h-0 flex-col justify-end overflow-hidden rounded-[20px] p-[clamp(16px,2vw,34px)] ${className}`}>
      <Photo name={image} />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-[#0a0d14] via-[#0a0d14b3] to-transparent" />
      <h3 className={`relative font-medium tracking-[-.03em] text-white ${big ? 'text-[clamp(24px,2.8vw,48px)]' : 'text-[clamp(20px,2vw,34px)]'}`}>{name}</h3>
      <p className="relative mt-1.5 max-w-[46ch] text-[clamp(13px,1.05vw,16px)] leading-[1.5] text-[#dfe3ea]">{text}</p>
    </li>
  );
}

export function Places() {
  return (
    <Screen id="vertex-places" tone="dark">
      <div className={`${inner} gap-[clamp(14px,3.5svh,36px)]`}>
        <h2 id="vertex-places" className={`${sans} font-medium!`}>The workstation travels with every client.</h2>
        <ul className={`grid flex-1 grid-cols-2 grid-rows-2 ${gap} max-md:grid-cols-1 max-md:grid-rows-3`}>
          <Place big name="On the desktop" text="A complete terminal offering room for numerous markets side by side." image="vertex-website-redesign" className="row-span-2 max-md:row-span-1" />
          <Place name="When out travelling" text="The VertexFX mobile trading platform lets clients manage trades from any handset." image="vertex-mobile-first" />
          <Place name="Moving across screens" text="Continue seamlessly on a different display without restarting." image="vertex-landing-page-design" />
        </ul>
      </div>
    </Screen>
  );
}

const reasons = [
  ['Consistent specialist contact', 'VertexFX integration with CRM is planned and supported by the same team.', '#8d5bd6'],
  ['Transparent schedules', 'VertexFX white label price and milestones are explained openly from day one.', '#e0567f'],
  ['Space for expansion', 'VertexFX white label for forex brokers adds regions and products easily.', '#8d5bd6'],
  ['Care well beyond go-live', 'Our assistance continues long after opening, whatever challenges may appear.', '#e0567f'],
];

export function Closing() {
  return (
    <Screen id="vertex-closing" tone="light" className="bg-[#f8f2fc]!">
      <div className={`${inner} grid grid-cols-[1fr_1.1fr] items-stretch gap-[clamp(18px,5vw,90px)] max-lg:flex`}>
        <div className="relative min-h-[160px] flex-1 basis-0 rounded-[34%] border-2 border-dashed border-[#c9b3dc] p-3 max-lg:rounded-[60px]">
          <div className="relative h-full min-h-[136px] overflow-hidden rounded-[33%] max-lg:absolute max-lg:inset-3 max-lg:h-auto max-lg:min-h-0 max-lg:rounded-[50px]"><Photo name="vertex-design-development-team" alt="Four colleagues gathered around a screen" /></div>
        </div>
        <div className="flex flex-col justify-center">
          <h2 id="vertex-closing" className={sans}>Choose a dependable VertexFX platform provider.</h2>
          <ul className="mt-[clamp(14px,4svh,40px)] flex flex-col gap-[clamp(10px,2.4svh,26px)]">
            {reasons.map(([name, text, colour]) => (
              <li key={name} className="flex gap-4">
                <svg className="mt-0.5 size-[clamp(28px,2.6vw,42px)] shrink-0" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill={colour} /><path d="m12 21 6 6 11-13" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div><h3 className="text-[clamp(16px,1.4vw,22px)] font-semibold">{name}</h3><p className={`${body} mt-1`}>{text}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-[clamp(16px,4svh,40px)] flex flex-wrap gap-3">
            <a className={primary} href="/contact">Request pricing</a>
            <a className={secondary} href="/products/aynx-core">Explore AynX Core</a>
          </div>
        </div>
      </div>
    </Screen>
  );
}
