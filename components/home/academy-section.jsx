const card = 'overflow-hidden rounded-[25px] max-md:rounded-[20px]';
const eyebrow = 'text-[8px] leading-normal font-medium tracking-[.8px]';
const title = 'mt-[11px] leading-[1.14] font-medium';

/** `#academy-market-visual` (class `is-ready`) and `#academy-market-canvas` are used by academy-market.js. */
export default function AcademySection() {
  return (
    <section id="academy" aria-labelledby="academy-heading" className="relative z-2 bg-(--brand-background) pt-20 max-md:pt-[62px]">
      <div className="relative w-full border-none bg-(--brand-paper) px-[clamp(18px,1.6vw,30px)] pt-12 pb-[30px] text-(--brand-ink) max-lg:px-5 max-lg:pt-11 max-lg:pb-6 max-md:px-3.5 max-md:pt-8 max-md:pb-[22px]">
        <div className="absolute top-[-61px] left-1/2 grid size-[122px] place-items-center rounded-[50%] border-[10px] border-(--brand-paper) bg-(--brand-paper) [transform:translateX(-50%)] max-md:top-[-48px] max-md:size-24 max-md:border-8">
          <span className="grid size-[89px] place-items-center rounded-[50%] border-[5px] border-double border-(--brand-raised) bg-(--brand-background) text-[49px] leading-none text-[#c3f52b] [box-shadow:0_0_0_4px_var(--brand-paper)] max-md:size-[72px] max-md:border-4 max-md:text-[40px]">
            <img className="block h-full w-full rounded-[50%] object-contain p-1.5" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix Technology Limited" width="89" height="89" />
          </span>
        </div>
        <div className="grid grid-cols-2 gap-[clamp(18px,1.5vw,26px)] pt-5 max-md:grid-cols-[1fr] max-md:gap-3.5 max-md:pt-[22px]">
          <div data-reveal="left" className="h-[clamp(320px,26vw,440px)] min-w-0 overflow-hidden rounded-[25px] bg-[#dce2d6] max-lg:min-h-[310px] max-md:h-[230px] max-md:min-h-0 max-md:rounded-[20px]">
            <img data-pan className="block h-full w-full object-cover" src="/images/learning-workspace.jpg" alt="Learners working together on a laptop in a bright workspace." width="1000" height="650" loading="lazy" decoding="async" />
          </div>

          <div data-reveal="right" className="flex min-w-0 flex-col items-start justify-center px-[clamp(12px,2vw,36px)] py-[18px] max-md:px-[5px] max-md:pt-[11px] max-md:pb-5">
            <p className="inline-flex items-center gap-1.5 rounded-[30px] bg-(--brand-purple-soft) px-[11px] py-[7px] text-[8px] font-semibold tracking-[.4px] text-(--brand-purple-ink)"><span aria-hidden="true">✦</span> AYNZENIX ACADEMY</p>
            <h2 id="academy-heading" className="mt-5 text-[clamp(32px,3.1vw,52px)] leading-[1.08] font-semibold tracking-[-1.8px] max-lg:text-[33px] max-lg:tracking-[-1px] max-md:text-[36px] max-[23.1875rem]:text-[30px]">Your next step<br />in digital finance.</h2>
            <p className="mt-5 max-w-[560px] text-[clamp(14px,.95vw,16px)] leading-[1.75] text-(--brand-muted) max-lg:text-[12px] max-md:text-[13px]">Build your understanding of trading, digital assets, and global markets. Start with the essentials and explore new ideas at your own pace.</p>
            <a href="#academy-topics" className="mt-[25px] inline-flex items-center gap-6 rounded-[30px] border-[#b899f559] bg-(--brand-primary) px-[19px] py-[13px] text-[12px] font-medium text-(--brand-white) [box-shadow:0_6px_20px_#7543d61f] [transition:background-color_.2s] hover:bg-(--brand-primary-hover)">Explore what you&apos;ll learn <span className="text-(--brand-white)" aria-hidden="true">↗</span></a>
          </div>

          <article data-reveal="rise" data-tilt className={`${card} relative flex min-h-[280px] flex-col justify-between gap-9 text-(--brand-text) [background:linear-gradient(135deg,var(--brand-raised),var(--brand-surface))] p-[29px] max-lg:min-h-[285px] max-lg:p-[25px] max-md:min-h-[280px] max-[23.1875rem]:p-[22px]`}>
            <div>
              <p className={eyebrow}>KNOWLEDGE THAT MATTERS</p>
              <h3 className={`${title} text-[clamp(23px,2.25vw,32px)] tracking-[-.9px] max-md:text-[29px]`}>Relevant. Practical.<br />Easy to follow.</h3>
            </div>
            <div>
              <h4 className="text-[15px] leading-normal font-medium">Put learning into perspective.</h4>
              <p className="mt-2.5 max-w-[520px] text-[13px] leading-[1.7] text-(--brand-muted-dark)">Connect the basics with real market concepts—from reading a chart to understanding risk.</p>
            </div>
          </article>

          <article id="academy-topics" data-reveal="lift" className={`${card} relative flex min-h-[380px] scroll-mt-7 flex-col text-(--brand-ink) [background:radial-gradient(ellipse_at_70%_45%,#3acac817,transparent_65%),var(--brand-purple-soft)] px-[29px] pt-[29px] pb-[19px] max-lg:px-[25px] max-lg:pt-[25px] max-md:min-h-[360px] max-md:pb-[18px] max-[23.1875rem]:px-[22px] max-[23.1875rem]:pt-[22px]`}>
            <div className="relative z-1 flex items-start justify-between gap-4 md:max-lg:gap-2.5">
              <div>
                <p className={`${eyebrow} md:max-lg:max-w-[150px] md:max-lg:text-[7px] max-[23.1875rem]:text-[6px]`}>A NEW PERSPECTIVE ON TRADING</p>
                <h3 className={`${title} text-[clamp(24px,2.2vw,34px)] tracking-[-1.1px] md:max-lg:text-[25px] max-md:text-[29px] max-[23.1875rem]:text-[26px]`}>See the market.<br />In a new dimension.</h3>
              </div>
              <span className="mt-[3px] shrink-0 rounded-[11px] border border-[#7543d629] bg-[#ffffff59] px-[13px] py-2.5 text-[11px] font-semibold tracking-[.4px] text-(--brand-purple-ink) md:max-lg:p-2 md:max-lg:text-[9px] max-md:p-[9px] max-md:text-[9px] max-[23.1875rem]:p-[7px] max-[23.1875rem]:text-[8px]">EUR / USD<span className="mt-[5px] block text-[5px] tracking-[1px]">ILLUSTRATIVE VIEW</span></span>
            </div>
            <div id="academy-market-visual" role="img" aria-label="An illustrative 3D candlestick chart with cyan rising candles, violet falling candles, and volume bars. Demo animation, not live market data." className="group relative -mx-3 mt-1 h-[clamp(210px,18vw,290px)] min-h-[210px] w-[calc(100%+24px)] flex-[1_0_auto] max-md:h-[215px]">
              <div className="absolute inset-x-0 inset-y-2.5 flex items-center justify-center group-[.is-ready]:invisible" aria-hidden="true">
                <svg className="block h-full w-full" viewBox="0 0 700 260" fill="none"><path d="M35 218H670M35 163H670M35 108H670M35 53H670" stroke="#7f6b9f" strokeOpacity=".12" /><path d="M63 170V226M111 129V193M159 105V178M207 123V190M255 99V164M303 63V144M351 72V139M399 97V159M447 69V134M495 46V117M543 58V123M591 23V95M639 9V66" stroke="#78678f" strokeWidth="2" /><path d="M63 208V184M111 178V145M159 158V120M255 151V112M303 125V79M447 120V85M495 101V62M591 82V39M639 53V23" stroke="#167a7f" strokeWidth="22" /><path d="M207 140V171M351 86V119M399 112V143M543 73V108" stroke="#7543d6" strokeWidth="22" /><path d="m40 238 50-24 48 1 48-37 49 12 49-39 49-22 48 11 49 14 48-32 48-26 49 14 48-52 47-30" stroke="#ffffff" strokeWidth="3" strokeOpacity=".65" /></svg>
              </div>
              <canvas id="academy-market-canvas" className="pointer-events-none absolute inset-0 h-full w-full opacity-0 group-[.is-ready]:opacity-100" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between gap-[15px] border-t border-[#7543d626] pt-3 text-[9px] text-(--brand-purple-ink) max-md:gap-2.5 max-md:text-[8px]">
              <span className="inline-flex items-center gap-[7px]"><i className="relative inline-block h-[9px] w-1 rounded-[1px] bg-(--brand-cyan-ink) before:absolute before:-top-0.5 before:-bottom-0.5 before:left-[1.5px] before:w-px before:bg-(--brand-cyan-ink) before:content-['']" aria-hidden="true" /> Price action, in perspective.</span>
              <span className="text-[6px] tracking-[.9px] max-md:text-[5px] max-md:tracking-[.4px]">3D MARKET STUDY · DEMO</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
