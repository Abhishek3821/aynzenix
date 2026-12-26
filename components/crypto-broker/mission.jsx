const missionCards = [
  { href: '/products/aynx-trader', src: '/images/vortex-markets.jpg', alt: 'Digital asset candlestick charts on a trading screen.', width: '720', height: '480', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 20V4M4 20h16M8 15l4-5 4 2 4-7" /></svg>
  ), title: 'The trading', title2: 'experience.', body: 'A clear perspective on charts, markets, and the tools your traders use.', text: 'Explore AynX Trader ' },
  { href: '/products/aynx-core', src: '/images/vortex-institutional.jpg', alt: 'Modern architecture in a financial district.', width: '720', height: '480', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></svg>
  ), title: 'A stronger', title2: 'foundation.', body: 'Bring accounts and brokerage operations into the bigger picture.', text: 'Explore AynX Core ' },
  { href: '/products/aynx-connect', src: '/images/project-team.jpg', alt: 'People collaborating on a shared technology project.', width: '1200', height: '720', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m8 8 8 8M14 3h7v7M3 14v7h7" /></svg>
  ), title: 'Thoughtful', title2: 'connections.', body: 'Explore integrations that connect the pieces of your ecosystem.', text: 'Explore AynX Connect ' },
];

export default function Mission() {
  return (
    <section className="text-(--brand-ink) grid grid-cols-[.95fr_1.9fr] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[.9fr_1.8fr] bg-(--brand-paper) px-[clamp(18px,3vw,55px)] max-md:px-[14px] md:max-[68.8125rem]:px-[25px] py-[clamp(48px,6vw,100px)] max-md:py-[43px] gap-[clamp(28px,4vw,65px)] max-md:gap-[27px] md:max-[68.8125rem]:gap-[25px]" aria-labelledby="cb-mission-heading">
      <div className="flex flex-col items-start py-[7px]">
        <p className="text-(--brand-purple-ink) text-[8px] max-md:text-[7px] font-medium tracking-[1.4px] max-md:tracking-[1px] leading-[1.7]">OUR APPROACH</p>
        <h2 className="mt-[23px] max-md:mt-[18px] text-[clamp(32px,3.5vw,56px)] max-md:text-[clamp(33px,8.1vw,48px)] md:max-[68.8125rem]:text-[35px] leading-[1.08] tracking-[-.045em] max-md:tracking-[-1.4px] font-medium" id="cb-mission-heading">A connected,<br /><span className="text-(--brand-purple-ink)">considered</span><br />crypto brokerage.<br />Built around you.</h2>
        <p className="max-w-[350px] max-md:max-w-[480px] text-[13px] max-md:text-[12px] leading-[1.85] text-(--brand-muted) mt-[25px] max-md:mt-[21px]">Your vision is the starting point. Bring platforms, operations, and integrations together to shape the experience behind your brokerage.</p>
        <div className="flex items-center flex-wrap mt-auto pt-[29px] max-md:pt-[24px] gap-[19px]">
          <a className="inline-flex items-center justify-center min-h-[43px] max-md:min-h-[40px] rounded-[30px] bg-(--brand-primary) text-(--brand-white) text-[11px] max-md:text-[10px] leading-[1.5] no-underline [transition:background-color_.2s,border-color_.2s] px-[20px] max-md:px-[17px] py-[13px] max-md:py-[12px] border border-transparent gap-[22px] max-md:gap-[15px] [&:hover]:bg-(--brand-primary-hover)" href="/contact">Explore your setup <span aria-hidden="true">↗</span></a>
          <a className="text-[11px] text-(--brand-purple-ink) underline-offset-[5px] [&:hover]:underline" href="#cb-process">Our process <span className="ml-[14px]" aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] min-w-0 gap-[15px] max-md:gap-[14px] md:max-[68.8125rem]:gap-[10px]">
        {missionCards.map((item) => (
          <a key={item.href} className="group/mission-card relative flex items-end min-w-0 min-h-[clamp(470px,62svh,670px)] max-md:min-h-[340px] md:max-[68.8125rem]:min-h-[470px] rounded-[22px] max-md:rounded-[18px] bg-(--brand-surface) overflow-hidden after:content-[''] after:absolute after:bg-[linear-gradient(transparent_5%,#11101b66_40%,#0b0c14f2)] after:inset-0" href={item.href}>
            <img className="absolute w-full h-full object-cover [filter:saturate(.6)] [transition:transform_.8s] motion-reduce:[transition:none] max-md:object-[center_40%] inset-0 motion-reduce:group-[:hover]/mission-card:[transform:none] motion-safe:group-[:hover]/mission-card:[transform:scale(1.04)]" src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
            <div className="relative z-1 w-full text-(--brand-text) px-[19px] max-md:px-[25px] md:max-[68.8125rem]:px-[13px] py-[24px] max-md:py-[25px] md:max-[68.8125rem]:py-[21px]">
              <span className="grid place-items-center w-[44px] max-md:w-[39px] h-[44px] max-md:h-[39px] mb-[20px] max-md:mb-[18px] rounded-[50%] bg-[#f0e9f9e6] text-(--brand-purple-ink) border border-[#d6c4ee8c]" aria-hidden="true">{item.icon}</span>
              <h3 className="text-[clamp(20px,1.8vw,29px)] max-md:text-[29px] md:max-[68.8125rem]:text-[21px] font-normal leading-[1.14] tracking-[-.7px]">{item.title}<br />{item.title2}</h3>
              <p className="mt-[17px] max-md:mt-[14px] text-[11px] max-md:text-[12px] md:max-[68.8125rem]:text-[10px] leading-[1.8] text-[#b8afc6] max-md:max-w-[360px]">{item.body}</p>
              <span className="flex items-center justify-between mt-[24px] max-md:mt-[20px] pt-[15px] border-t border-t-[#c2a8df33] text-[#d6c1f1] text-[8px] max-md:text-[9px] md:max-[68.8125rem]:text-[7px] gap-[10px]">{item.text}<span aria-hidden="true">↗</span></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
