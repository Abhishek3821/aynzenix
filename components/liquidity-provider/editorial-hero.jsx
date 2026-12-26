export default function Hero() {
  return (
    <section className="grid grid-cols-[1fr_1fr_2.05fr] max-md:grid-cols-[1fr_1fr] md:max-lg:grid-cols-[1fr_1fr_2fr] grid-rows-[minmax(0,1.65fr)_minmax(0,1fr)] max-md:grid-rows-[auto_190px_320px] pt-[14px] max-md:pt-[8px] pb-[20px] max-md:pb-[16px] h-[calc(100svh_-_110px)] max-md:h-auto min-h-[640px] max-md:min-h-[calc(100svh_-_88px)] md:max-lg:min-h-[610px] lg:[@media(max-height:800px)]:min-h-[580px] max-h-[1150px] max-md:max-h-none bg-[#101014] text-[#f7f3fb] px-[20px] max-md:px-[12px] md:max-lg:px-[15px] min-[100rem]:px-[25px] gap-[10px] max-md:gap-[9px] min-[100rem]:gap-[12px]" aria-labelledby="liquidity-heading">
      <div className="col-[1/3] flex flex-col justify-between bg-[#24212b] rounded-[22px] max-md:rounded-[18px] min-w-0 min-h-0 max-md:min-h-[330px] max-md:row-[1] px-[clamp(25px,2.7vw,50px)] max-md:px-[24px] md:max-lg:px-[25px] lg:[@media(max-height:800px)]:px-[28px] py-[clamp(25px,2.7vw,50px)] max-md:py-[27px] md:max-lg:py-[25px] lg:[@media(max-height:800px)]:py-[28px] gap-[30px] max-md:gap-[25px]">
        <h1 className="text-[clamp(36px,3.65vw,70px)] max-md:text-[clamp(36px,8.6vw,56px)] md:max-lg:text-[35px] lg:[@media(max-height:800px)]:text-[clamp(34px,3.3vw,59px)] min-[100rem]:[@media(min-height:801px)]:text-[clamp(60px,3.65vw,80px)] font-[650] leading-[1.02] tracking-[-.055em]" id="liquidity-heading">FOR YOUR<br /><span className="text-[#b58fd3]">NEXT MOVE.</span><br />AND EVERYTHING<br />BEHIND IT.</h1>
        <p className="text-[#b8aebf] max-w-[390px] max-md:max-w-[370px] md:[@media(max-height:800px)]:max-w-[350px] min-[100rem]:[@media(min-height:801px)]:max-w-[470px] text-[11px] [@media(max-height:800px)]:text-[10px] max-lg:text-[10px] min-[100rem]:[@media(min-height:801px)]:text-[13px] leading-[1.75]">Bring markets, technology, and your vision together. Explore a connected perspective on the business you want to build.</p>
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
