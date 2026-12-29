import { arrow, button, cover, light, screen, text, title } from './shared';

const rule = 'h-px flex-1 bg-[#b19b66] max-md:hidden';

const steps = [
  ['CHOOSE', 'Clients compare strategy providers by history, drawdown and fees.', <path key="i" d="M10 40V8h20l8 8v24H10ZM29 8v9h9M17 24h14m-14 8h9" />],
  ['ALLOCATE', 'They set how much to commit and where copying should stop.', <g key="i"><path d="M7 15h12m10 0h12M7 33h20m10 0h4" /><circle cx="24" cy="15" r="5" /><circle cx="32" cy="33" r="5" /></g>],
  ['REVIEW', 'They track open trades and results, and can pause or leave.', <path key="i" d="M12 41V7h24v34M7 41h34M29 23v4M12 7l14 5v29" />],
];

export default function Journey() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="ac-journey-heading">
      <h2 id="ac-journey-heading" className={`${title} mx-auto flex w-full max-w-[1500px] scroll-mt-28 items-center gap-[26px] text-center font-normal text-[#80692f] max-md:text-left`}><span className={rule} />FOLLOW. COPY. MANAGE.<span className={rule} /></h2>
      <div className="mx-auto mt-[clamp(14px,3.6svh,40px)] grid w-full max-w-[1500px] flex-1 grid-cols-[1fr_1.25fr] gap-[clamp(26px,6vw,110px)] max-lg:gap-7 max-md:grid-cols-1 max-md:grid-rows-[auto_1fr] max-md:gap-4">
        <div className="flex flex-col gap-[clamp(12px,2.4svh,24px)]">
          <div className="grid max-w-[560px] gap-2">
            <p className="text-[15px] font-semibold text-[#80692f]">THE CLIENT JOURNEY</p>
            <p className={`${text} text-[#5f5966]`}>A copy trading system with strategy providers gives newer clients someone to follow and skilled traders an audience.</p>
            <p className={`${text} text-[#5f5966]`}>Your rules, your fees, your brand. Ask for a copy trading software demo and see each step.</p>
          </div>
          <figure className="relative min-h-[clamp(84px,13svh,140px)] flex-1 overflow-hidden rounded-[clamp(16px,1.6vw,26px)]"><img className={cover} src="/images/sections/sticky-notes.webp" alt="A team planning with sticky notes on a whiteboard" loading="lazy" /></figure>
          <a className={`${button} border border-[#b6abbf] bg-white text-[#40393f] hover:bg-[#e9e3ef]`} href="/contact">Book a demo {arrow}</a>
        </div>
        <ol className="grid list-none grid-rows-3 gap-[clamp(8px,1.8svh,20px)] border-l-2 border-[#d3c7a6] pl-[clamp(20px,2.4vw,40px)]">
          {steps.map(([name, line, icon], i) => (
            <li key={name} className="relative flex before:absolute before:top-1/2 before:left-[calc(-1*clamp(20px,2.4vw,40px)-9px)] before:h-4 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-[#a18b54] before:shadow-[0_0_0_5px_#f7f6f9]">
              <article className="flex w-full items-center gap-[clamp(14px,2vw,34px)] rounded-[clamp(16px,1.6vw,26px)] border border-[#dfd9e5] bg-white px-[clamp(16px,2.2vw,36px)] py-3">
                <div className="grid aspect-square w-[clamp(46px,min(6vw,11svh),104px)] shrink-0 place-items-center rounded-[22%] bg-[#f1ece2] text-[#8a7033]"><svg className="w-[62%]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg></div>
                <div>
                  <p className="mb-1 text-[15px] font-semibold text-[#80692f]">STEP 0{i + 1}</p>
                  <h3 className="text-[clamp(19px,min(2.1vw,4svh),38px)] leading-[1.1] font-normal tracking-[-.035em] text-[#36323a]">{name}</h3>
                  <p className={`${text} mt-1.5 text-[#5f5966]`}>{line}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
