const capabilityGrid = [
  { src: '/images/hero-liquidity-art.svg', alt: 'Original liquidity connection hub illustration.', title: 'Is the depth real?', body: 'Ask for sample data at your usual trade sizes and busiest hours.' },
  { src: '/images/hero-connect-art.svg', alt: 'Original connected technology platform illustration.', title: 'Will it connect?', body: 'Confirm your platform, bridge and hosting location work together.' },
  { src: '/images/platform-accounts.svg', alt: 'Illustrative account management interface.', title: 'Who monitors it?', body: 'Agree who handles outages, price spikes and support requests.' },
  { src: '/images/hero-vertex-art.svg', alt: 'Original abstract illustration of connected waves.', title: 'Can it grow?', body: 'Check how new symbols, higher limits and extra sources are added.' },
];

export default function Capabilities() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-(--brand-background) text-[#f4eef9] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[35px] overflow-hidden" aria-labelledby="lp-capabilities-heading">
      <header>
        <h2 className="mt-[18px] max-md:mt-[17px] text-[clamp(33px,3.7vw,68px)] max-md:text-[35px] leading-[1.05] font-semibold tracking-[-.055em]" id="lp-capabilities-heading">Institutional liquidity provider<br /><span className="text-[#bd94dd]">checks worth making.</span></h2>
        <p className="mt-[18px] text-[clamp(16px,1.15vw,20px)] leading-[1.6] text-[#d0c7da]">Four questions to settle before the first live order.</p>
      </header>
      <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[repeat(2,minmax(0,1fr))] mt-[36px] max-md:mt-[27px] gap-[18px] max-md:gap-[16px] md:max-[68.8125rem]:gap-[15px]">
        {capabilityGrid.map((item) => (
          <article key={item.src} className="rounded-[21px] bg-[#241a2e] max-[68.8125rem]:grid max-md:grid-cols-[.9fr_1.1fr] md:max-[68.8125rem]:grid-cols-[.8fr_1fr] border border-[#a97bc833] overflow-hidden">
            <figure className="h-[clamp(160px,23svh,260px)] max-[68.8125rem]:h-full bg-[#e2d4f0] max-md:min-h-[230px] md:max-[68.8125rem]:min-h-[235px] overflow-hidden">
              <img className="block w-full h-full object-cover" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </figure>
            <div className="px-[20px] max-[68.8125rem]:px-[16px] py-[23px] max-[68.8125rem]:py-[21px]">
              <h3 className="text-[20px] max-md:text-[21px] md:max-[68.8125rem]:text-[18px] leading-[1.15] font-medium tracking-[-.035em] text-[#f2e8f9]">{item.title}</h3>
              <p className="mt-[15px] max-md:mt-[12px] text-[16px] leading-[1.6] text-[#d0c7da]">{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
