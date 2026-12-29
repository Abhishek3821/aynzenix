const tile = 'm-0 min-w-0 overflow-hidden rounded-[22px] max-md:rounded-[17px]';

function Card({ className = 'bg-[#211c30]', title, text, number, href }) {
  return (
    <article className={`${tile} flex flex-col items-start p-[clamp(20px,2vw,32px)] text-(--brand-text) max-lg:p-[19px] max-md:px-[15px] max-md:py-[19px] ${className}`}>
      <h3 className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(22px,2vw,31px)] leading-[1.1] font-normal tracking-[-1px] max-lg:text-[23px] max-md:text-[24px] max-md:tracking-[-.7px]"><a className="underline-offset-4 hover:underline" href={href}>{title}</a></h3>
      <p className="mt-[15px] max-w-[300px] text-[16px] leading-[1.55] text-[#d3cbdc] max-md:mt-[13px]">{text}</p>
      <div className="mt-auto flex w-full flex-col items-start pt-[22px]">
        <strong className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(44px,4.4vw,69px)] leading-[.9] font-normal tracking-[-3px] text-[#ccb0f3] max-md:text-[48px]">{number}</strong>
      </div>
    </article>
  );
}

function Photo({ className = '', ...img }) {
  return (
    <figure className={`${tile} min-h-[270px] bg-(--brand-raised) max-md:min-h-[280px] ${className}`}>
      <img className="block h-full w-full object-cover [filter:saturate(.65)]" {...img} loading="lazy" decoding="async" />
    </figure>
  );
}

export default function Foundations() {
  return (
    <section className="rounded-[24px] bg-(--brand-background) px-[clamp(14px,2.5vw,46px)] pt-[38px] pb-[clamp(48px,6vw,90px)] text-(--brand-text) max-md:rounded-[17px] max-md:px-[9px] max-md:pt-[29px] max-md:pb-9" aria-labelledby="fx-foundations-heading">
      <header className="mb-[27px] grid grid-cols-[1.25fr_1fr_auto] items-center gap-[30px] max-lg:grid-cols-[1fr_1fr] max-lg:gap-[22px] max-md:mb-[23px] max-md:grid-cols-[1fr] max-md:gap-[17px] max-md:px-[5px]">
        <h2 id="fx-foundations-heading" className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(35px,4.3vw,70px)] leading-[1.05] font-normal tracking-[-2.8px] max-lg:text-[43px] max-md:text-[clamp(37px,9vw,54px)] max-md:tracking-[-1.8px]">Your launch kit.</h2>
        <p className="max-w-[400px] text-[16px] leading-[1.6] text-(--brand-muted-dark) max-md:max-w-[420px]">Ask for a complete forex broker setup with liquidity and CRM, then shape it around the way you plan to operate.</p>
        <a className="flex items-center justify-between gap-[22px] rounded-[30px] border border-[#b899f540] bg-(--brand-raised) px-[18px] py-3.5 text-[15px] text-[#e1d2f4] max-lg:col-[2] max-lg:[justify-self:start] max-md:col-auto max-md:px-4 max-md:py-[11px]" href="/contact"><span>Request your plan</span><span className="text-[17px]" aria-hidden="true">↗</span></a>
      </header>
      <div className="grid auto-rows-[minmax(270px,auto)] grid-cols-[repeat(4,minmax(0,1fr))] gap-4 max-lg:auto-rows-[minmax(260px,auto)] max-lg:gap-3 max-md:auto-rows-[minmax(280px,auto)] max-md:grid-cols-[repeat(2,minmax(0,1fr))] max-md:gap-[11px]">
        <Card title="Trading platform." text="AynX Trader, or MT5 if your clients expect it, presented under your brand." number="01" href="/products/aynx-trader" />
        <Photo src="/images/vortex-terminal.jpg" alt="A trading workspace across desktop and mobile devices." width="720" height="480" />
        <Card className="bg-[#18282e] max-md:col-[2] max-md:row-[2]" title="Back office." text="Compare a forex broker solution with MT5 and back office tools for accounts and daily work." number="02" href="/products/aynx-core" />
        <Photo className="max-md:col-[1] max-md:row-[2]" src="/images/vortex-analytics.jpg" alt="A laptop displaying analytics and business dashboards." width="720" height="480" />
        <Photo className="max-md:col-[2] max-md:row-[3]" src="/images/hero-connect-art.svg" alt="An original purple and cyan connected technology illustration." width="1200" height="1000" />
        <Card className="bg-[#211c30] max-md:col-[1] max-md:row-[3]" title="Integrations." text="Connect liquidity, payments and other services your brokerage relies on." number="03" href="/products/aynx-connect" />
        <Photo src="/images/project-team.jpg" alt="A team sharing ideas and working on technology together." width="1200" height="720" />
        <Card className="bg-[#18282e]" title="Scope and budget." text="Your turnkey forex brokerage cost depends on the platforms, services and custom work you choose." number="04" href="/contact" />
      </div>
    </section>
  );
}
