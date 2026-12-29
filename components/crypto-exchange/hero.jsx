import GraphicGrid from './graphic-grid';

const buttonClass = 'inline-flex min-h-[54px] items-center rounded-[15px] px-7 text-[17px] font-semibold [transition:background-color_.2s] motion-reduce:[transition:none] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:4px] max-[37.5625rem]:min-h-[48px] max-[37.5625rem]:px-4 max-[37.5625rem]:text-[15px]';

/**
 * Fills the screen exactly together with the site header (the header strip is 110, 94 or 88px tall,
 * see app/layout.jsx).
 */
export default function Hero() {
  return (
    <section className="relative isolate grid h-[calc(100svh-110px)] min-h-[500px] grid-cols-[1fr_1.16fr] items-center gap-[clamp(28px,3.2vw,64px)] overflow-hidden bg-(--brand-background) px-[clamp(24px,4.6vw,88px)] pt-[2svh] pb-[5svh] text-white max-lg:h-[calc(100svh-94px)] max-lg:min-h-[640px] max-lg:grid-cols-1 max-lg:grid-rows-[auto_minmax(0,1fr)] max-lg:gap-[3.2svh] max-lg:pt-[2.5svh] max-lg:pb-[2.5svh] max-[37.5625rem]:h-[calc(100svh-88px)] max-[37.5625rem]:px-3.5" aria-labelledby="exchange-heading">
      <div className="absolute inset-0 -z-1 [background:radial-gradient(ellipse_55%_80%_at_78%_58%,#7543d699,transparent),radial-gradient(ellipse_45%_60%_at_100%_100%,#2a9d9c66,transparent),radial-gradient(ellipse_50%_60%_at_0%_100%,#34425599,transparent)] [mask-image:linear-gradient(transparent,#000_40%)]" aria-hidden="true" />
      <div className="max-lg:text-center">
        <p className="mb-3 text-[15px] font-semibold text-[#cdb6ff]">AYNZENIX / CRYPTO EXCHANGE</p>
        <h1 id="exchange-heading" className="text-[clamp(30px,min(4vw,10.5svh),84px)] leading-[1.03] font-[700] tracking-[-.045em] max-lg:text-[clamp(28px,min(8.6vw,6svh),66px)]">Your White Label Crypto Exchange, Built To Grow.</h1>
        <p className="mt-[clamp(12px,3svh,28px)] max-w-[30em] text-[clamp(16px,min(1.3vw,2.8svh),22px)] leading-[1.5] text-[#dfe4ee] max-lg:mx-auto max-lg:text-balance">Launch a white label crypto exchange under your own brand, with trading, operations and integrations planned as one.</p>
        <div className="mt-[clamp(14px,4.2svh,40px)] flex flex-wrap items-center gap-3 max-lg:justify-center max-[37.5625rem]:gap-2">
          <a href="/contact" className={`${buttonClass} bg-(--brand-primary) hover:bg-[#8a5ae6]`}>Plan my exchange</a>
          <a href="/products/aynx-trader" className={`${buttonClass} border border-[#e2e5f04d] bg-[#cfddf21c] hover:bg-[#cfddf23b]`}>See the trader view</a>
        </div>
      </div>
      <GraphicGrid />
    </section>
  );
}
