const bentoGrid = [
  { articleClass: 'row-[1/3] bg-[#e3d4ef] text-[#493356]', figureClass: '', imgClass: '[mix-blend-mode:multiply] object-[center]', src: '/images/hero-liquidity-art.svg', alt: 'A metallic liquidity hub encircled by cyan orbital connections.', width: '1200', height: '1000', divClass: 'pt-[22px] max-md:pt-[18px] md:max-[68.8125rem]:pt-[17px] pb-[28px] max-md:pb-[23px] md:max-[68.8125rem]:pb-[17px] px-[25px] max-md:px-[16px] md:max-[68.8125rem]:px-[17px]', h3Class: 'text-[clamp(28px,2.6vw,46px)] max-md:text-[27px] md:max-[68.8125rem]:text-[29px] leading-[1.05]', title: 'One idea.', title2: 'A connected world.' },
  { articleClass: 'bg-[#22192c] text-[#eee5f7]', figureClass: 'pt-[14px]', imgClass: 'object-[62%_center]', src: '/images/platform-mobile.svg', alt: 'Illustrative mobile trading workspaces with charts and watchlists.', width: '1280', height: '660', divClass: 'pt-[15px] max-[68.8125rem]:pt-[12px] pb-[22px] max-md:pb-[18px] md:max-[68.8125rem]:pb-[19px] bg-[#22192c] px-[20px] max-[68.8125rem]:px-[14px]', h3Class: 'text-[21px] max-md:text-[18px] md:max-[68.8125rem]:text-[17px] leading-[1.1]', title: 'Your workspace.', title2: 'Wherever you are.' },
  { articleClass: 'bg-[#d3e5e5] text-[#355356]', figureClass: 'pt-[14px]', imgClass: '[mix-blend-mode:multiply] object-[center_58%]', src: '/images/hero-connect-art.svg', alt: 'A connected platform sculpture with a purple frame and cyan central cube.', width: '1200', height: '1000', divClass: 'pt-[15px] max-[68.8125rem]:pt-[12px] pb-[22px] max-md:pb-[18px] md:max-[68.8125rem]:pb-[19px] px-[20px] max-[68.8125rem]:px-[14px]', h3Class: 'text-[21px] max-md:text-[18px] md:max-[68.8125rem]:text-[17px] leading-[1.1]', title: 'More than tools.', title2: 'Your ecosystem.' },
];

const bentoMainClass = 'relative min-w-0 min-h-0 flex flex-col rounded-[24px] max-[68.8125rem]:rounded-[18px] border border-[#c5a8d530] overflow-hidden';
const bentoMainFigureClass = '[flex:1] min-h-0 w-full overflow-hidden';
const itemsImgClass = 'block w-full h-full object-cover';
const bentoCardCopyH3Class = 'font-normal tracking-[-.035em]';

export default function Band() {
  return (
    <section className="relative min-h-[100svh] grid max-md:flex grid-cols-[.8fr_1.4fr] md:max-[68.8125rem]:grid-cols-[.9fr_1.2fr] items-center max-md:items-stretch bg-[#f7f5fa] text-[#312439] max-md:flex-col px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[27px] py-[50px] max-md:py-[35px] gap-[clamp(30px,5vw,85px)] max-md:gap-[29px] md:max-[68.8125rem]:gap-[28px] overflow-hidden" aria-labelledby="lp-band-heading">
      <div className="min-w-0">
        <h2 className="mt-[27px] max-md:mt-[20px] text-[clamp(48px,5.5vw,100px)] max-md:text-[55px] md:max-[68.8125rem]:text-[58px] leading-[.99] font-medium tracking-[-.065em]" id="lp-band-heading">Bring your<br />next idea<br className="max-md:hidden" /><span className="text-[#9a6cbb] max-md:before:content-['_']">to life.</span></h2>
        <p className="mt-[27px] max-md:mt-[22px] text-[12px] max-[68.8125rem]:text-[11px] leading-[1.85] text-[#84718f] max-w-[300px] max-md:max-w-[430px]">A fresh perspective. A world of possibilities. Find the connections that give your vision a clearer direction.</p>
      </div>
      <div className="grid grid-cols-[1.12fr_1fr] max-md:grid-cols-[1fr_1fr] grid-rows-[repeat(2,minmax(0,1fr))] h-[clamp(500px,72svh,740px)] max-md:h-[450px] md:max-[68.8125rem]:h-[64svh] md:max-[68.8125rem]:min-h-[530px] gap-[16px] max-md:gap-[11px] md:max-[68.8125rem]:gap-[12px]">
        {bentoGrid.map((item) => (
          <article key={item.articleClass} className={`${bentoMainClass} ${item.articleClass}`}>
            <figure className={`${bentoMainFigureClass} ${item.figureClass}`}>
              <img className={`${itemsImgClass} ${item.imgClass}`} src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
            </figure>
            <div className={item.divClass}>
              <h3 className={`${bentoCardCopyH3Class} ${item.h3Class}`}>{item.title}<br />{item.title2}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
