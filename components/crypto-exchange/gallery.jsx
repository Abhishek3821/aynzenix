const galleryMosaic = [
  { figureClass: 'col-[1/3] row-[1/3] max-md:row-[1]', imgClass: 'object-[center_55%]', src: '/images/project-team.jpg', alt: 'A trading technology team collaborating around a shared workspace.' },
  { figureClass: 'col-[3] max-md:col-[1] row-[1] max-md:row-[2]', imgClass: 'object-[center]', src: '/images/vortex-markets.jpg', alt: 'A detailed market chart with candlestick indicators.' },
  { figureClass: 'col-[4] max-md:col-[2] row-[1] max-md:row-[2]', imgClass: 'object-[center]', src: '/images/vortex-assets.jpg', alt: 'A Bitcoin token in front of digital market screens.' },
  { figureClass: 'col-[3] max-md:col-[1] row-[2] max-md:row-[3]', imgClass: 'object-[35%_center]', src: '/images/vortex-terminal.jpg', alt: 'Trading charts across a laptop and connected devices.' },
  { figureClass: 'col-[4] max-md:col-[2] row-[2] max-md:row-[3]', imgClass: 'object-[center]', src: '/images/vortex-institutional.jpg', alt: 'Modern architecture in a financial district.' },
];

const galleryMosaicFigureClass = 'group/figure rounded-[18px] max-lg:rounded-[14px] bg-[#221b2b] [transition:transform_.3s] motion-reduce:[transition:none] block relative min-w-0 min-h-0 [transform:none] border border-[#c5a9df1c] overflow-hidden';
const itemsImgClass = 'block w-full h-full object-cover motion-safe:[transition:transform_.5s] motion-safe:group-[:hover]/figure:[transform:scale(1.025)]';

export default function Gallery() {
  return (
    <section className="relative isolate bg-[#121019] text-[#f4ecfc] min-h-[100svh] border-b border-b-[#aa84c71a] flex flex-col justify-center md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] py-[clamp(35px,5.5svh,65px)] max-md:py-[36px] md:[@media(max-height:800px)]:py-[35px] gap-[32px] max-md:gap-[25px] md:[@media(max-height:800px)]:gap-[26px] overflow-hidden" aria-labelledby="ce-gallery-title">
      <header className="relative z-2 w-full grid max-md:flex grid-cols-[1fr_.6fr] md:max-lg:grid-cols-[1fr_.8fr] [align-items:end] max-md:items-start max-md:flex-col md:[flex-shrink:0] gap-[35px] max-md:gap-[18px] md:max-lg:gap-[25px]">
        <div>
          <span className="block text-[7px] max-md:text-[6px] leading-[1.7] tracking-[1.5px] max-md:tracking-[1.1px] text-[#9176b0]">EXPLORE A BROADER PERSPECTIVE</span>
          <h2 className="mt-[18px] max-md:mt-[15px] text-[clamp(36px,3.5vw,62px)] max-md:text-[clamp(33px,8.8vw,44px)] md:max-lg:text-[37px] lg:[@media(max-height:800px)]:text-[43px] leading-[1.08] tracking-[-.045em] font-normal" id="ce-gallery-title">One vision.<br /><span className="text-[#baa0dc]">So many possibilities.</span></h2>
        </div>
        <div className="[justify-self:end] pb-[2px] max-md:pb-0">
          <p className="text-[12px] max-md:text-[11px] md:max-lg:text-[10px] leading-[1.85] max-md:leading-[1.8] text-[#a99ab6]">People, markets, and technology.<br />Find the connections that move your idea forward.</p>
          <a className="inline-flex justify-between items-center rounded-[7px] text-[10px] bg-[#c2a3eb] text-[#2c2038] no-underline mt-[20px] max-md:mt-[17px] px-[18px] py-[13px] gap-[24px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href="/contact">Build your next chapter <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] max-md:grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,clamp(175px,25svh,260px))] max-md:grid-rows-[235px_145px_145px] md:max-lg:grid-rows-[repeat(2,220px)] lg:[@media(max-height:800px)]:grid-rows-[repeat(2,24svh)] md:[flex-shrink:0] gap-[16px] max-md:gap-[11px] md:max-lg:gap-[12px]">
        {galleryMosaic.map((item) => (
          <figure key={item.figureClass} className={`${galleryMosaicFigureClass} ${item.figureClass}`}>
            <img className={`${itemsImgClass} ${item.imgClass}`} src={item.src} alt={item.alt} width="1200" height="800" loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
