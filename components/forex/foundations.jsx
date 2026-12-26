const tile = 'm-0 min-w-0 overflow-hidden rounded-[22px] max-md:rounded-[17px]';

function Card({ className = 'bg-[#211c30]', title, text, number, label, href, link }) {
  return (
    <article className={`${tile} flex flex-col items-start p-[clamp(20px,2vw,32px)] text-(--brand-text) max-lg:p-[19px] max-md:px-[15px] max-md:py-[19px] ${className}`}>
      <h3 className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(22px,2vw,31px)] leading-[1.1] font-normal tracking-[-1px] max-lg:text-[23px] max-md:text-[24px] max-md:tracking-[-.7px]">{title}</h3>
      <p className="mt-[15px] max-w-[280px] text-[11px] leading-[1.65] text-[#b6aebf] max-lg:text-[10px] max-md:mt-[13px] max-md:text-[11px]">{text}</p>
      <div className="mt-auto flex w-full flex-col items-start pt-[22px]">
        <strong className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(44px,4.4vw,69px)] leading-[.9] font-normal tracking-[-3px] text-[#ccb0f3] max-md:text-[48px]">{number}</strong>
        <span className="mt-[11px] text-[6px] tracking-[1.4px] text-[#a99ab9]">{label}</span>
        <a className="mt-3 flex w-full justify-between gap-[15px] text-[11px] text-[#d5bff4] underline-offset-4 hover:underline max-md:text-[10px]" href={href}>{link} <span aria-hidden="true">↗</span></a>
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
        <h2 id="fx-foundations-heading" className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(35px,4.3vw,70px)] leading-[1.05] font-normal tracking-[-2.8px] max-lg:text-[43px] max-md:text-[clamp(37px,9vw,54px)] max-md:tracking-[-1.8px]">Your foundations.</h2>
        <p className="max-w-[340px] text-[11px] leading-[1.75] text-(--brand-muted-dark) max-md:max-w-[420px] max-md:text-[12px]">A brokerage is more than a platform.<br />Build a connected experience, one considered detail at a time.</p>
        <a className="flex items-center justify-between gap-[22px] rounded-[30px] border border-[#b899f540] bg-(--brand-raised) px-[18px] py-3.5 text-[10px] text-[#e1d2f4] max-lg:col-[2] max-lg:[justify-self:start] max-md:col-auto max-md:px-4 max-md:py-[11px]" href="/contact"><span>Build with Aynzenix</span><span className="text-[17px]" aria-hidden="true">↗</span></a>
      </header>
      <div className="grid auto-rows-[minmax(270px,auto)] grid-cols-[repeat(4,minmax(0,1fr))] gap-4 max-lg:auto-rows-[minmax(260px,auto)] max-lg:gap-3 max-md:auto-rows-[minmax(280px,auto)] max-md:grid-cols-[repeat(2,minmax(0,1fr))] max-md:gap-[11px]">
        <Card title="A clearer view." text="Bring charts, markets, and trading tools into a workspace that puts perspective first." number="01" label="THE EXPERIENCE" href="/products/aynx-trader" link="AynX Trader" />
        <Photo src="/images/vortex-terminal.jpg" alt="A trading workspace across desktop and mobile devices." width="720" height="480" />
        <Card className="bg-[#18282e] max-md:col-[2] max-md:row-[2]" title="The bigger picture." text="Bring accounts and brokerage operations into a more considered management view." number="02" label="THE OPERATIONS" href="/products/aynx-core" link="AynX Core" />
        <Photo className="max-md:col-[1] max-md:row-[2]" src="/images/vortex-analytics.jpg" alt="A laptop displaying analytics and business dashboards." width="720" height="480" />
        <Photo className="max-md:col-[2] max-md:row-[3]" src="/images/hero-connect-art.svg" alt="An original purple and cyan connected technology illustration." width="1200" height="1000" />
        <Card className="bg-[#211c30] max-md:col-[1] max-md:row-[3]" title="Better, connected." text="Make room for the integrations that bring your technology ecosystem together." number="03" label="THE CONNECTIONS" href="/products/aynx-connect" link="AynX Connect" />
        <Photo src="/images/project-team.jpg" alt="A team sharing ideas and working on technology together." width="1200" height="720" />
        <Card className="bg-[#18282e]" title="A shared ambition." text="Start with a conversation. Explore an approach shaped around your business and its next chapter." number="04" label="THE PARTNERSHIP" href="/company/partnership" link="Grow together" />
      </div>
    </section>
  );
}
