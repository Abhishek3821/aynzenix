export default function Hero() {
  return (
    <section className="grid grid-cols-[1fr_1fr_2.05fr] max-md:grid-cols-[1fr_1fr] md:max-lg:grid-cols-[1fr_1fr_2fr] grid-rows-[minmax(0,2.3fr)_minmax(0,1fr)] max-md:grid-rows-[auto_190px_320px] pt-[14px] max-md:pt-[8px] pb-[20px] max-md:pb-[16px] h-[calc(100svh_-_110px)] max-md:h-auto min-h-[520px] max-lg:h-[calc(100svh_-_94px)] max-md:min-h-[calc(100svh_-_88px)] md:max-lg:min-h-[610px] max-h-[1150px] max-md:max-h-none bg-(--brand-background) text-[#f7f3fb] px-[20px] max-md:px-[12px] md:max-lg:px-[15px] min-[100rem]:px-[25px] gap-[10px] max-md:gap-[9px] min-[100rem]:gap-[12px]" aria-labelledby="liquidity-heading">
      <div className="col-[1/3] flex flex-col justify-between border border-[#e2e5f02e] bg-[linear-gradient(115deg,#252e30,#344255_65%,#556078)] rounded-[22px] max-md:rounded-[18px] min-w-0 min-h-0 max-md:min-h-[330px] max-md:row-[1] px-[clamp(25px,2.7vw,50px)] max-md:px-[24px] md:max-lg:px-[25px] lg:[@media(max-height:800px)]:px-[28px] py-[clamp(25px,2.7vw,50px)] max-md:py-[27px] md:max-lg:py-[25px] lg:[@media(max-height:800px)]:py-[22px] gap-[16px] max-md:gap-[25px]">
        <h1 className="text-[clamp(34px,min(4.3vw,8.6svh),88px)] max-md:text-[clamp(32px,9.2vw,58px)] md:max-lg:text-[clamp(34px,4.6vw,46px)] font-[700] leading-[1.02] tracking-[-.05em]" id="liquidity-heading">Looking for a <span className="text-[#c9a8ff]">liquidity provider</span> for brokers?</h1>
        <p className="md:max-lg:mt-auto max-w-[30em] text-[clamp(16px,min(1.15vw,2.4svh),20px)] leading-[1.45] text-[#e4e8f1]">Plan your pricing, execution and platform connections with one team.</p>
        <div className="flex flex-wrap gap-2.5 md:max-lg:mt-2">
          <a href="/contact" className="inline-flex min-h-[48px] items-center rounded-[14px] bg-(--brand-primary) px-5 text-[16px] font-semibold [transition:background-color_.2s] hover:bg-[#8a5ae6] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:3px] motion-reduce:[transition:none] max-md:px-4 max-md:text-[15px]">Request liquidity details</a>
          
        </div>
      </div>
      <figure className="col-[1] row-[2] min-w-0 min-h-0 rounded-[22px] max-md:rounded-[18px] bg-[#292334] overflow-hidden">
        <img className="block w-full h-full object-cover object-[51%_center]" src="/images/vortex-markets.jpg" alt="A detailed market chart with candlesticks and technical indicators." width="720" height="480" fetchPriority="high" decoding="async" />
      </figure>
      <figure className="col-[2] row-[2] min-w-0 min-h-0 rounded-[22px] max-md:rounded-[18px] bg-[#292334] overflow-hidden">
        <img className="block w-full h-full object-cover object-[32%_center]" src="/images/vortex-terminal.jpg" alt="A trading workspace across a laptop, phone, and watch." width="720" height="480" decoding="async" />
      </figure>
      <figure className="col-[3] max-md:col-[1/3] row-[1/3] max-md:row-[3] min-w-0 min-h-0 rounded-[22px] max-md:rounded-[18px] bg-[#292334] overflow-hidden">
        <img className="block w-full h-full object-cover object-[48%_center] max-md:object-[center_52%]" src="/images/vortex-institutional.jpg" alt="An upward view of contemporary buildings in a financial district." width="720" height="480" fetchPriority="high" decoding="async" />
      </figure>
    </section>
  );
}
