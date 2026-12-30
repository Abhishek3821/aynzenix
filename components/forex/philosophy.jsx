export default function Philosophy() {
  return (
    <section className="relative grid grid-cols-[1fr_1.04fr] items-stretch gap-0 border border-[#b899f51f] p-[clamp(26px,3vw,48px)] text-(--brand-text) [background:radial-gradient(ellipse_at_90%_15%,#7543d618,transparent_60%),var(--brand-background)] max-md:grid-cols-[1fr] max-md:gap-7 max-md:p-[18px]" aria-labelledby="fx-philosophy-heading">
      <h2 className="col-span-full mb-[clamp(22px,3vw,42px)] text-[clamp(32px,3.6vw,60px)] leading-[1.06] font-semibold tracking-[-.045em] whitespace-nowrap max-md:mb-0 max-md:text-balance max-md:whitespace-normal" id="fx-philosophy-heading">Forex brokerage solutions for your next stage.</h2>
      <figure className="relative m-0 h-auto min-h-[460px] min-w-0 overflow-hidden rounded-[18px] bg-[#dedee9] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(transparent_42%,#0e0c1cdd),linear-gradient(110deg,#7543d60f,#3acac808)] md:max-[68.8125rem]:min-h-[440px] max-md:h-[330px] max-md:min-h-0 max-md:rounded-[14px]">
        <img className="absolute inset-0 block h-full w-full object-cover object-[45%_center] [filter:saturate(.45)_brightness(.8)]" src="/images/project-team.jpg" alt="A team bringing ideas together around a shared technology workspace." width="1200" height="720" loading="lazy" decoding="async" />
        <figcaption className="absolute right-[25px] bottom-[29px] left-7 z-1 max-md:bottom-[22px] max-md:left-[21px]"><span className="text-[14px] text-[#b8b0c4]">FROM IDEA TO OPENING DAY</span><strong className="mt-[13px] block text-[clamp(23px,2.3vw,35px)] leading-[1.12] font-normal tracking-[-1px] text-[#eee8f7] max-md:text-[28px]">Your ambition.<br />Our groundwork.</strong></figcaption>
      </figure>
      <div className="flex min-w-0 flex-col justify-between gap-[29px] bg-transparent pt-[9px] pb-[7px] pl-[clamp(30px,4vw,68px)] text-(--brand-text) md:max-[68.8125rem]:pl-[30px] max-md:min-h-0 max-md:px-1 max-md:pt-0 max-md:pb-[9px]">
        <div className="flex items-center justify-between gap-5"><span className="text-[14px] leading-normal text-[#c7a7ee]">WHAT WE BELIEVE</span><img className="h-[45px] w-[45px] object-contain max-md:h-[38px] max-md:w-[38px]" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix" width="58" height="58" loading="lazy" /></div>
        <div>
          <span className="block h-[37px] font-[Georgia,serif] text-[66px] leading-none text-[#9e7ac9]" aria-hidden="true">“</span>
          <blockquote className="mt-[22px] max-w-[590px] font-[Arial,Helvetica,sans-serif] text-[clamp(28px,3vw,47px)] leading-[1.13] font-normal tracking-[-1.7px] text-[#efe9f7] md:max-[68.8125rem]:text-[32px] md:max-[68.8125rem]:tracking-[-1.1px] max-md:mt-[17px] max-md:text-[clamp(29px,7.3vw,42px)] max-md:tracking-[-1.1px]">A brokerage is won on trust. <em className="mt-[7px] block font-[Georgia,'Times_New_Roman',serif] font-normal tracking-[-1.8px] text-[#c7a7ee] max-md:tracking-[-1.1px]">Build yours to earn it.</em></blockquote>
          <p className="mt-6 max-w-[385px] text-[clamp(16px,1.15vw,20px)] leading-[1.85] text-[#cfc5dc] max-md:mt-5 max-md:max-w-[480px]">Clear pricing, reliable access and responsive service start with systems your team understands.</p>
        </div>
      </div>
    </section>
  );
}
