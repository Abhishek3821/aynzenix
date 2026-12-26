const welcomeCollage = [
  { src: '/images/vortex-institutional.jpg', alt: 'Architecture in a financial district.', width: '720', height: '480' },
  { src: '/images/project-team.jpg', alt: 'People sharing ideas together.', width: '1200', height: '720' },
  { src: '/images/hero-exchange-art.svg', alt: 'Purple and cyan digital asset illustration.', width: '1200', height: '1000' },
  { src: '/images/vortex-analytics.jpg', alt: 'A business analytics workspace.', width: '720', height: '480' },
  { src: '/images/hero-connect-art.svg', alt: 'Connected technology illustration.', width: '1200', height: '1000' },
  { src: '/images/vortex-markets.jpg', alt: 'Digital market charts and indicators.', width: '720', height: '480' },
];

export default function Welcome() {
  return (
    <section className="text-(--brand-ink) grid grid-cols-[1fr_1fr] max-md:grid-cols-[1fr] items-center bg-(--brand-paper) px-[clamp(18px,3vw,55px)] max-md:px-[14px] md:max-[68.8125rem]:px-[25px] py-[clamp(48px,6vw,100px)] max-md:py-[43px] gap-[clamp(30px,5vw,80px)] max-md:gap-[29px] md:max-[68.8125rem]:gap-[30px]" aria-labelledby="cb-welcome-heading">
      <div>
        <p className="text-(--brand-purple-ink) text-[8px] max-md:text-[7px] font-medium tracking-[1.4px] max-md:tracking-[1px] leading-[1.7]">YOUR NEXT CONVERSATION STARTS HERE</p>
        <h2 className="mt-[20px] text-[clamp(32px,3.5vw,56px)] max-md:text-[clamp(33px,8.1vw,48px)] leading-[1.08] tracking-[-.045em] max-md:tracking-[-1.4px] font-medium" id="cb-welcome-heading">Welcome to<br /><span className="text-(--brand-purple-ink)">what comes next.</span></h2>
        <p className="mt-[22px] max-md:mt-[19px] font-[Georgia,serif] italic max-w-[520px] text-[19px] max-md:text-[18px] leading-[1.55] text-[#766184]">A new brokerage. A broader perspective. A connected approach to the technology behind your business.</p>
        <p className="mt-[22px] max-md:mt-[19px] max-w-[520px] text-[12px] leading-[1.85] text-(--brand-muted)">Explore your ideas with Aynzenix. From a trader's first interaction to the operations and integrations behind it, bring every part of your vision into the conversation.</p>
        <div className="flex items-center flex-wrap mt-[31px] max-md:mt-[25px] gap-[12px]">
          <a className="inline-flex items-center justify-center min-h-[43px] max-md:min-h-[40px] rounded-[30px] bg-(--brand-primary) text-(--brand-white) text-[11px] max-md:text-[10px] leading-[1.5] no-underline [transition:background-color_.2s,border-color_.2s] px-[20px] max-md:px-[17px] py-[13px] max-md:py-[12px] border border-transparent gap-[22px] max-md:gap-[15px] [&:hover]:bg-(--brand-primary-hover)" href="/company/about-us">Meet Aynzenix</a>
          <a className="inline-flex items-center justify-center min-h-[43px] max-md:min-h-[40px] rounded-[30px] bg-transparent text-inherit text-[11px] max-md:text-[10px] leading-[1.5] no-underline [transition:background-color_.2s,border-color_.2s] px-[20px] max-md:px-[17px] py-[13px] max-md:py-[12px] border border-(--brand-border) gap-[22px] max-md:gap-[15px] [&:hover]:bg-[#b899f514] [&:hover]:border-(--brand-violet)" href="/contact">Let's talk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,195px)] max-md:grid-rows-[repeat(2,150px)] md:max-[68.8125rem]:grid-rows-[repeat(2,180px)] min-w-0 gap-[8px] max-[68.8125rem]:gap-[6px]" aria-label="A connected world of people, markets, and technology">
        {welcomeCollage.map((item) => (
          <figure key={item.src} className="min-w-0 min-h-0 bg-(--brand-purple-soft) rounded-[8px] overflow-hidden">
            <img className="block w-full h-full object-cover [filter:saturate(.65)]" src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
