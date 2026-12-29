/**
 * Fills the screen exactly together with the site header (the header strip is 110, 94 or 88px tall,
 * see app/layout.jsx). src/forex-hero.js draws the coins in `#forex-coins`:
 * beside the text on wide screens, and below it on upright ones.
 */
export default function Hero() {
  return (
    <section className="relative isolate -mx-3.5 -mt-3.5 flex h-[calc(100svh-110px)] min-h-[500px] flex-col overflow-hidden bg-(--brand-background) text-white max-lg:h-[calc(100svh-94px)] max-md:-mx-2.5 max-md:-mt-2.5 max-md:min-h-[600px] max-[37.5625rem]:h-[calc(100svh-88px)]" aria-labelledby="forex-hero-heading">
      <div className="absolute inset-0 -z-2 [background:radial-gradient(ellipse_70%_75%_at_50%_112%,#7543d6cc,transparent),radial-gradient(ellipse_48%_70%_at_0%_70%,#23727680,transparent),radial-gradient(ellipse_50%_75%_at_100%_60%,#556078b3,transparent)] [mask-image:linear-gradient(transparent,#000_45%)]" aria-hidden="true" />
      <canvas id="forex-coins" className="absolute inset-0 -z-1 h-full w-full opacity-0 [transition:opacity_.6s] [&.is-ready]:opacity-100 motion-reduce:[transition:none]" aria-hidden="true" />
      <div className="mx-auto flex min-h-0 w-full max-w-[1100px] flex-1 flex-col items-center justify-center px-5 pb-[5svh] text-center [@media(max-aspect-ratio:1/1)]:justify-start [@media(max-aspect-ratio:1/1)]:pt-[4.5svh] max-[37.5625rem]:px-4">
        <p className="mb-[clamp(8px,1.8svh,18px)] text-[clamp(16px,1.2vw,20px)] font-semibold text-[#d3bcff]">For new and growing brokers</p>
        <h1 id="forex-hero-heading" className="text-[clamp(30px,min(4.4vw,9.6svh),92px)] [@media(max-aspect-ratio:1/1)]:text-[clamp(30px,9.8vw,84px)] leading-[1] font-[700] tracking-[-.045em]">Turnkey forex broker solution.<br />Launched as your own.</h1>
        <p className="mt-[clamp(14px,2.8svh,28px)] max-w-[640px] text-[clamp(17px,min(1.35vw,2.8svh),23px)] leading-[1.5] text-balance text-[#dfe4ee]">A turnkey forex broker solution that joins platform, liquidity, CRM and integrations, so you can launch under your own name.</p>
        <div data-coins-below className="mt-[clamp(18px,4svh,40px)] flex flex-wrap items-center justify-center gap-3 max-[37.5625rem]:gap-2">
          <a href="/products/aynx-trader" className="inline-flex min-h-[54px] items-center rounded-[15px] bg-(--brand-primary) px-7 text-[17px] font-semibold [transition:background-color_.2s] hover:bg-[#8a5ae6] max-[37.5625rem]:min-h-[50px] max-[37.5625rem]:px-4 max-[37.5625rem]:text-[15px]">Where your clients trade</a>
          <a href="/products/aynx-core" className="inline-flex min-h-[54px] items-center rounded-[15px] border border-[#e2e5f04d] bg-[#cfddf21c] px-7 text-[17px] font-semibold backdrop-blur-[10px] [transition:background-color_.2s] hover:bg-[#cfddf23b] max-[37.5625rem]:min-h-[50px] max-[37.5625rem]:px-4 max-[37.5625rem]:text-[15px]">Run the business side. See AynX Core</a>
        </div>
        <p className="mt-[clamp(12px,2.6svh,26px)] flex flex-wrap justify-center gap-x-6 gap-y-1 text-[clamp(15px,1.05vw,18px)] text-[#dfe4ee]"><span>Your brand in front. One ecosystem behind it.</span><strong className="font-semibold text-white">YOUR MARKET. YOUR NAME.</strong></p>
      </div>
    </section>
  );
}
