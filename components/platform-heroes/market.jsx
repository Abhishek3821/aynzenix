import { buttonBase, hero, page, primary } from './styles';

const action = `${buttonBase} max-md:gap-2.5 max-md:px-[15px] max-md:py-3 max-md:text-[9px] max-[23.1875rem]:px-3 max-[23.1875rem]:text-[8px]`;
const aside = 'absolute top-[53%] w-[24%] md:max-[68.8125rem]:w-[23%] max-md:hidden';
const note = 'text-[13px] text-(--brand-muted) md:max-[68.8125rem]:text-[11px]';
const statement = 'block font-normal tracking-[-.8px] md:max-[68.8125rem]:text-[22px]';

export default function MarketHero() {
  return (
    <main className={page}>
      <section aria-labelledby="market-heading" className={`${hero} h-(--hc-h) min-h-[780px] bg-(--brand-white) text-(--brand-ink) max-md:h-[740px] max-md:min-h-[740px]`}>
        <header className="relative z-1 px-5 pt-7 text-center max-md:px-4 max-md:pt-[30px]">
          <span className="inline-block rounded-[30px] border border-(--brand-border) px-3.5 py-[7px] text-[9px] text-(--brand-muted)">Meet AynX Market</span>
          <h1 id="market-heading" className="mt-[15px] text-[clamp(37px,4.6vw,76px)] leading-[1.04] font-medium tracking-[-.05em] md:max-[68.8125rem]:text-[49px] max-md:mt-[17px] max-md:text-[clamp(34px,8.3vw,55px)] max-[23.1875rem]:text-[32px]">Your next <span className="text-(--brand-primary)">perspective.</span><br />A world of markets.</h1>
        </header>
        <figure className="absolute bottom-[35px] left-1/2 h-[65%] w-[min(44%,560px)] [transform:translateX(-50%)] max-md:bottom-[55px] max-md:h-[66%] max-md:w-[86%]">
          <div className="absolute right-[-12%] bottom-0 left-[-12%] h-[77%] rounded-t-[50%] bg-[#d7c5f1] max-md:right-[-3%] max-md:left-[-3%]" aria-hidden="true" />
          <img className="relative mx-auto h-full w-[80%] rounded-t-[50%] object-cover object-[center_25%] saturate-[.55] [mask-image:linear-gradient(transparent,#000_9%,#000_78%,transparent)] max-md:w-[84%]" src="/images/style-portrait.jpg" alt="A thoughtful editorial portrait representing an individual market perspective." width="650" height="1000" fetchPriority="high" />
        </figure>
        <aside className={`${aside} left-[4%] max-w-[290px] md:max-[68.8125rem]:left-[3%]`}>
          <span className="[font-family:Georgia,serif] text-[55px] leading-[.7] text-(--brand-purple-ink)" aria-hidden="true">“</span>
          <p className={`${note} mt-3 leading-[1.65]`}>Every trader sees a different picture. Bring your tools, markets, and ideas into focus.</p>
          <strong className={`${statement} mt-[34px] text-[25px]`}>One workspace.</strong>
          <span className="mt-[7px] block text-[10px] text-(--brand-muted)">Your perspective, connected.</span>
        </aside>
        <aside className={`${aside} right-[4%] max-w-[280px] text-right md:max-[68.8125rem]:right-[3%]`}>
          <div className="flex flex-wrap justify-end gap-1.5">
            {['FOREX', 'DIGITAL ASSETS', 'INDICES'].map(tag => <span key={tag} className="rounded-[20px] bg-(--brand-purple-soft) p-[7px] text-[6px] tracking-[.5px] text-(--brand-purple-ink)">{tag}</span>)}
          </div>
          <strong className={`${statement} mt-7 text-[27px]`}>A broader view.</strong>
          <p className={`${note} mt-[13px] leading-[1.6]`}>A more considered<br />market experience.</p>
        </aside>
        <div className="absolute bottom-11 left-1/2 z-2 flex gap-2.5 whitespace-nowrap [transform:translateX(-50%)] max-md:bottom-[45px] max-md:gap-2">
          <a className={`${action} ${primary}`} href="/products/aynx-trader">Explore the workspace <span aria-hidden="true">↗</span></a>
          <a className={`${action} border-(--brand-border) bg-white hover:border-(--brand-violet)`} href="/contact">Let&apos;s talk</a>
        </div>
        <span className="absolute right-5 bottom-4 left-5 text-center text-[6px] tracking-[1.3px] text-(--brand-muted) max-md:text-[5px] max-md:tracking-[.8px]">HUMAN PERSPECTIVE. CONNECTED TECHNOLOGY.</span>
      </section>
    </main>
  );
}
