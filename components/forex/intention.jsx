import EditorialLink from './editorial-link';

export default function Intention() {
  return (
    <section className="grid min-h-[clamp(560px,78svh,780px)] grid-cols-[1.1fr_1fr] overflow-hidden rounded-[22px] bg-(--brand-background) text-(--brand-text) max-md:min-h-0 max-md:grid-cols-[1fr] max-md:rounded-[16px]" aria-labelledby="forex-intention-heading">
      <figure className="relative m-0 min-h-0 min-w-0 bg-(--brand-surface) max-md:h-[clamp(280px,82vw,480px)]">
        <img className="absolute inset-0 h-full w-full object-cover object-[50%_72%] [filter:saturate(.75)_brightness(.88)]" src="/images/financial-workspace.jpg" alt="A sunlit meeting room with a long wooden table and floor-to-ceiling windows." width="1200" height="1500" loading="lazy" decoding="async" />
      </figure>
      <div className="flex flex-col items-start justify-center px-[clamp(32px,5.5vw,104px)] py-[clamp(56px,6vw,96px)] max-md:px-5 max-md:pt-9 max-md:pb-11">
        <h2 id="forex-intention-heading" className="font-normal">
          <em className="block font-[Georgia,'Times_New_Roman',serif] text-[clamp(44px,5vw,84px)] leading-none font-normal tracking-[-.035em] text-(--brand-violet)">Engineered</em>
          <span className="mt-2 block text-[clamp(34px,3.9vw,66px)] leading-[1.08] tracking-[-.04em]">with intention.</span>
        </h2>
        <p className="mt-[clamp(26px,2.6vw,42px)] max-w-[30em] text-[clamp(16px,1.2vw,20px)] leading-[1.6] text-pretty">Your brokerage is more than a trading screen. It is the experience you create, the connections you build, and the way everything works together.</p>
        <p className="mt-4 max-w-[34em] text-[clamp(14px,1vw,16px)] leading-[1.7] text-pretty text-(--brand-muted-dark)">Bring platforms, operations, and integrations into one considered ecosystem. Shaped around your business. Made for your next chapter.</p>
        <EditorialLink className="mt-[clamp(28px,2.8vw,44px)] gap-6 border-[#b899f540] bg-(--brand-raised) pl-[22px] text-[14px] text-(--brand-text) hover:bg-[#292139]" href="/contact">Let&#39;s build your brokerage</EditorialLink>
      </div>
    </section>
  );
}
