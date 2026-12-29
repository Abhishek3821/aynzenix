import { h2, lead, section, wrap } from './ui';

const products = [['AynX Trader', '/products/aynx-trader', 'left-0 top-0'], ['AynX Copy', '/products/aynx-copy', 'right-0 top-0'], ['PAMM', '/products/pamm', 'left-0 bottom-0'], ['MAM', '/products/mam', 'right-0 bottom-0']];

/** AynX Core in the middle, joined to the trading products around it. */
export default function Linked() {
  return (
    <section aria-labelledby="core-linked" className={`${section} bg-(--brand-background) text-(--brand-text)`}>
      <div className={`${wrap} grid grid-cols-[1fr_1.1fr] items-center gap-[clamp(32px,6vw,104px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
        <div>
          <h2 id="core-linked" className={h2}>CRM for forex brokers, linked to trading.</h2>
          <p className={`${lead} text-(--brand-muted-dark)`}>A brokerage CRM integrated with trading platform tools can cut repeated entry. Ask us how AynX Core can work with your trading setup, copy trading, PAMM or MAM.</p>
        </div>
        <div className="relative mx-auto aspect-[1.35] w-full max-w-[640px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 540 400" fill="none" aria-hidden="true">
            <g stroke="#b899f5" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round"><path d="M90 60C90 200 180 200 270 200" /><path d="M450 60C450 200 360 200 270 200" /><path d="M90 340C90 200 180 200 270 200" /><path d="M450 340C450 200 360 200 270 200" /></g>
          </svg>
          <span className="absolute top-1/2 left-1/2 grid aspect-square w-[31%] -translate-1/2 place-items-center rounded-[28%] bg-[linear-gradient(145deg,#9a6bf0,#5a2bb8)] shadow-[0_30px_80px_-10px_#7543d6b3]"><img className="w-[72%]" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="AynX Core" width="120" height="120" loading="lazy" /></span>
          {products.map(([name, href, at]) => <a key={name} href={href} className={`absolute grid h-[27%] w-[33%] place-items-center rounded-[20px] border border-white/20 bg-[#1b1930] text-[clamp(16px,1.4vw,21px)] font-bold [transition:background-color_.2s] hover:bg-(--brand-primary) motion-reduce:[transition:none] ${at}`}>{name}</a>)}
        </div>
      </div>
    </section>
  );
}
