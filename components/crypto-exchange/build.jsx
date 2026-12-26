const build = [
  { figureClass: 'bg-[radial-gradient(ellipse_at_50%_30%,#e0c9f4,#eae0f2)] pt-[20px] max-md:pt-[10px] pb-[30px] max-md:pb-[10px] px-[25px] max-md:px-[10px]', imgClass: 'block w-full h-full object-contain max-md:object-cover object-[center] max-md:object-[56%_center] [filter:drop-shadow(0_10px_12px_#38244133)]', src: '/images/platform-overview.svg', alt: 'An illustrative Aynzenix trading workspace with charts and a market watchlist.', width: '1280', height: '660', spanClass: 'text-[#887098]', text: 'AYNX TRADER / PLATFORM PREVIEW', text2: '01 / THE TRADING EXPERIENCE', title: 'A workspace that', title2: 'brings it all together.', pClass: '', body: 'Give your traders a clear perspective, with charts, markets, and account tools in one connected place.', point: 'Interactive charts', point2: 'Market watchlists', point3: 'Account perspectives', href: '/products/aynx-trader', text3: 'Explore AynX Trader ', spanClass2: 'bg-[#8960b1] text-[#fff]' },
  { figureClass: 'after:content-[\'\'] after:absolute after:top-[45%] after:bottom-0 after:bg-[linear-gradient(transparent,#1c142f66)] after:inset-x-0', imgClass: 'block w-full h-full object-cover object-[center_47%] max-md:object-[45%_center]', src: '/images/learning-workspace.jpg', alt: 'Colleagues exploring ideas together on a laptop.', width: '1200', height: '800', spanClass: 'text-[#fff]', text: 'A SHARED VISION / A CLEARER DIRECTION', text2: '02 / THE WAY FORWARD', title: 'Your ambition.', title2: 'A considered plan.', pClass: '', body: 'Start with your priorities. Explore the possibilities and shape the next steps around your business.', point: 'Discover your needs', point2: 'Explore the technology', point3: 'Plan the next chapter', href: '/contact', text3: 'Let\'s start a conversation ', spanClass2: 'bg-[#ede2f5] text-[#8b64a5]' },
];

const buildFeaturesLiClass = 'rounded-[25px] text-[7px] max-md:text-[5px] md:max-lg:text-[6px] text-[#9176a4] leading-[1.3] bg-[#f8f4fb] px-[9px] max-md:px-[6px] md:max-lg:px-[8px] py-[6px] max-md:py-[4px] border border-[#dfd0ea]';
const buildProductFigureClass = 'min-w-0 h-[clamp(180px,25svh,260px)] max-md:h-full md:max-lg:h-[23svh] lg:[@media(max-height:800px)]:h-[19svh] relative min-h-0 [flex-shrink:0] overflow-hidden';
const buildVisualLabelClass = 'absolute z-1 bottom-[12px] left-[25px] max-md:left-[10px] text-[5px] max-md:text-[4px] tracking-[1.2px] max-md:tracking-[.5px] max-md:right-[10px] max-md:leading-[1.6]';
const itemsPClass = 'mt-[12px] max-md:mt-[10px] text-[11px] max-md:text-[9px] md:max-lg:text-[10px] leading-[1.75] max-md:leading-[1.6] max-w-[470px] text-[#8c789a]';
const buildCardLinkSpanClass = 'grid place-items-center w-[30px] max-md:w-[24px] h-[30px] max-md:h-[24px] rounded-[50%] text-[17px] max-md:text-[14px] max-md:[flex-shrink:0]';

export default function Build() {
  return (
    <section className="relative grid max-md:flex grid-cols-[1fr_1fr] gap-y-[27px] max-md:gap-y-[18px] md:[@media(max-height:800px)]:gap-y-[20px] gap-x-[22px] max-md:gap-x-[18px] md:[@media(max-height:800px)]:gap-x-[20px] bg-[#f7f5fa] min-h-[100svh] max-md:flex-col max-md:justify-center items-stretch [align-content:center] text-[#2d2437] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[28px] md:[@media(max-height:800px)]:py-[30px] overflow-hidden" aria-labelledby="ce-build-heading">
      <header className="col-[1/-1] text-center max-md:text-left mb-[7px] max-md:mb-[6px] max-w-[850px] mx-auto">
        <span className="block text-[6px] max-md:text-[5px] leading-[1.7] tracking-[1.5px] max-md:tracking-[.8px] text-[#9176b0]">THE PLATFORM. THE PARTNERSHIP. THE POSSIBILITIES.</span>
        <h2 className="mt-[16px] max-md:mt-[13px] md:[@media(max-height:800px)]:mt-[12px] text-[clamp(31px,3vw,53px)] max-md:text-[28px] md:[@media(max-height:800px)]:text-[36px] leading-[1.1] tracking-[-.045em] font-normal" id="ce-build-heading">Built for your vision.<br /><span className="text-[#9165b5]">Connected for what comes next.</span></h2>
        <p className="mt-[17px] max-md:mt-[13px] md:[@media(max-height:800px)]:mt-[12px] text-[12px] max-md:text-[10px] md:[@media(max-height:800px)]:text-[11px] leading-[1.7] max-w-[570px] text-[#8f7b9d] mx-auto">Explore the technology your traders see, and the considered process that brings your exchange together.</p>
      </header>
      {build.map((item) => (
        <article key={item.figureClass} className="bg-[#fff] text-[#36223e] flex max-md:grid grid-cols-[1fr_1fr] max-md:grid-cols-[.75fr_1.25fr] min-w-0 rounded-[24px] max-md:rounded-[18px] min-h-0 max-md:min-h-[278px] flex-col h-auto [box-shadow:0_12px_28px_#3f234908] [transition:transform_.25s,box-shadow_.25s] motion-reduce:[transition:none] border border-[#c7b0da45] overflow-hidden [&:hover]:[box-shadow:0_18px_38px_#3f234914] motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-4px)]">
          <figure className={`${buildProductFigureClass} ${item.figureClass}`}>
            <img className={item.imgClass} src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
            <span className={`${buildVisualLabelClass} ${item.spanClass}`}>{item.text}</span>
          </figure>
          <div className="min-w-0 flex flex-col items-start pt-[24px] max-md:pt-[18px] md:max-lg:pt-[22px] lg:[@media(max-height:800px)]:pt-[19px] pb-[20px] max-md:pb-[18px] md:max-lg:pb-[22px] lg:[@media(max-height:800px)]:pb-[16px] [flex:1] px-[27px] max-md:px-[15px] md:max-lg:px-[22px] lg:[@media(max-height:800px)]:px-[23px]">
            <span className="text-[#a084b4] text-[6px] max-md:text-[5px] tracking-[1.3px] max-md:tracking-[.7px]">{item.text2}</span>
            <h3 className="mt-[14px] [@media(max-height:800px)]:mt-[12px] max-md:mt-[12px] font-normal leading-[1.12] tracking-[-.025em] text-[clamp(24px,2.25vw,39px)] max-md:text-[23px] md:[@media(max-height:800px)]:text-[28px] md:max-lg:text-[28px]">{item.title}<br />{item.title2}</h3>
            <p className={`${itemsPClass} ${item.pClass}`}>{item.body}</p>
            <ul className="flex flex-wrap mt-[18px] max-md:mt-[12px] md:[@media(max-height:800px)]:mt-[13px] mb-[20px] max-md:mb-[12px] md:[@media(max-height:800px)]:mb-[14px] list-none gap-[6px] max-md:gap-[4px]">
              <li className={buildFeaturesLiClass}>{item.point}</li>
              <li className={buildFeaturesLiClass}>{item.point2}</li>
              <li className={buildFeaturesLiClass}>{item.point3}</li>
            </ul>
            <a className="flex justify-between items-center w-full border-t border-t-[#e9deef] mt-auto pt-[14px] max-md:pt-[11px] text-[#79558d] text-[10px] max-md:text-[8px] no-underline gap-[20px] max-md:gap-[8px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href={item.href}>{item.text3}<span className={`${buildCardLinkSpanClass} ${item.spanClass2}`} aria-hidden="true">↗</span></a>
          </div>
        </article>
      ))}
    </section>
  );
}
