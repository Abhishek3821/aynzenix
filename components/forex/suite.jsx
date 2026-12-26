import { eyebrow } from './eyebrow';

const tabs = [
  ['trader', 'AynX Trader', 'Trading experience'],
  ['core', 'AynX Core', 'Brokerage operations'],
  ['copy', 'AynX Copy', 'Shared perspectives'],
  ['connect', 'AynX Connect', 'Connected technology'],
  ['pamm', 'PAMM', 'Allocation management'],
];
const tab = 'group relative flex cursor-pointer items-center gap-[13px] border-b border-b-[#b899f52b] bg-transparent px-[18px] py-4 text-left text-[#bbb0c9] [transition:color_.2s,background-color_.2s] hover:bg-[#b899f50d] hover:text-[white] aria-selected:border-b-2 aria-selected:border-b-(--brand-violet) aria-selected:bg-[linear-gradient(0deg,#b899f514,transparent)] aria-selected:pb-[15px] aria-selected:text-[#e5d3ff] aria-selected:hover:text-[white] motion-reduce:[transition:none] md:max-[68.8125rem]:gap-2 md:max-[68.8125rem]:px-[11px] max-md:gap-2 max-md:px-2 max-md:py-3 max-md:aria-selected:pb-[11px]';
// forex-sections.js replaces the list items, so they are styled from the list.
const features = "mt-[19px] w-full list-none p-0 max-md:mt-[17px] [&>li]:relative [&>li]:border-b [&>li]:border-b-[#b899f510] [&>li]:py-[9px] [&>li]:pl-[15px] [&>li]:text-[10px] [&>li]:leading-[1.6] [&>li]:text-[#c1b6d1] [&>li]:before:absolute [&>li]:before:top-[15px] [&>li]:before:left-0 [&>li]:before:h-1 [&>li]:before:w-1 [&>li]:before:rounded-[50%] [&>li]:before:bg-[#65c5ce] [&>li]:before:content-['']";

export default function Suite() {
  return (
    <section className="fx-suite bg-(--brand-background) px-[clamp(18px,3vw,55px)] pt-12 pb-[clamp(60px,7vw,110px)] text-(--brand-text) max-md:px-2 max-md:pt-[26px] max-md:pb-[50px]" aria-labelledby="fx-suite-heading">
      <header className="mb-[34px] flex items-end justify-between gap-[45px] max-md:mb-[25px] max-md:flex-col max-md:items-start max-md:gap-5">
        <div>
          <p className={`${eyebrow} text-(--brand-violet)`}>THE AYNZENIX PRODUCT SUITE</p>
          <h2 id="fx-suite-heading" className="mt-[15px] text-[clamp(34px,3.6vw,58px)] leading-[1.04] font-medium tracking-[-2px] max-md:text-[clamp(35px,8.5vw,49px)] max-md:tracking-[-1.5px]">Every part.<br /><span className="text-(--brand-violet)">Working together.</span></h2>
        </div>
        <p className="mb-1 max-w-[340px] text-[13px] leading-[1.8] text-(--brand-muted-dark) max-md:m-0 max-md:max-w-[420px] max-md:text-[12px]">One connected ecosystem for your brokerage.<br />Explore the experience behind every product.</p>
      </header>
      <div className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-0 pb-[18px] max-md:grid-cols-[repeat(3,minmax(0,1fr))] max-md:gap-y-[7px] max-md:pb-5" role="tablist" aria-label="Explore Aynzenix products">
        {tabs.map(([key, name, note], i) => (
          <button key={key} id={`fx-suite-tab-${key}`} className={tab} type="button" role="tab" aria-selected={i === 0} aria-controls="fx-suite-panel" tabIndex={i ? -1 : 0} data-suite={key}>
            <span className="text-[9px] text-[#a292b5] group-aria-selected:text-(--brand-violet) max-md:text-[7px]">{`0${i + 1}`}</span>
            <span className="text-[14px] leading-[1.4] font-medium md:max-[68.8125rem]:text-[12px] max-md:text-[11px]">{name}<small className="mt-1 block text-[9px] font-normal text-[#a292b5] md:max-[68.8125rem]:text-[8px] max-md:hidden">{note}</small></span>
          </button>
        ))}
      </div>
      <div className="group grid min-h-[490px] grid-cols-[.85fr_1.65fr] overflow-hidden rounded-[24px] border border-[#b899f52b] bg-[#12111c] text-(--brand-text) md:max-[68.8125rem]:grid-cols-[.95fr_1.2fr] max-md:grid-cols-[1fr] max-md:rounded-[18px]" id="fx-suite-panel" role="tabpanel" aria-labelledby="fx-suite-tab-trader" aria-busy="false" tabIndex={0}>
        <div className="flex flex-col items-start p-[clamp(27px,3vw,50px)] md:max-[68.8125rem]:p-[27px] max-md:px-6 max-md:py-[27px]">
          <p className="m-0 text-[7px] leading-normal tracking-[1.7px] text-[#a993bf]" id="fx-suite-category">THE TRADING EXPERIENCE</p>
          <h3 className="mt-[25px] text-[clamp(29px,2.8vw,45px)] leading-[1.08] font-normal tracking-[-1.6px] md:max-[68.8125rem]:text-[31px] max-md:mt-[18px] max-md:text-[36px]" id="fx-suite-title">Your markets.<br />A clearer view.</h3>
          <p className="mt-[23px] min-h-[85px] max-w-[350px] text-[12px] leading-[1.85] text-[#a7a0b5] max-md:mt-[19px] max-md:min-h-0 max-md:max-w-[500px]" id="fx-suite-description">Bring charts, watchlists, and trading tools into one considered workspace. Give your traders room to see the bigger picture.</p>
          <ul className={features} id="fx-suite-features"><li>Interactive chart workspace</li><li>Organized market watchlists</li><li>A connected desktop and mobile view</li></ul>
          <a className="mt-[27px] inline-flex items-center justify-between gap-[33px] rounded-[9px] border border-[#b899f538] bg-[#a879e515] px-[17px] py-3 text-[11px] text-[#e0cafc] hover:bg-[#a879e52b] max-md:mt-[23px]" id="fx-suite-link" href="/products/aynx-trader"><span>Discover AynX Trader</span><span aria-hidden="true">&#8599;</span></a>
          <span className="mt-[26px] text-[8px] tracking-[2px] text-[#786c8a] max-md:mt-5" id="fx-suite-count">01 / 05</span>
        </div>
        <div className="relative flex min-w-0 flex-col justify-center border-l border-l-[#b899f512] px-[clamp(23px,3.4vw,55px)] py-[27px] [background:radial-gradient(ellipse_at_40%_55%,#7844b938,transparent_65%),radial-gradient(ellipse_at_95%_0,#258d9d14,transparent_65%),#191522] before:pointer-events-none before:absolute before:inset-0 before:content-[''] before:bg-[linear-gradient(#b899f507_1px,transparent_1px),linear-gradient(90deg,#b899f507_1px,transparent_1px)] before:bg-[size:45px_45px] md:max-[68.8125rem]:px-6 max-md:border-t max-md:border-l-0 max-md:border-t-[#b899f51f] max-md:px-5 max-md:py-6">
          <div className="relative mb-7 flex items-center justify-between gap-[15px] text-[10px] text-[#c1b2d2] max-md:mb-5 max-md:text-[9px]"><span id="fx-suite-preview-name">AynX Trader</span><span className="text-[6px] tracking-[1.2px] text-[#8d7e9e] max-md:text-[5px] max-md:tracking-[.5px]">ILLUSTRATIVE WORKSPACE</span></div>
          <img className="relative block h-auto w-full rounded-[10px] border border-[#aa8cc249] [box-shadow:0_22px_48px_#0008,0_0_0_5px_#b899f508] [transition:opacity_.2s] group-aria-busy:opacity-55 motion-reduce:[transition:none]" id="fx-suite-image" src="/images/forex-broker-workspace.svg" alt="AynX Trader illustrative EUR/USD chart and market watchlist." width="1280" height="660" loading="lazy" decoding="async" />
          <div className="relative mt-[27px] flex justify-between gap-[15px] text-[8px] text-[#84778e] max-md:mt-5 max-md:text-[7px]"><span>Built around your next move.</span><span className="text-[7px] tracking-[1.5px]">AYNZENIX</span></div>
        </div>
      </div>
      <p className="sr-only" id="fx-suite-status" aria-live="polite" aria-atomic="true" />
    </section>
  );
}
