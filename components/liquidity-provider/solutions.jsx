const solutionsGrid = [
  { src: '/images/project-team.jpg', alt: 'Colleagues planning a digital workspace.', src2: '/images/platform-mobile.svg', alt2: 'Illustrative mobile trading application.', title: 'Currencies and metals', body: 'Ask about gold and metals liquidity for brokers alongside your main currency pairs.', point: 'Pairs matched to your clients', point2: 'Gold and silver pricing', point3: 'Trading hours and swap terms' },
  { src: '/images/learning-workspace.jpg', alt: 'Colleagues exploring a laptop interface.', src2: '/images/hero-connect-art.svg', alt2: 'Original connected technology illustration.', title: 'Aggregation and bridging', body: 'Liquidity aggregation for forex brokers can combine several price sources into one feed.', point: 'OneZero services', point2: 'PrimeXM X-Core services', point3: 'Routing rules you understand' },
  { src: '/images/financial-workspace.jpg', alt: 'An open collaborative office.', src2: '/images/platform-accounts.svg', alt2: 'Illustrative account management dashboard.', title: 'Platform connections', body: 'Ask about FIX API liquidity for brokers, or a bridge into the platform you already run.', point: 'Liquidity provider for MT5 brokers', point2: 'Symbol and margin mapping', point3: 'Testing before live orders' },
];

export default function Solutions() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-(--brand-background) text-[#f4eef9] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[24px] overflow-hidden" aria-labelledby="lp-solutions-heading">
      <header className="text-center max-md:text-left mb-[42px] [@media(max-height:800px)]:mb-[30px] max-md:mb-[30px] mx-auto max-md:mx-0">
        <h2 className="mt-[17px] max-md:mt-[14px] text-[clamp(39px,5vw,88px)] max-md:text-[42px] md:max-[68.8125rem]:text-[57px] min-[68.8125rem]:[@media(max-height:800px)]:text-[54px] leading-[1.05] font-[650] tracking-[-.055em]" id="lp-solutions-heading">MULTI ASSET LIQUIDITY</h2>
        <p className="mt-[16px] max-md:mt-[15px] text-[clamp(16px,1.15vw,20px)] leading-[1.6] text-[#d0c7da]">One plan for every market on your screen.</p>
      </header>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] gap-[clamp(24px,3.5vw,65px)] max-md:gap-[36px] md:max-[68.8125rem]:gap-[24px]">
        {solutionsGrid.map((item) => (
          <article key={item.src}>
            <div className="relative h-[clamp(220px,29svh,325px)] max-md:h-[280px] md:[@media(max-height:800px)]:h-[220px] md:max-[68.8125rem]:h-[220px] mb-[35px] max-md:mb-[24px] md:[@media(max-height:800px)]:mb-[25px]">
              <figure className="absolute top-0 right-[17%] bottom-[30px] left-0 rounded-[20px] overflow-hidden">
                <img className="block w-full h-full object-cover" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              </figure>
              <figure className="absolute w-[58%] max-md:w-[57%] h-[65%] right-0 bottom-0 pt-[8px] max-md:pt-[7px] pb-[16px] max-md:pb-[14px] bg-[#f8f4fd] rounded-[2px] [box-shadow:0_16px_30px_#0005] [transform:rotate(7deg)] px-[8px] max-md:px-[7px]">
                <img className="block w-full h-full object-cover bg-[#2a2038]" src={item.src2} alt={item.alt2} loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="border-t border-t-[#baa0cf30] pt-[23px] max-md:pt-[20px]">
              <h3 className="text-[clamp(19px,1.7vw,30px)] max-md:text-[25px] md:max-[68.8125rem]:text-[21px] leading-[1.15] font-medium tracking-[-.035em]">{item.title}</h3>
              <p className="mt-[17px] text-[16px] leading-[1.6] text-[#d0c7da]">{item.body}</p>
              <ul className="list-disc marker:text-[#b58fd3] pl-[20px] mt-[14px] mb-0 text-[#d0c7da] text-[16px] leading-[1.85]">
                <li>{item.point}</li>
                <li>{item.point2}</li>
                <li>{item.point3}</li>
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
