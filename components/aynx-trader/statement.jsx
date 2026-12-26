import { focus, h2, section, text } from './styles';
import Watchlist from './watchlist';

const bentoCard = 'relative flex flex-col overflow-hidden rounded-[28px] p-[clamp(24px,2.4vw,38px)] max-md:rounded-[22px] max-md:p-[22px]';
const h3 = 'text-[clamp(22px,1.8vw,30px)] font-semibold tracking-[-.03em]';
const copy = 'mt-[10px] max-w-[40ch] text-[15px] leading-[1.65]';

const apps = [
  { name: 'Northwind', style: { '--c': '#e0a43b' } },
  { name: 'Orion FX', style: { '--c': '#3acac8' } },
  { name: 'Atlas', style: { '--c': '#ffffff', '--t': '#4b2b8a' } },
];

const appIcon = [
  'grid h-[62px] w-[62px] place-items-center rounded-[18px] bg-(--c) text-[24px] font-bold text-(--t,#fff)',
  '[box-shadow:0_16px_30px_-14px_#0008,inset_0_1px_0_#ffffff40] [transition:transform_.35s_cubic-bezier(.2,.7,.2,1)] motion-reduce:[transition:none]',
  'max-md:h-[54px] max-md:w-[54px] max-md:rounded-[15px] max-md:text-[21px]',
].join(' ');
// The middle icon sits a little higher, at rest and on hover.
const flatIcon = `${appIcon} group-[:hover]/brand:[transform:translateY(-4px)]`;
const raisedIcon = `${appIcon} [transform:translateY(-8px)] group-[:hover]/brand:[transform:translateY(-12px)]`;

export default function Statement() {
  return (
    <section className={`${section} bg-(--brand-paper) text-[#1d1a2b]`} aria-labelledby="at-statement-heading">
      <header className="grid grid-cols-[1.15fr_.85fr] [align-items:end] gap-[clamp(28px,5vw,96px)] max-[56.3125rem]:grid-cols-[1fr] max-[56.3125rem]:gap-[18px]">
        <h2 id="at-statement-heading" className={`${h2} max-w-[15ch] min-[48rem]:text-[clamp(38px,4.8vw,80px)]`}>Built for traders who read the chart first.</h2>
        <div className="max-w-[46ch] [justify-self:end] max-[56.3125rem]:[justify-self:start]">
          <p className={`${text} text-(--brand-muted)`}>Act in a single click and check the book from anywhere. AynX Trader puts every market, every chart and your brand in one clean workspace.</p>
          <a className={`mt-[22px] inline-flex items-center gap-[10px] rounded-[999px] bg-[#1d1a2b] px-[22px] py-[13px] text-[15px] font-medium text-white [transition:background_.25s] [&:hover]:bg-(--brand-primary) ${focus}`} href="/contact">See it with your instruments</a>
        </div>
      </header>

      <div className="mt-[clamp(44px,7vh,80px)] grid grid-cols-[1.1fr_.9fr] grid-rows-[auto_auto] gap-[clamp(14px,1.4vw,22px)] max-[56.3125rem]:grid-cols-[1fr_1fr] max-[40.0625rem]:grid-cols-[1fr]">
        <article className={`${bentoCard} [grid-row:span_2] bg-[#11121c] bg-[radial-gradient(90%_60%_at_100%_0%,#2a1d4a_0%,transparent_60%)] text-[#f3f0fa] max-[56.3125rem]:col-span-full max-[56.3125rem]:[grid-row:auto]`}>
          <div>
            <h3 className={h3}>Every market in one watchlist</h3>
            <p className={`${copy} text-[#a59fb6]`}>Forex, metals, indices, energies and digital assets side by side, with the same ticket for each.</p>
          </div>
          <Watchlist />
        </article>

        <article className={`${bentoCard} group/chart min-h-[340px] border border-[#e3ddec] bg-white pb-0`}>
          <div>
            <h3 className={h3}>Charts that stay out of the way</h3>
            <p className={`${copy} text-(--brand-muted)`}>Clean layouts, drawing tools and indicators that open when you need them and close when you don&apos;t.</p>
          </div>
          <figure className="mt-[26px] mr-[calc(-1*clamp(24px,2.4vw,38px))] min-h-[190px] flex-1 overflow-hidden rounded-tl-[16px] border-t border-l border-[#e3ddec] [box-shadow:-20px_-10px_50px_-30px_#2a1b4d66] max-md:mr-[-22px]">
            <img className="h-full w-full object-cover object-left-top [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-[:hover]/chart:[transform:scale(1.03)_translate(-1%,-1%)] motion-reduce:[transition:none]" src="/images/showcase-chart.svg" alt="AynX Trader chart with candlesticks and an order planner." width="1280" height="660" loading="lazy" decoding="async" />
          </figure>
        </article>

        <article className={`${bentoCard} group/brand min-h-[260px] bg-[linear-gradient(140deg,#2a1a4a_0%,#4b2b8a_55%,#7543d6_100%)] text-white`}>
          <div>
            <h3 className={h3}>Your brand on every screen</h3>
            <p className={`${copy} text-[#e3d8f8]`}>Logo, colours and domain are yours. Your traders see your name, not ours.</p>
          </div>
          <ul className="mt-auto flex flex-wrap gap-[18px] pt-[26px]" aria-label="Example white-label app icons">
            {apps.map((app, i) => (
              <li key={app.name} className="grid justify-items-center gap-[8px] text-[13px] text-[#e3d8f8]" style={app.style}>
                <span className={i === 1 ? raisedIcon : flatIcon} aria-hidden="true">{app.name[0]}</span>{app.name}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
