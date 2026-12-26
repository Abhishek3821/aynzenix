import { button, hero, overlay, page, primary } from './styles';

export default function VertexHero() {
  return (
    <main className={page}>
      <section aria-labelledby="vertex-heading" className={`${hero} ${overlay} h-(--hc-h) bg-[#10142a] text-white after:[background:linear-gradient(#10142acf,#10142a55_45%,transparent_75%)] max-md:h-[760px]`}>
        <img className="absolute inset-0 h-full w-full object-cover" src="/images/hero-vertex-art.svg" alt="Abstract sculptural market waves in layered purple and cyan." width="1200" height="1000" fetchPriority="high" />
        <div className="relative z-1 mx-auto max-w-[1100px] px-[30px] py-[65px] text-center max-md:px-[22px] max-md:pt-[60px] max-md:pb-10">
          <span className="inline-block rounded-[10px] border border-[#cbb9e84d] bg-[#b899f521] px-3.5 py-[7px] text-[16px] text-[#eadffb] backdrop-blur-[8px] max-md:px-[13px] max-md:text-[13px]">VertexFX</span>
          <h1 id="vertex-heading" className="mt-[23px] text-[clamp(38px,4.2vw,70px)] leading-[1.06] font-normal tracking-[-.04em] max-md:mt-6 max-md:text-[clamp(37px,9vw,56px)]">A different dimension<br />of trading technology.</h1>
          <p className="mt-[22px] text-[14px] leading-[1.8] text-[#c8c3d8] max-md:text-[12px]">Explore a flexible trading perspective for your business.<br className="max-md:hidden" />A workspace for the way your next chapter takes shape.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 max-md:mt-[23px] max-md:gap-2.5">
            <a className={`${button} ${primary}`} href="/contact">Discuss your platform</a>
            <a className={`${button} border-[#cab4e575] bg-[#0b0c1433]`} href="/documentation">Explore the ecosystem <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="absolute right-[35px] bottom-[25px] left-[35px] z-1 flex justify-between gap-5 border-t border-t-[#d4c7e92e] pt-[17px] text-[7px] tracking-[1.4px] text-[#e6ddf2] max-md:right-5 max-md:bottom-[21px] max-md:left-5 max-md:gap-3 max-md:text-[5px] max-md:tracking-[.7px]">
          <span>FLEXIBLE WORKSPACES</span><span>MARKET PERSPECTIVES</span><span>CONNECTED TOOLS</span>
        </div>
      </section>
    </main>
  );
}
