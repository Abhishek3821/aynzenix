import EditorialLink from './editorial-link';

const text = 'max-w-[340px] text-[clamp(12px,.9vw,14px)] leading-[1.85] text-(--brand-muted-dark) md:max-lg:text-[12px] max-md:max-w-[380px] max-md:text-[13px]';

export default function Intention() {
  return (
    <section className="grid grid-cols-[1.35fr_1fr] items-center gap-[clamp(35px,6vw,110px)] bg-(--brand-background) px-[clamp(15px,2.6vw,50px)] pb-[clamp(65px,7vw,110px)] text-(--brand-text) md:max-lg:gap-[35px] md:max-lg:px-[18px] max-md:grid-cols-[1fr] max-md:gap-8 max-md:px-2 max-md:pb-[55px]" aria-labelledby="forex-intention-heading">
      <figure className="m-0 h-[clamp(490px,76svh,800px)] w-full min-w-0 overflow-hidden rounded-[14px] bg-(--brand-surface) md:max-lg:h-[540px] max-md:h-[clamp(330px,90vw,530px)] max-md:rounded-[12px]">
        <img className="block h-full w-full object-cover object-[22%_center] [filter:saturate(.65)]" src="/images/vortex-terminal.jpg" alt="A forex trading workspace with charts across a laptop, phone, and watch." width="720" height="480" loading="lazy" decoding="async" />
      </figure>
      <div className="flex max-w-[510px] flex-col items-center py-5 text-center max-md:w-full max-md:justify-self-center max-md:px-3.5 max-md:pt-1 max-md:pb-0">
        <span className="mb-[27px] text-[7px] font-medium tracking-[1.5px] text-[#a99cba] max-md:mb-[23px] max-md:text-[6px]">CONSIDERED IN EVERY DETAIL</span>
        <h2 id="forex-intention-heading" className="font-normal">
          <em className="block font-[Georgia,'Times_New_Roman',serif] text-[clamp(37px,4.4vw,72px)] leading-none font-normal tracking-[-2.5px] text-(--brand-violet) max-md:text-[53px] max-md:tracking-[-2px]">engineered</em>
          <span className="mt-[9px] block text-[clamp(25px,3vw,47px)] leading-[1.15] tracking-[-1.8px] md:max-lg:text-[29px] md:max-lg:tracking-[-1px] max-md:text-[34px] max-md:tracking-[-1.5px]">WITH INTENTION</span>
        </h2>
        <p className={`${text} mt-[31px] max-md:mt-[25px]`}>Your brokerage is more than a trading screen. It is the experience you create, the connections you build, and the way everything works together.</p>
        <p className={`${text} mt-[15px] max-md:mt-[13px]`}>Bring platforms, operations, and integrations into one considered ecosystem. Shaped around your business. Made for your next chapter.</p>
        <EditorialLink className="mt-[31px] min-w-[238px] gap-6 border-[#b899f540] bg-(--brand-raised) pl-[22px] text-[10px] text-(--brand-text) hover:bg-[#292139] max-md:mt-[25px]" href="/contact">Let&#39;s build your brokerage</EditorialLink>
        <span className="mt-[31px] text-[6px] leading-normal tracking-[1.4px] text-[#a99cba] max-md:mt-6">YOUR VISION. THE AYNZENIX APPROACH.</span>
      </div>
    </section>
  );
}
