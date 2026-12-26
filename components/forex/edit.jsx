import EditorialLink, { lightTone } from './editorial-link';

const figure = 'm-0 flex min-h-0 min-w-0 flex-col';
const imageLink = 'group relative block min-h-0 flex-1 overflow-hidden rounded-[10px] bg-(--brand-purple-soft)';
const image = 'block h-full w-full object-cover [filter:saturate(.65)] [transition:transform_.8s_cubic-bezier(.2,.65,.3,1),filter_.5s] group-hover:[filter:saturate(.9)] group-hover:[transform:scale(1.035)] motion-reduce:[transition:none] motion-reduce:group-hover:[transform:none]';

function Figure({ className = '', href, label, position = '', ...img }) {
  return (
    <figure className={`${figure} ${className}`}>
      <a className={imageLink} href={href} aria-label={label}><img className={`${image} ${position}`} {...img} loading="lazy" decoding="async" /></a>
    </figure>
  );
}

export default function Edit() {
  return (
    <section className="bg-(--brand-paper) px-[clamp(15px,2.6vw,50px)] pt-[clamp(60px,7vw,110px)] pb-[clamp(65px,7vw,110px)] text-(--brand-ink) md:max-lg:px-[18px] max-md:px-2 max-md:pt-[52px] max-md:pb-[54px]" aria-labelledby="forex-edit-heading">
      <header className="text-center">
        <p className="font-[Georgia,'Times_New_Roman',serif] text-[clamp(30px,3.5vw,56px)] leading-none font-normal tracking-[-1.7px] text-(--brand-purple-ink) italic max-md:text-[35px] max-md:tracking-[-1px]">an ecosystem of</p>
        <h2 id="forex-edit-heading" className="mt-2.5 text-[clamp(25px,3.3vw,54px)] leading-[1.12] font-normal tracking-[-1.6px] text-balance max-md:mx-auto max-md:max-w-[530px] max-md:text-[clamp(25px,6.3vw,40px)] max-md:tracking-[-1px]">EXTRAORDINARY POSSIBILITIES</h2>
      </header>
      <div className="mt-[clamp(32px,4vw,62px)] grid h-[clamp(470px,65svh,720px)] grid-cols-[1fr_1fr_1fr] gap-[clamp(14px,1.7vw,30px)] md:max-lg:h-[510px] md:max-lg:gap-4 max-md:mt-7 max-md:h-auto max-md:grid-cols-[1fr_1fr] max-md:gap-x-[13px] max-md:gap-y-[23px]">
        <Figure className="max-md:min-h-[400px]" position="object-[45%_center]" href="/products/aynx-core" label="Explore the foundations of your brokerage with AynX Core" src="/images/vortex-institutional.jpg" alt="Modern financial district architecture seen from below." width="720" height="480" />
        <div className="grid min-h-0 min-w-0 grid-rows-[1fr_1fr] gap-[clamp(16px,1.9vw,30px)] max-md:h-[400px] max-md:gap-[19px]">
          <Figure href="/products/aynx-trader" label="Explore the AynX Trader workspace" src="/images/vortex-markets.jpg" alt="Candlestick charts and technical indicators on a trading screen." width="720" height="480" />
          <Figure href="/products/aynx-connect" label="Explore AynX Connect integrations" src="/images/vortex-analytics.jpg" alt="An analytics dashboard displayed on a laptop in a workspace." width="720" height="480" />
        </div>
        <div className="flex min-h-0 min-w-0 flex-col items-start pt-[clamp(42px,6vw,100px)] pb-[5px] max-md:col-[1/-1] max-md:p-0">
          <Figure className="w-full flex-1 max-md:h-[260px] max-md:flex-none" position="object-[49%_center]" href="/company/partnership" label="Explore partnership with Aynzenix" src="/images/project-team.jpg" alt="A team collaborating around a laptop and sharing ideas." width="1200" height="720" />
          <EditorialLink className={`${lightTone} mt-[25px] min-w-[215px] gap-6 pl-[22px] text-[10px] md:max-lg:w-full md:max-lg:min-w-0 md:max-lg:gap-2.5 md:max-lg:pl-[15px] md:max-lg:text-[9px] max-md:mt-5 max-md:self-center`} href="/products/aynx-trader">Explore the ecosystem</EditorialLink>
        </div>
      </div>
    </section>
  );
}
