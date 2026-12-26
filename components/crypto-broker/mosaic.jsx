const mosaicGrid = [
  { figureClass: 'group/mosaic-tall col-[1] row-[1/3]', imgClass: 'object-cover object-[61%_center] motion-reduce:group-[:hover]/mosaic-tall:[transform:none] motion-safe:group-[:hover]/mosaic-tall:[transform:scale(1.035)]', src: '/images/platform-mobile.svg', alt: 'Aynzenix mobile trading workspaces with illustrative charts.', width: '1280', height: '660' },
  { figureClass: 'group/mosaic-coins col-[2] row-[1]', imgClass: 'object-cover motion-reduce:group-[:hover]/mosaic-coins:[transform:none] motion-safe:group-[:hover]/mosaic-coins:[transform:scale(1.035)]', src: '/images/hero-exchange-art.svg', alt: 'Purple and cyan digital asset coins in an original illustration.', width: '1200', height: '1000' },
  { figureClass: 'group/mosaic-desk col-[3] max-md:col-[2] row-[1] max-md:row-[2]', imgClass: 'object-cover motion-reduce:group-[:hover]/mosaic-desk:[transform:none] motion-safe:group-[:hover]/mosaic-desk:[transform:scale(1.035)]', src: '/images/vortex-terminal.jpg', alt: 'A trading desk with charts on multiple devices.', width: '720', height: '480' },
  { figureClass: 'group/mosaic-sculpture col-[4] max-md:col-[2] row-[1/3] max-md:row-[3/5]', imgClass: 'object-cover object-[center_26%] motion-reduce:group-[:hover]/mosaic-sculpture:[transform:none] motion-safe:group-[:hover]/mosaic-sculpture:[transform:scale(1.035)]', src: '/images/hero-copy-art.svg', alt: 'An original chrome sculpture with purple and cyan accents.', width: '1200', height: '1000' },
  { figureClass: 'group/mosaic-city col-[2] max-md:col-[1] row-[2/4] max-md:row-[3/5]', imgClass: 'object-cover motion-reduce:group-[:hover]/mosaic-city:[transform:none] motion-safe:group-[:hover]/mosaic-city:[transform:scale(1.035)]', src: '/images/vortex-city.jpg', alt: 'An illuminated city financial district at dusk.', width: '720', height: '480' },
  { figureClass: 'group/mosaic-brand col-[1] row-[3] max-md:row-[5]', imgClass: 'object-contain bg-[#0c0a13] p-[17px] motion-reduce:group-[:hover]/mosaic-brand:[transform:none] motion-safe:group-[:hover]/mosaic-brand:[transform:scale(1.035)]', src: '/images/aynzenixLogo2-BY5WS16M.webp', alt: 'Aynzenix Technology Limited.', width: '1024', height: '1024' },
  { figureClass: 'group/mosaic-connect col-[3] max-md:col-[2] row-[2/4] max-md:row-[5/7]', imgClass: 'object-cover motion-reduce:group-[:hover]/mosaic-connect:[transform:none] motion-safe:group-[:hover]/mosaic-connect:[transform:scale(1.035)]', src: '/images/hero-connect-art.svg', alt: 'Connected trading technology, illustrated in purple and cyan.', width: '1200', height: '1000' },
  { figureClass: 'group/mosaic-chart col-[4] max-md:col-[1] row-[3] max-md:row-[6]', imgClass: 'object-cover motion-reduce:group-[:hover]/mosaic-chart:[transform:none] motion-safe:group-[:hover]/mosaic-chart:[transform:scale(1.035)]', src: '/images/forex-broker-workspace.svg', alt: 'An illustrative Aynzenix trading dashboard with a market watchlist and chart.', width: '1280', height: '660' },
];

const mosaicTallClass = 'min-w-0 min-h-0 rounded-[8px] bg-[#161220] border border-[#b899f512] overflow-hidden';
const mosaicTallImgClass = 'block w-full h-full [transition:transform_.8s_cubic-bezier(.2,.65,.3,1)] motion-reduce:[transition:none]';

export default function Mosaic() {
  return (
    <section className="relative isolate pt-[55px] max-md:pt-[38px] pb-[65px] max-md:pb-[43px] bg-[#08090f] bg-[radial-gradient(ellipse_at_0_10%,#17364a33,transparent_42%),radial-gradient(ellipse_at_100%_100%,#49255f26,transparent_45%)] text-(--brand-text) px-[clamp(18px,3vw,55px)] max-md:px-[15px]" aria-labelledby="cb-mosaic-heading">
      <header className="flex flex-col items-center mb-[34px] max-md:mb-[25px] text-center gap-[13px]">
        <p className="text-[#8f7ba6] text-[7px] max-md:text-[6px] tracking-[2px] max-md:tracking-[1.3px]">THE AYNZENIX PERSPECTIVE</p>
        <h2 className="text-[#eee6fa] text-[clamp(30px,3.3vw,54px)] max-md:text-[clamp(29px,7.2vw,43px)] font-medium leading-[1.1] tracking-[-1.7px] max-md:tracking-[-1px]" id="cb-mosaic-heading">A world of possibilities.<span className="block mt-[9px] max-md:mt-[10px] text-[12px] max-md:text-[10px] font-normal leading-[1.7] tracking-[.2px] text-[#9d8fad]">Connected in one picture.</span></h2>
      </header>
      <div className="grid grid-cols-[1fr_1.2fr_1.2fr_1.4fr] max-md:grid-cols-[1fr_1fr] grid-rows-[170px_170px_170px] max-md:grid-rows-[repeat(6,135px)] md:max-lg:grid-rows-[repeat(3,150px)] min-[100rem]:grid-rows-[repeat(3,210px)] max-w-[1700px] mx-auto gap-[14px] max-md:gap-[10px] md:max-lg:gap-[11px] min-[100rem]:gap-[17px]">
        {mosaicGrid.map((item) => (
          <figure key={item.figureClass} className={`${mosaicTallClass} ${item.figureClass}`}>
            <img className={`${mosaicTallImgClass} ${item.imgClass}`} src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
