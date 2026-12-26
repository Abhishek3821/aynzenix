import { button, eyebrow, hero, light, overlay, page, still } from './styles';

export default function SirixHero() {
  return (
    <main className={page}>
      <section aria-labelledby="sirix-heading" className={`${hero} ${overlay} h-(--hc-h) bg-[#143b4c] text-white after:[background:linear-gradient(90deg,#102334f5,#20354a99_42%,#3b56801a_80%)] max-md:h-[780px] max-md:after:[background:linear-gradient(90deg,#102334e6,#20354a80)]`}>
        <img className="absolute inset-0 h-full w-full object-cover object-[65%_center] max-md:object-[63%_center]" src="/images/vortex-institutional.jpg" alt="Connected modern buildings in a financial district." width="720" height="480" fetchPriority="high" />
        <div className="absolute top-[13%] left-[45px] z-1 w-[65%] max-md:top-[60px] max-md:right-[23px] max-md:left-[25px] max-md:w-auto">
          <span className={`${eyebrow} text-[#bce6ed]`}>SIRIX / A SOCIAL TRADING PERSPECTIVE</span>
          <h1 id="sirix-heading" className="mt-[22px] text-[clamp(45px,5.2vw,89px)] leading-[1.01] font-medium tracking-[-.05em] max-md:text-[clamp(47px,11vw,70px)]">Bring a social<br />perspective<br /><span className="text-[#d8c7f1]">to trading.</span></h1>
          <p className="mt-[26px] max-w-[490px] text-[14px] leading-[1.8] text-[#cddde7] max-md:mt-6 max-md:text-[12px]">Where market ideas meet a wider conversation.<br className="max-md:hidden" />Explore a connected platform experience with Aynzenix.</p>
          <a className={`${button} ${light} mt-[30px]`} href="/products/aynx-copy">Explore social trading <span aria-hidden="true">↗</span></a>
        </div>
        <div className="absolute right-[45px] bottom-[30px] left-[45px] z-1 flex items-center justify-between gap-[25px] border-t border-t-[#e0ecf333] pt-[18px] text-[7px] leading-[1.9] tracking-[1px] text-[#b3c8d8] max-md:right-[25px] max-md:bottom-[26px] max-md:left-[25px] max-md:flex-col max-md:items-start max-md:gap-[18px] max-md:text-[6px]">
          <span>THE WORLD IS MORE CONNECTED.<br /><strong className="font-normal text-[#e9eff5]">YOUR WORKSPACE CAN BE, TOO.</strong></span>
          <a className={`text-[11px] tracking-[0px] text-white ${still}`} href="/contact">Start a conversation <span className="ml-[25px]" aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
