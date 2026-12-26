const panel = 'absolute bg-(--brand-background)';

export default function Hero() {
  return (
    <section className="relative isolate h-(--hc-h) min-h-(--hc-h) min-w-0 overflow-hidden bg-[#15121e] text-(--brand-text) [--hc-h:clamp(500px,calc(100svh_-_120px),700px)] max-[33.8125rem]:[--hc-h:640px]" aria-labelledby="pamm-heading">
      <figure className="absolute inset-0 max-[33.8125rem]:top-[115px] max-[33.8125rem]:bottom-[220px]"><img className="block h-full w-full max-w-full object-contain" src="/images/hero-pamm-art.svg" alt="A sculptural purple allocation tower with a cyan and violet circular allocation diagram." width="1200" height="1000" fetchPriority="high" /></figure>
      <div className={`${panel} top-0 left-0 w-[29%] rounded-br-[35px] px-[25px] pt-[26px] pb-[25px] md:max-[68.8125rem]:w-[33%] md:max-[68.8125rem]:p-[23px] max-md:w-[53%] max-md:rounded-br-[25px] max-md:px-[18px] max-md:py-[21px] max-[33.8125rem]:w-[51%] max-[33.8125rem]:px-3.5 max-[33.8125rem]:py-[18px]`}>
        <span className="block text-[6px] leading-[1.7] tracking-[1.5px] text-(--brand-violet) max-md:text-[5px] max-md:tracking-[1.1px]">PAMM / PERCENTAGE ALLOCATION</span>
        <p className="mt-4 font-[Georgia,serif] text-[30px] leading-[1.18] text-[#ded5e7] md:max-[68.8125rem]:text-[24px] max-md:mt-3.5 max-md:text-[22px] max-[33.8125rem]:text-[21px]">A clearer view.<br />A considered setup.</p>
      </div>
      <p className={`${panel} top-0 right-0 w-[30%] rounded-bl-[35px] p-[30px] text-[12px] leading-[1.75] text-(--brand-muted-dark) md:max-[68.8125rem]:w-[32%] md:max-[68.8125rem]:p-[23px] md:max-[68.8125rem]:text-[11px] max-md:w-[43%] max-md:rounded-bl-[25px] max-md:px-4 max-md:py-[22px] max-md:text-[10px] max-[33.8125rem]:w-[47%] max-[33.8125rem]:px-3.5 max-[33.8125rem]:py-[18px]`}>Bring allocation and management into one conversation. Explore a module shaped around your brokerage ecosystem.</p>
      <div className={`${panel} bottom-0 left-0 w-[53%] rounded-tr-[35px] px-7 pt-[25px] pb-7 max-md:bottom-[118px] max-md:w-full max-md:rounded-tr-[25px] max-md:p-5 max-[33.8125rem]:bottom-[110px]`}>
        <h1 id="pamm-heading" className="font-[Georgia,serif] text-[clamp(41px,4.9vw,83px)] leading-[1.05] font-normal tracking-[-.035em] max-md:text-[clamp(36px,8.5vw,53px)]">ANOTHER VIEW<br />OF ALLOCATION.</h1>
        <span className="mt-5 block text-[7px] tracking-[1.7px] text-(--brand-violet) max-md:mt-[15px] max-md:text-[6px]">THE AYNZENIX PERSPECTIVE.</span>
      </div>
      <div className={`${panel} right-0 bottom-0 flex w-[31%] flex-col items-start gap-[17px] rounded-tl-[35px] p-[25px] md:max-[68.8125rem]:w-[35%] md:max-[68.8125rem]:p-5 max-md:left-0 max-md:w-full max-md:gap-3.5 max-md:rounded-none max-md:p-5 max-[33.8125rem]:min-h-[110px]`}>
        <span className="text-[10px] text-(--brand-muted-dark) max-md:text-[9px]">A bigger picture, in perspective.</span>
        <a className="inline-flex min-h-[43px] items-center justify-center gap-[22px] rounded-[30px] border border-transparent bg-(--brand-white) px-5 py-[13px] text-[11px] leading-normal text-(--brand-ink) no-underline [transition:background-color_.2s,border-color_.2s] motion-reduce:[transition:none] [&:hover]:bg-(--brand-purple-soft) md:max-[68.8125rem]:gap-2.5 md:max-[68.8125rem]:px-3.5 md:max-[68.8125rem]:text-[9px] max-md:min-h-10 max-md:gap-[15px] max-md:px-[17px] max-md:py-3 max-md:text-[10px]" href="/contact">Discuss your PAMM setup <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
