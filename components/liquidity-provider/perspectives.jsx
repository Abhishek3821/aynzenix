const perspectivesGrid = [
  { src: '/images/vortex-terminal.jpg', alt: 'Multi-device trading workspace.', title: 'Forex', title2: 'liquidity', body: 'Majors, minors and exotics, matched to what your clients trade.' },
  { src: '/images/vortex-analytics.jpg', alt: 'Analytics displayed on a laptop.', title: 'Crypto', title2: 'liquidity', body: 'Digital asset pricing for markets that stay open through the weekend.' },
  { src: '/images/vortex-institutional.jpg', alt: 'Contemporary buildings in a financial district.', title: 'CFD', title2: 'liquidity', body: 'Indices, energies and share CFDs, scoped to your product list.' },
];

export default function Perspectives() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center bg-[#f7f5fa] text-[#312439] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[35px] overflow-hidden" aria-labelledby="lp-perspectives-heading">
      <div className="grid grid-cols-[1.25fr_repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[1.15fr_repeat(3,minmax(0,1fr))] gap-[20px] max-md:gap-[16px] md:max-[68.8125rem]:gap-[13px]">
        <div className="flex flex-col items-start pr-[25px] max-md:pr-0 md:max-[68.8125rem]:pr-[5px] max-md:mb-[12px]">
          <h2 className="text-[clamp(39px,4vw,72px)] max-md:text-[45px] md:max-[68.8125rem]:text-[38px] min-[68.8125rem]:[@media(max-height:800px)]:text-[48px] leading-[1.05] font-semibold tracking-[-.055em]" id="lp-perspectives-heading">Liquidity<br />solutions<br /><em className="font-[Georgia,serif] font-normal text-[#9463b4]">for brokers</em></h2>
          <p className="mt-[28px] max-md:mt-[22px] md:max-[68.8125rem]:mt-[23px] min-[68.8125rem]:[@media(max-height:800px)]:mt-[20px] text-[clamp(16px,1.15vw,20px)] leading-[1.6] text-[#5b4b67] max-w-[310px] max-md:max-w-[440px]">Start with your instruments, platform and client flow. Then choose the connection that fits.</p>
        </div>
        {perspectivesGrid.map((item) => (
          <article key={item.src} className="group/photo-card relative isolate min-h-[clamp(490px,70svh,760px)] max-md:min-h-[390px] md:[@media(max-height:800px)]:min-h-[74svh] rounded-[25px] max-md:rounded-[22px] md:max-[68.8125rem]:rounded-[19px] text-[#fff] overflow-hidden before:content-[''] before:absolute before:-z-1 before:bg-[linear-gradient(180deg,#18101e00_15%,#18101e80_47%,#18101ef5_90%)] before:inset-0">
            <img className="block w-full h-full object-cover absolute -z-2 motion-safe:[transition:transform_.6s] inset-0 motion-safe:group-[:hover]/photo-card:[transform:scale(1.04)]" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            <div className="flex flex-col justify-end h-full [min-height:inherit] px-[17px] max-md:px-[23px] md:max-[68.8125rem]:px-[12px] py-[20px] max-md:py-[23px] md:max-[68.8125rem]:py-[18px]">
              <h3 className="text-[clamp(22px,1.9vw,34px)] max-md:text-[30px] md:max-[68.8125rem]:text-[21px] leading-[1.15] font-medium tracking-[-.035em]">{item.title}<br />{item.title2}</h3>
              <p className="mt-[18px] max-md:mt-[16px] text-[16px] leading-[1.6] text-[#f0e9f6] max-md:max-w-[320px]">{item.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
