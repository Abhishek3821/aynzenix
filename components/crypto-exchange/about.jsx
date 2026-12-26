const aboutSteps = [
  { text: '01', title: 'A workspace for your traders.', body: 'Charts, watchlists, and market tools in one clear view.' },
  { text: '02', title: 'Your operations, together.', body: 'Account perspectives and business tools, considered as one.' },
  { text: '03', title: 'Connections that fit your vision.', body: 'Explore integrations around the way your exchange will work.' },
];

export default function About() {
  return (
    <section className="relative grid grid-cols-[.95fr_1fr] max-md:grid-cols-[1fr] bg-[#f7f5fa] min-h-[100svh] max-md:flex-col max-md:justify-center max-md:grid-rows-[200px_auto] [align-content:center] text-[#2d2437] md:items-center px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[28px] gap-[clamp(32px,5vw,95px)] max-md:gap-[24px] md:max-lg:gap-[30px] overflow-hidden" aria-labelledby="ce-about-title">
      <div className="block flex-col items-start relative self-center max-md:self-stretch min-h-[560px] [@media(max-height:800px)]:min-h-0 max-md:min-h-0 h-[84svh] max-md:h-[200px] md:[@media(max-height:800px)]:h-[85svh] md:max-h-[840px] gap-[25px] max-md:gap-[16px]">
        <span className="absolute z-2 top-[24px] max-md:top-[15px] md:max-lg:top-[17px] left-[24px] max-md:left-[15px] md:max-lg:left-[16px] rounded-[25px] text-[#fff] bg-[#352b4366] [backdrop-filter:blur(14px)] text-[7px] max-md:text-[5px] md:max-lg:text-[6px] tracking-[1.1px] px-[13px] max-md:px-[9px] py-[10px] max-md:py-[7px] border border-[#ffffff60]">THE AYNZENIX APPROACH</span>
        <figure className="w-full h-full rounded-[27px] max-md:rounded-[18px] overflow-hidden after:content-[''] after:absolute after:rounded-[27px] max-md:after:rounded-[18px] after:bg-[linear-gradient(180deg,#1f162a36,transparent_38%,#1f162a99)] after:pointer-events-none after:inset-0">
          <img className="block w-full h-full object-cover" src="/images/financial-workspace.jpg" alt="A collaborative office with bright windows and contemporary furnishings." loading="lazy" decoding="async" />
        </figure>
        <div className="absolute z-2 left-[24px] max-md:left-auto md:max-lg:left-[16px] right-[24px] max-md:right-[13px] md:max-lg:right-[16px] bottom-[24px] max-md:bottom-[13px] md:max-lg:bottom-[17px] bg-[#20182be8] rounded-[17px] max-md:rounded-[10px] [box-shadow:0_15px_40px_#17102040] [backdrop-filter:blur(16px)] max-md:w-[47%] p-[12px] max-md:p-[6px] border border-[#ceb9ea55]">
          <div className="flex items-center justify-between pb-[10px] max-md:pb-[5px] text-[#c4b1dc] text-[6px] max-md:text-[3px] tracking-[1px] max-md:tracking-[.3px] px-[2px] gap-[15px]">
            <span><i className="inline-block w-[4px] max-md:w-[3px] h-[4px] max-md:h-[3px] rounded-[50%] bg-[#7bcfc9] mr-[5px] max-md:mr-[3px]" /> YOUR CONNECTED WORKSPACE</span>
            <span className="max-md:hidden">PREVIEW</span>
          </div>
          <img className="block w-full h-auto object-contain aspect-[1280/660] rounded-[8px] max-md:rounded-[5px]" src="/images/platform-overview.svg" alt="Illustrative Aynzenix platform with a market watchlist and trading chart." width="1280" height="660" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="self-center">
        <p className="mb-[19px] max-md:mb-[13px] md:[@media(max-height:800px)]:mb-[14px] text-[7px] max-md:text-[5px] leading-[1.85] max-w-[620px] text-[#957aaa] tracking-[1.4px] max-md:tracking-[1px]">FROM YOUR FIRST IDEA TO YOUR NEXT CHAPTER</p>
        <h2 className="text-[clamp(43px,4vw,76px)] max-md:text-[39px] md:max-lg:text-[46px] lg:[@media(max-height:800px)]:text-[clamp(42px,3.8vw,60px)] leading-[1.04] tracking-[-.055em] font-normal" id="ce-about-title">Your idea.<br />An exchange<br className="max-md:hidden" /><span className="text-[#8b5db3] max-md:before:content-['_']">that's yours.</span></h2>
        <p className="mt-[23px] max-md:mt-[16px] md:[@media(max-height:800px)]:mt-[18px] text-[13px] max-lg:text-[11px] lg:[@media(max-height:800px)]:text-[12px] leading-[1.75] max-w-[460px] text-[#82718e]">Bring your brand, your traders, and the technology behind your business into one connected experience.</p>
        <div className="mt-[24px] max-md:mt-[17px] md:[@media(max-height:800px)]:mt-[19px]">
          {aboutSteps.map((item) => (
            <article key={item.text} className="flex items-start border-t border-t-[#b49bc130] py-[16px] max-md:py-[11px] md:[@media(max-height:800px)]:py-[13px] gap-[19px] max-lg:gap-[12px]">
              <span className="grid place-items-center [flex-shrink:0] w-[31px] max-md:w-[26px] h-[31px] max-md:h-[26px] rounded-[9px] max-md:rounded-[7px] bg-[#e9e0f1] text-[#8c6aa9] text-[9px] max-md:text-[8px]">{item.text}</span>
              <div>
                <h3 className="font-medium leading-[1.25] tracking-[-.025em] text-[15px] max-lg:text-[13px]">{item.title}</h3>
                <p className="mt-[5px] max-md:mt-[4px] text-[10px] max-lg:text-[9px] leading-[1.6] max-md:leading-[1.5] text-[#8b7a96]">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex items-center mt-[22px] [@media(max-height:800px)]:mt-[17px] max-md:mt-[17px] gap-[22px] max-md:gap-[15px] md:max-lg:gap-[12px]">
          <a className="no-underline inline-flex items-center justify-between bg-[#35233f] text-[#f7eefb] rounded-[9px] text-[10px] max-lg:text-[9px] [transition:background-color_.2s] motion-reduce:[transition:none] px-[19px] max-md:px-[15px] md:max-lg:px-[13px] py-[15px] max-md:py-[12px] md:max-lg:py-[13px] gap-[28px] max-md:gap-[20px] md:max-lg:gap-[14px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px] [&:hover]:bg-[#715082]" href="/contact">Let's shape your exchange <span className="text-[17px]" aria-hidden="true">↗</span></a>
          <span className="text-[8px] max-lg:text-[6px] text-[#9c8ba6] leading-[1.7]">Your vision.<br />Our next conversation.</span>
        </div>
      </div>
    </section>
  );
}
