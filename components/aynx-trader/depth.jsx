import { focus, h2, section, text } from './styles';

const topics = [
  ['Brand', 'White label forex trading platform that looks like yours', 'Put your logo, colours and domain in front of clients, so every visit strengthens your brokerage name.'],
  ['Charts', 'Give every trade idea a clearer picture', 'Clients can mark levels, add indicators and study price movement before deciding when to act.'],
  ['Alerts', 'Let traders step away without losing track', 'A price alert can call them back when the market reaches a level they care about.'],
  ['Devices', 'Start at the desk and carry on from anywhere', 'Offer desktop, web and mobile access through one login, with watchlists that follow your clients.'],
  ['Accounts', 'Keep money matters close to the market', 'Clients can manage their funds inside the platform, without leaving the screen where they trade.'],
];

const option = [
  'cursor-pointer rounded-[999px] border border-[#b899f540] bg-[#ffffff0a] px-[18px] py-[11px] text-[14px] text-[#d9d2e6] [transition:background_.25s,color_.25s,border-color_.25s]',
  '[&[aria-pressed=false]:hover]:border-[#b899f5a0] aria-pressed:border-[#f3f0fa] aria-pressed:bg-[#f3f0fa] aria-pressed:text-(--brand-background)',
  'max-md:flex-none',
  focus,
].join(' ');

// The topics share one grid cell, so the section keeps its height. src/aynx-trader.js moves `data-on` to the chosen one.
export default function Depth() {
  return (
    <section
      className={[
        `at-depth ${section} flex min-h-[min(100svh,900px)] items-center bg-[radial-gradient(70%_80%_at_75%_50%,#20173a_0%,var(--brand-background)_70%)] text-[#f3f0fa]`,
        'max-[68.8125rem]:min-h-0 max-[68.8125rem]:flex-col max-[68.8125rem]:items-stretch max-[68.8125rem]:pb-0!',
        "after:pointer-events-none after:absolute after:inset-0 after:content-['']",
        'after:bg-[linear-gradient(90deg,var(--brand-background)_0%,#0b0c14e6_30%,#0b0c1466_46%,transparent_62%)]',
        'max-[68.8125rem]:after:bg-[linear-gradient(180deg,var(--brand-background)_0%,transparent_22%,transparent_80%,var(--brand-background)_100%)]',
      ].join(' ')}
      aria-label="AynX Trader platform"
    >
      <div
        className={[
          'absolute inset-0 [&.is-fallback]:opacity-50 [&.is-fallback]:[background:url(/images/showcase-chart.svg)_70%_center/auto_80%_no-repeat]',
          'max-[68.8125rem]:relative max-[68.8125rem]:inset-auto max-[68.8125rem]:order-2 max-[68.8125rem]:h-[clamp(300px,52vw,520px)]',
          'max-[68.8125rem]:mx-[calc(-1*clamp(20px,4.5vw,56px))] max-[68.8125rem]:mt-[8px]',
          'max-md:mx-[-20px] max-md:h-[clamp(280px,85vw,420px)] max-[25.0625rem]:mx-[-16px]',
        ].join(' ')}
        id="at-depth-stage"
        aria-hidden="true"
      >
        <canvas className="block h-full w-full" id="at-depth-canvas" />
      </div>
      <div className="relative z-1 max-w-[min(560px,38vw)] max-[68.8125rem]:max-w-[640px]">
        <div className="grid items-end max-[68.8125rem]:items-start" aria-live="polite">
          {topics.map(([label, title, line], i) => (
            <div key={label} className="at-depth-topic invisible col-1 row-1 opacity-0 data-on:visible data-on:opacity-100 data-on:[transition:opacity_.35s] motion-reduce:[transition:none]!" data-on={i === 0 ? '' : undefined}>
              <h2 className={`${h2} text-[clamp(32px,3.5vw,60px)]! text-balance`}>{title}</h2>
              <p className={`${text} mt-[22px] text-[#c4bed2]`}>{line}</p>
            </div>
          ))}
        </div>
        <div
          className="at-depth-switch mt-[34px] flex flex-wrap gap-[8px] max-md:mx-[-20px] max-md:mt-[28px] max-md:flex-nowrap max-md:overflow-x-auto max-md:px-[20px] max-md:py-[2px] max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden max-[25.0625rem]:mx-[-16px] max-[25.0625rem]:px-[16px]"
          role="group"
          aria-label="Choose a topic"
        >
          {topics.map(([label], i) => <button key={label} type="button" className={option} data-row={i} aria-pressed={i === 0}>{label}</button>)}
        </div>
      </div>
</section>
  );
}
