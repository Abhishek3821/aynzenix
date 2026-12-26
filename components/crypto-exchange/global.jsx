const globalCollage = [
  { figureClass: 'row-[1/3]', src: '/images/vortex-institutional.jpg', alt: 'Architecture in a global financial district.' },
  { figureClass: '', src: '/images/vortex-assets.jpg', alt: 'A physical Bitcoin token in front of digital market screens.' },
  { figureClass: '', src: '/images/vortex-terminal.jpg', alt: 'A trading desk with connected devices.' },
];

const globalPClass = 'mt-[20px] max-md:mt-[17px] text-[12px] max-md:text-[11px] leading-[1.85] max-w-[430px] text-[#ad9bbd]';
const globalCollageFigureClass = 'rounded-[18px] max-md:rounded-[14px] overflow-hidden';

export default function Global() {
  return (
    <section className="relative grid max-md:flex grid-cols-[.9fr_1.1fr] max-md:grid-cols-[1fr] items-center bg-[#121019] min-h-[100svh] max-md:flex-col max-md:justify-center text-[#f4ecfc] md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[42px] gap-[clamp(30px,6vw,110px)] max-md:gap-[29px] overflow-hidden" aria-labelledby="ce-global-title">
      <div>
        <span className="inline-flex items-center rounded-[25px] text-[#c6a8e0] text-[7px] tracking-[.9px] px-[12px] py-[8px] border border-[#ad87ce55]">A CONNECTED DIGITAL WORLD</span>
        <h2 className="mt-[25px] max-md:mt-[20px] text-[clamp(32px,3.25vw,60px)] max-md:text-[clamp(31px,7.6vw,45px)] min-[68.8125rem]:[@media(max-height:800px)]:text-[clamp(30px,3vw,45px)] leading-[1.12] tracking-[-.045em] font-normal" id="ce-global-title">Think beyond<br />the trading screen.</h2>
        <p className={globalPClass}>Your exchange is more than an interface. It is the way people, tools, and ideas come together.</p>
        <p className={globalPClass}>Explore technology that connects the trader-facing workspace with the operational perspective behind your business.</p>
        <a className="inline-flex justify-between items-center rounded-[7px] text-[10px] bg-[#c3a0e9] text-[#2e203a] no-underline mt-[27px] px-[18px] py-[13px] gap-[24px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href="/products/aynx-connect">Explore the connections <span aria-hidden="true">↗</span></a>
      </div>
      <div className="grid grid-cols-[1fr_1fr] grid-rows-[repeat(2,clamp(180px,29svh,300px))] max-md:grid-rows-[145px_145px] gap-[14px] max-md:gap-[10px]">
        {globalCollage.map((item) => (
          <figure key={item.src} className={`${globalCollageFigureClass} ${item.figureClass}`}>
            <img className="block w-full h-full object-cover" src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
    </section>
  );
}
