const miniBarsIClass = '[flex:1] h-[30%] rounded-[4px_4px_0_0] bg-[linear-gradient(#e4cef9,#a983d3)]';
const miniBarsI2Class = '[flex:1] h-[55%] rounded-[4px_4px_0_0] bg-[linear-gradient(#e4cef9,#a983d3)]';
const miniBarsI3Class = '[flex:1] h-[43%] rounded-[4px_4px_0_0] bg-[linear-gradient(#e4cef9,#a983d3)]';

export default function Insights() {
  return (
    <section className="relative bg-[#121019] bg-[radial-gradient(ellipse_at_80%_10%,#66418d26,transparent_60%)] min-h-[100svh] flex flex-col justify-center text-[#f4ecfc] md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[42px] overflow-hidden" aria-labelledby="ce-insights-title">
      <header className="flex items-start justify-between mb-[clamp(24px,4svh,40px)] max-md:mb-[20px] min-[68.8125rem]:[@media(max-height:800px)]:mb-[22px] max-md:flex-col gap-[30px] max-md:gap-[12px]">
        <span className="block text-[7px] max-md:text-[6px] leading-[1.7] tracking-[1.5px] max-md:tracking-[1.1px] text-[#b59acb]">A CLEARER VIEW OF YOUR ECOSYSTEM</span>
        <h2 className="text-[clamp(31px,3vw,55px)] max-md:text-[29px] min-[68.8125rem]:[@media(max-height:800px)]:text-[clamp(30px,3vw,45px)] leading-[1.12] tracking-[-.045em] font-normal" id="ce-insights-title">Every detail.<br /><span className="text-[#bb96df]">Part of something bigger.</span></h2>
      </header>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[repeat(2,minmax(0,1fr))] gap-[20px] max-md:gap-[12px] md:max-[68.8125rem]:gap-[13px]">
        <article className="bg-[#7950a4] text-[#fff] relative min-h-[clamp(330px,46svh,480px)] max-md:min-h-[235px] min-[68.8125rem]:[@media(max-height:800px)]:min-h-[345px] rounded-[23px] max-md:col-[1/-1] p-[25px] max-md:p-[18px] md:max-[68.8125rem]:p-[20px] overflow-hidden">
          <div className="text-[7px] max-md:text-[5px] tracking-[1px] flex items-center justify-between"><span>THE TRADING EXPERIENCE</span><span className="text-[24px]" aria-hidden="true">↗</span></div>
          <h3 className="mt-[30px] max-md:mt-[17px] min-[68.8125rem]:[@media(max-height:800px)]:mt-[22px] font-medium leading-[1.1] tracking-[-.025em] text-[clamp(25px,2.6vw,45px)] max-md:text-[29px]">Your markets.<br />In focus.</h3>
          <p className="mt-[15px] max-md:mt-[10px] text-[11px] max-md:text-[10px] leading-[1.85] max-w-[240px] max-md:max-w-[205px] opacity-75">Bring watchlists, charts, and market perspectives into one place.</p>
          <div className="h-[90px] max-md:h-[80px] flex items-end mt-[20px] max-md:mt-0 max-md:absolute max-md:right-[18px] max-md:top-[68px] max-md:w-[75px] max-md:mb-0 max-md:opacity-75 max-md:mx-0 gap-[9px] max-md:gap-[4px]" aria-hidden="true">
            <i className={miniBarsIClass} />
            <i className={miniBarsI2Class} />
            <i className={miniBarsI3Class} />
            <i className={miniBarsI2Class} />
            <i className="[flex:1] h-[79%] rounded-[4px_4px_0_0] bg-[linear-gradient(#e4cef9,#a983d3)]" />
            <i className={miniBarsI3Class} />
            <i className={miniBarsIClass} />
            <i className={miniBarsI2Class} />
            <i className="[flex:1] h-full rounded-[4px_4px_0_0] bg-[linear-gradient(#e4cef9,#a983d3)]" />
          </div>
          <a className="no-underline flex justify-between items-center mt-[19px] max-md:mt-[16px] pt-[15px] border-t border-t-[#ffffff30] text-[#fff] text-[10px] max-md:text-[9px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href="/products/aynx-trader">Explore AynX Trader <span aria-hidden="true">↗</span></a>
        </article>
        <article className="bg-[#c4dfe0] relative min-h-[clamp(330px,46svh,480px)] max-md:min-h-[280px] min-[68.8125rem]:[@media(max-height:800px)]:min-h-[345px] rounded-[23px] text-[#263b42] p-[25px] max-md:p-[18px] md:max-[68.8125rem]:p-[20px] overflow-hidden">
          <span className="relative z-1 text-[#55747b] text-[7px] max-md:text-[5px] tracking-[1px]">CONNECTED TECHNOLOGY</span>
          <img className="block w-full h-[90%] max-md:h-[75%] object-cover absolute left-0 top-[-5%] max-md:top-[1%] [mix-blend-mode:multiply]" src="/images/hero-liquidity-art.svg" alt="An original illustration of connected trading devices." loading="lazy" decoding="async" />
          <div className="absolute z-1 bottom-[28px] max-md:bottom-[19px] inset-x-[25px] max-md:inset-x-[16px] md:max-[68.8125rem]:inset-x-[20px]">
            <h3 className="font-medium leading-[1.25] tracking-[-.025em] text-[21px] max-md:text-[17px]">One connected setup.</h3>
            <p className="mt-[8px] text-[10px] max-md:text-[8px] leading-[1.85] max-md:leading-[1.5] text-[#58747b]">Connect the pieces that support your exchange.</p>
          </div>
        </article>
        <article className="bg-[#282033] text-[#c4a8e2] relative min-h-[clamp(330px,46svh,480px)] max-md:min-h-[280px] min-[68.8125rem]:[@media(max-height:800px)]:min-h-[345px] rounded-[23px] p-[25px] max-md:p-[18px] md:max-[68.8125rem]:p-[20px] overflow-hidden">
          <span className="text-[7px] max-md:text-[5px] tracking-[1px]">THE BIGGER PICTURE</span>
          <h3 className="mt-[30px] max-md:mt-[24px] min-[68.8125rem]:[@media(max-height:800px)]:mt-[22px] font-medium leading-[1.1] tracking-[-.025em] text-[clamp(25px,2.6vw,45px)] max-md:text-[26px]">Room for<br />your next move.</h3>
          <p className="mt-[16px] max-md:mt-[13px] text-[11px] max-md:text-[9px] leading-[1.85] max-w-[260px] text-[#a996bb]">From the first interaction to the tools behind it, keep your vision in view.</p>
          <svg className="block w-full h-[100px] max-md:h-[55px] mt-[20px] max-md:mt-[15px]" viewBox="0 0 360 130" role="img" aria-label="Decorative market chart; not live data">
            <path d="M0 112H360M0 72H360M0 32H360" stroke="currentColor" opacity=".09" />
            <path d="M0 108 25 98 46 103 75 69 101 82 124 49 151 60 179 30 203 49 228 38 251 60 279 23 305 35 334 9 360 18" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="text-[5px] tracking-[1px] absolute bottom-[16px] right-[25px] opacity-60">ILLUSTRATIVE VISUAL</span>
        </article>
      </div>
    </section>
  );
}
