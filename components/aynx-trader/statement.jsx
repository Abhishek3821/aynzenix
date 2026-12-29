import { focus, h2, section, text } from './styles';
import Watchlist from './watchlist';

const bentoCard = 'relative flex flex-col overflow-hidden rounded-[28px] p-[clamp(24px,2.4vw,38px)] max-md:rounded-[22px] max-md:p-[22px]';
const h3 = 'text-[clamp(22px,1.8vw,30px)] font-semibold tracking-[-.03em]';
const copy = 'mt-[10px] max-w-[40ch] text-[15px] leading-[1.65]';

const apps = [
  { icon: 'M4 17 9.5 10l4 4L20 6', style: { '--c': '#e0a43b' } },
  { icon: 'M12 4a8 8 0 1 0 8 8M12 8.5a3.5 3.5 0 1 0 3.5 3.5M12 12l7-7', style: { '--c': '#3acac8' } },
  { icon: 'M12 3 21 20H3ZM8 14h8', style: { '--c': '#ffffff', '--t': '#4b2b8a' } },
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
        <h2 id="at-statement-heading" className={`${h2} max-w-[15ch] min-[48rem]:text-[clamp(38px,4.8vw,80px)]`}>Give every client a reason to log back in.</h2>
        <div className="max-w-[46ch] [justify-self:end] max-[56.3125rem]:[justify-self:start]">
          <p className={`${text} text-(--brand-muted)`}>A forex client returns for prices, positions and funds. Keep all three under your brand, in one place.</p>
          <a className={`mt-[22px] inline-flex items-center gap-[10px] rounded-[999px] bg-[#1d1a2b] px-[22px] py-[13px] text-[15px] font-medium text-white [transition:background_.25s] [&:hover]:bg-(--brand-primary) ${focus}`} href="/contact">Plan your platform with us</a>
        </div>
      </header>

      <div className="mt-[clamp(44px,7vh,80px)] grid grid-cols-[1.1fr_.9fr] grid-rows-[auto_auto] gap-[clamp(14px,1.4vw,22px)] max-[56.3125rem]:grid-cols-[1fr_1fr] max-[40.0625rem]:grid-cols-[1fr]">
        <article className={`${bentoCard} [grid-row:span_2] bg-[#11121c] bg-[radial-gradient(90%_60%_at_100%_0%,#2a1d4a_0%,transparent_60%)] text-[#f3f0fa] max-[56.3125rem]:col-span-full max-[56.3125rem]:[grid-row:auto]`}>
          <div>
            <h3 className={h3}>Your pairs, front and centre</h3>
            <p className={`${copy} text-[#a59fb6]`}>Traders keep favourite pairs on top, with gold, oil and indices close by.</p>
          </div>
          <Watchlist />
        </article>

        <article className={`${bentoCard} group/chart min-h-[340px] border border-[#e3ddec] bg-white pb-0`}>
          <div>
            <h3 className={h3}>From analysis to action</h3>
            <p className={`${copy} text-(--brand-muted)`}>Mark a level, add an indicator and place the trade without losing sight of the price.</p>
          </div>
          <figure className="mt-[26px] mr-[calc(-1*clamp(24px,2.4vw,38px))] min-h-[190px] flex-1 overflow-hidden rounded-tl-[16px] border-t border-l border-[#e3ddec] [box-shadow:-20px_-10px_50px_-30px_#2a1b4d66] max-md:mr-[-22px]">
            <img className="h-full w-full object-cover object-left-top [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-[:hover]/chart:[transform:scale(1.03)_translate(-1%,-1%)] motion-reduce:[transition:none]" src="/images/showcase-chart.svg" alt="AynX Trader chart with candlesticks and an order planner." width="1280" height="660" loading="lazy" decoding="async" />
          </figure>
        </article>

        <article className={`${bentoCard} group/brand min-h-[260px] bg-[linear-gradient(140deg,#2a1a4a_0%,#4b2b8a_55%,#7543d6_100%)] text-white`}>
          <div>
            <h3 className={h3}>Your brand on every screen</h3>
            <p className={`${copy} text-[#e3d8f8]`}>Your logo on the login, your colours on the chart, your domain in the bar.</p>
          </div>
          <ul className="mt-auto flex flex-wrap gap-[18px] pt-[26px]" aria-hidden="true">
            {apps.map((app, i) => (
              <li key={app.icon} style={app.style}>
                <span className={i === 1 ? raisedIcon : flatIcon}><svg className="w-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={app.icon} /></svg></span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
