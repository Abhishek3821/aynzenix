const globalCollage = [
  { figureClass: 'row-[1/3]', src: '/images/vortex-institutional.jpg', alt: 'Architecture in a global financial district.' },
  { figureClass: '', src: '/images/vortex-assets.jpg', alt: 'A physical Bitcoin token in front of digital market screens.' },
  { figureClass: '', src: '/images/vortex-terminal.jpg', alt: 'A trading desk with connected devices.' },
];

const globalPClass = 'mt-[clamp(14px,2.6svh,26px)] text-[clamp(16px,1.25vw,23px)] leading-[1.6] max-w-[34em] text-[#cbbdd8]';
const globalCollageFigureClass = 'rounded-[18px] max-md:rounded-[14px] overflow-hidden';

export default function Global() {
  return (
    <section className="relative grid max-md:flex grid-cols-[1fr_1fr] max-md:grid-cols-[1fr] items-center bg-[#121019] min-h-[100svh] max-md:flex-col max-md:justify-center text-[#f4ecfc] md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[42px] gap-[clamp(28px,4vw,76px)] max-md:gap-[29px] overflow-hidden" aria-labelledby="ce-global-title">
      <div>
        <span className="inline-flex items-center rounded-[25px] text-[#c6a8e0] text-[clamp(14px,.95vw,17px)] px-[16px] py-[8px] border border-[#ad87ce55]">BEFORE YOU OPEN</span>
        <h2 className="mt-[25px] max-md:mt-[20px] text-[clamp(34px,min(4.4vw,8.4svh),88px)] leading-[1.06] tracking-[-.045em] font-normal" id="ce-global-title">Turnkey crypto exchange. Think it through.</h2>
        <p className={globalPClass}>A working exchange needs more than screens. It needs liquidity, custody, payments, support and clear rules.</p>
        <p className={globalPClass}>Ask about a white label crypto exchange with liquidity planning, so buyers and sellers are considered from the start.</p>
        <a className="inline-flex justify-between items-center rounded-[10px] text-[clamp(15px,1vw,18px)] font-semibold bg-[#c3a0e9] text-[#2e203a] no-underline mt-[27px] px-[24px] py-[15px] gap-[24px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href="/products/aynx-connect">Plan your connections <span aria-hidden="true">↗</span></a>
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
