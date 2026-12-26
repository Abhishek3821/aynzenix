const whyOverlays = [
  { figureClass: '[transform:rotate(4deg)]', imgClass: 'object-contain bg-[#291f38]', src: '/images/platform-mobile.svg', alt: 'Illustrative mobile trading workspace.' },
  { figureClass: '[transform:rotate(-4deg)]', imgClass: 'object-cover', src: '/images/vortex-analytics.jpg', alt: 'Analytics workspace on a laptop.' },
  { figureClass: '[transform:rotate(4deg)]', imgClass: 'object-contain bg-[#291f38]', src: '/images/hero-connect-art.svg', alt: 'Connected technology illustration.' },
];

const whyDetailsDetailsClass = 'border-t border-t-[#b89bc72b] py-[13px]';
const whyDetailsSummaryClass = 'text-[11px] text-[#d4bfdf] cursor-pointer [list-style-position:inside]';
const whyDetailsPClass = 'mt-[10px] text-[10px] leading-[1.8] text-[#b2a4bc]';
const whyOverlaysFigureClass = 'min-h-0 border-t-[6px] max-md:border-t-[4px] border-b-[13px] max-md:border-b-[9px] [box-shadow:0_10px_20px_#0003] bg-[#2d213e] min-w-0 border-x-[6px] max-md:border-x-[4px] border-[#fff] overflow-hidden';
const itemsImgClass = 'block w-full h-full object-[58%_center]';

export default function Why() {
  return (
    <section className="relative min-h-[100svh] grid grid-cols-[.8fr_1.4fr] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[.85fr_1.15fr] items-center bg-[#101014] text-[#f4eef9] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[clamp(40px,6svh,75px)] max-md:py-[40px] md:[@media(max-height:800px)]:py-[35px] gap-[40px] max-md:gap-[30px] md:max-[68.8125rem]:gap-[25px] overflow-hidden" aria-labelledby="lp-why-heading">
      <div>
        <h2 className="mt-[20px] text-[clamp(34px,3.2vw,57px)] max-md:text-[42px] md:max-[68.8125rem]:text-[37px] leading-[1.05] font-semibold tracking-[-.055em]" id="lp-why-heading">A FRESH PERSPECTIVE<br /><em className="font-[Georgia,serif] font-normal text-[#c4a1e4]">for what<br />comes next.</em></h2>
        <p className="mt-[25px] max-md:mt-[23px] text-[12px] max-[68.8125rem]:text-[11px] leading-[1.8] text-[#b2a4bc] max-w-[400px]">Good ideas become clearer through conversation. Explore a simple approach with your vision at the center.</p>
        <div className="mt-[25px] max-md:mt-[22px] max-w-[410px]">
          <details className={whyDetailsDetailsClass} open>
            <summary className={whyDetailsSummaryClass}>Technology in context</summary>
            <p className={whyDetailsPClass}>Look at the details, understand the starting point, and make space for a fresh direction.</p>
          </details>
          <details className={whyDetailsDetailsClass}>
            <summary className={whyDetailsSummaryClass}>A clearer conversation</summary>
            <p className={whyDetailsPClass}>Bring questions, ideas, and different perspectives into one open conversation.</p>
          </details>
          <details className={whyDetailsDetailsClass}>
            <summary className={whyDetailsSummaryClass}>Your vision at the center</summary>
            <p className={whyDetailsPClass}>Start with what matters to you and explore a way forward, one considered step at a time.</p>
          </details>
        </div>
      </div>
      <div className="grid grid-cols-[1.2fr_.65fr_.7fr] max-[68.8125rem]:grid-cols-[1fr_.7fr] items-center relative min-w-0 h-[clamp(380px,66svh,660px)] max-md:h-[380px] md:max-[68.8125rem]:h-[clamp(360px,57svh,570px)] grid-rows-[minmax(0,1fr)] min-h-0">
        <figure className="h-[90%] rounded-[20px] min-h-0 min-w-0 border-[5px] max-md:border-[4px] border-[#f7f3fc] overflow-hidden">
          <img className="block w-full h-full object-cover" src="/images/project-team.jpg" alt="Colleagues collaborating around a table." loading="lazy" decoding="async" />
        </figure>
        <div className="grid grid-rows-[repeat(3,minmax(0,1fr))] h-full relative z-2 mr-[-13px] max-[68.8125rem]:mr-0 ml-[-13px] min-h-0 min-w-0 py-[18px] max-md:py-[15px] gap-[14px] max-md:gap-[11px]">
          {whyOverlays.map((item) => (
            <figure key={item.src} className={`${whyOverlaysFigureClass} ${item.figureClass}`}>
              <img className={`${itemsImgClass} ${item.imgClass}`} src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
        <figure className="h-[77%] rounded-[20px] max-[68.8125rem]:hidden min-h-0 min-w-0 border-[5px] border-[#f7f3fc] overflow-hidden">
          <img className="block w-full h-full object-contain bg-[#eee6f7]" src="/images/hero-liquidity-art.svg" alt="A conceptual connected liquidity hub." loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  );
}
