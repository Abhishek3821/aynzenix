const notchLink = 'flex min-h-[37px] items-center justify-center rounded-[30px] border border-[#ffffff12] bg-[#111117] px-[21px] text-[7px] tracking-[1px] text-[#c4b8d6] hover:bg-[#30223f] hover:text-(--brand-white) md:max-[68.8125rem]:px-3.5 md:max-[68.8125rem]:text-[6px] max-md:min-h-[31px] max-md:px-3.5 max-md:text-[6px] max-md:tracking-[.5px] max-[23.1875rem]:px-2.5 max-[23.1875rem]:text-[5px]';
const navLink = 'flex min-h-9 items-center justify-center rounded-[30px] border border-[#ffffff12] bg-[#111117] px-[17px] text-[7px] tracking-[.6px] text-[#bdb4ca] [transition:color_.2s,background-color_.2s] hover:bg-[#30223f] hover:text-(--brand-white) motion-reduce:[transition:none] md:max-[68.8125rem]:px-3 md:max-[68.8125rem]:text-[6px] max-md:min-h-[27px] max-md:border-[#ffffff15] max-md:bg-[#ffffff06] max-md:px-2.5 max-md:tracking-[.2px] max-md:hover:bg-[#30223f] max-[23.1875rem]:px-[7px] max-[23.1875rem]:text-[6px]';
const nav = [['/products/aynx-trader', 'PLATFORM'], ['/turnkey/liquidity-provider', 'LIQUIDITY'], ['/products/aynx-core', 'CRM & OPERATIONS']];

export default function Hero() {
  return (
    <section className="relative isolate h-[calc(100svh-92px)] max-h-[1100px] min-h-[650px] overflow-hidden rounded-[25px] bg-[#090a10] text-(--brand-text) max-md:h-[calc(100svh-84px)] max-md:max-h-none max-md:min-h-[730px] max-md:rounded-[20px]" aria-labelledby="forex-hero-heading">
      <div className="absolute inset-0 -z-1 overflow-hidden [background:radial-gradient(ellipse_at_57%_40%,#262132_0,#111018_40%,#090a10_72%)]" aria-hidden="true">
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_64%_32%,#7543d62a,transparent_43%),radial-gradient(ellipse_at_35%_60%,#3acac817,transparent_38%)]" />
        <div className="absolute right-[-20%] bottom-[-12%] left-[-20%] h-[49%] rounded-[50%] [background:radial-gradient(ellipse_at_50%_0,#8d819326,#28252f33_42%,#08090e_72%)] [filter:blur(5px)] [transform:perspective(800px)_rotateX(18deg)]" />
      </div>

      <a className="group absolute top-0 left-0 z-4 h-[clamp(120px,12.5vw,190px)] w-[clamp(120px,12.5vw,190px)] rounded-[0_0_25px_0] bg-(--brand-paper) pr-2 pb-2 max-md:h-[105px] max-md:w-[105px] max-md:rounded-[0_0_20px_0] max-md:pr-1.5 max-md:pb-1.5" href="/products/aynx-trader" aria-label="Explore the AynX Trader platform">
        <span className="relative block h-full w-full overflow-hidden rounded-[19px] bg-[#191923] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(transparent_45%,#080911d9)] max-md:rounded-[14px]">
          <img className="block h-full w-full object-cover object-[28%_center] [transition:transform_.6s] group-hover:[transform:scale(1.06)] motion-reduce:[transition:none]" src="/images/vortex-terminal.jpg" alt="Trading charts across a laptop and mobile device." width="720" height="480" />
          <span className="absolute right-2.5 bottom-[13px] left-[13px] z-1 text-[8px] leading-[1.4] text-[#d3cbdc] max-md:bottom-2 max-md:left-2 max-md:text-[6px]">The trading experience</span>
        </span>
      </a>
      <div className="absolute top-0 left-[clamp(120px,12.5vw,190px)] z-4 rounded-[0_0_21px_0] bg-(--brand-paper) pr-2 pb-2 max-md:left-[105px] max-md:rounded-[0_0_18px_0] max-md:pr-1.5 max-md:pb-1.5">
        <a className={notchLink} href="/contact">YOUR NEXT BROKERAGE</a>
      </div>
      <nav className="absolute top-0 right-0 z-4 flex gap-1.5 rounded-bl-[24px] bg-(--brand-paper) pb-2 pl-2 max-md:top-[50px] max-md:right-[15px] max-md:left-[119px] max-md:flex-wrap max-md:justify-start max-md:gap-[5px] max-md:p-0 max-md:[background:none] max-[23.1875rem]:right-[7px] max-[23.1875rem]:left-[115px]" aria-label="Forex brokerage solutions">
        {nav.map(([href, label]) => <a key={href} className={navLink} href={href}>{label}</a>)}
      </nav>

      <div className="absolute top-[31%] left-[30px] z-2 w-[16%] max-w-[225px] md:max-[68.8125rem]:left-6 max-md:top-[143px] max-md:right-[23px] max-md:left-[23px] max-md:w-auto max-md:max-w-[280px] min-[100rem]:left-[42px]">
        <span className="text-[7px] leading-[1.7] tracking-[1.5px] text-[#a18ab9] max-md:text-[6px] max-md:tracking-[1.3px]">FOREX BROKER SOLUTIONS</span>
        <p className="mt-[13px] text-[clamp(10px,.8vw,13px)] leading-[1.8] text-[#aaa2b3] max-md:mt-[9px] max-md:text-[11px] max-md:leading-[1.7]">From your first idea to your next chapter. Bring trading technology, operations, and integrations together. Built around your vision.</p>
      </div>

      <figure className="absolute top-[18%] left-[52%] z-1 aspect-[1280/850] w-[min(57%,calc((100svh-92px)*.95))] max-w-[1100px] [transform:translateX(-50%)] md:top-[8%] md:w-[min(57%,calc((100svh-92px)*.84))] md:max-w-[1040px] md:max-[68.8125rem]:left-[55%] md:max-[68.8125rem]:w-[min(64%,calc((100svh-92px)*.84))] max-md:top-[36%] max-md:left-1/2 max-md:w-[min(87%,410px)]" aria-label="Aynzenix forex trading workspace illustration">
        <div className="absolute right-[-2%] bottom-0 left-[5%] h-[18%] rounded-[50%] bg-[#0009] [filter:blur(20px)]" aria-hidden="true" />
        <div className="absolute inset-[0_0_20%] animate-forex-terminal-float [transform-style:preserve-3d] [transform:perspective(1500px)_rotateY(-12deg)_rotateX(5deg)_rotateZ(-3deg)] motion-reduce:animate-none">
          <div className="relative aspect-[1280/685] w-full rounded-[15px] border border-[#a59aac66] px-2 pt-[9px] pb-3.5 [background:linear-gradient(135deg,#403a49,#17151d_30%,#292230_85%,#7c708e)] [box-shadow:5px_7px_0_#111018,8px_9px_0_#55515c59,0_22px_70px_#0008,-10px_-3px_50px_#7543d61a,15px_10px_45px_#3acac80a] max-md:rounded-[9px] max-md:px-1 max-md:pt-[5px] max-md:pb-2">
            <img className="block h-auto w-full rounded-[7px] border border-[#000] max-md:rounded-[4px]" src="/images/forex-broker-workspace.svg" alt="Aynzenix trading workspace showing an illustrative EUR/USD candlestick chart and a forex watchlist." width="1280" height="660" fetchPriority="high" decoding="async" draggable="false" />
            <span className="absolute top-[3px] left-[calc(50%-1px)] h-0.5 w-0.5 rounded-[50%] bg-[#79717f]" aria-hidden="true" />
          </div>
          <div className="absolute top-[94%] left-[44%] -z-1 h-[24%] w-[14%] [background:linear-gradient(90deg,#17151c,#45404d_50%,#211e29)] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" aria-hidden="true" />
          <div className="absolute top-[114%] left-[31%] h-[5%] w-[40%] rounded-[50%] border border-[#84798d35] [background:linear-gradient(#423c4a,#15131d)] [box-shadow:0_6px_8px_#0008]" aria-hidden="true" />
        </div>
        <figcaption className="absolute bottom-[-3%] left-[39%] flex flex-col gap-[5px] text-center text-[7px] tracking-[1.8px] text-[#8c7d9a] max-md:bottom-[-13%] max-md:left-[35%] max-md:text-[6px] max-md:tracking-[1.2px]">AYNX TRADER <span className="text-[5px] tracking-[1px] text-[#68616f] max-md:text-[4px]">ILLUSTRATIVE WORKSPACE</span></figcaption>
      </figure>

      <div className="absolute top-[47%] right-7 flex items-center gap-[9px] text-[8px] leading-[1.6] text-[#a29aa9] max-[68.8125rem]:hidden min-[100rem]:right-[42px] min-[100rem]:text-[10px]" aria-hidden="true">
        <span className="h-px w-[38px] [background:linear-gradient(90deg,#b899f500,#b899f577)]" />
        <div>One connected ecosystem.<span className="block text-[7px] text-[#746b7e] min-[100rem]:text-[9px]">Your brokerage. Your way.</span></div>
      </div>
      <div className="absolute right-[clamp(180px,18vw,290px)] bottom-[30px] left-8 z-3 md:max-[68.8125rem]:bottom-7 md:max-[68.8125rem]:left-[25px] max-md:right-[18px] max-md:bottom-[132px] max-md:left-[23px] max-[23.1875rem]:left-[18px] min-[100rem]:bottom-[38px] min-[100rem]:left-[42px]">
        <h1 id="forex-hero-heading" className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[clamp(52px,6.4vw,112px)] leading-[.96] font-normal tracking-[-.055em] md:text-[clamp(52px,min(6.4vw,10svh),112px)] max-md:text-[clamp(38px,9.7vw,70px)] max-md:leading-[1.02] max-[23.1875rem]:text-[36px]">A forex business.<br /><span className="text-[#d6c1f4]">Built to stand apart.</span></h1>
        <p className="mt-[21px] text-[7px] tracking-[2px] text-[#82758e] max-md:mt-3.5 max-md:text-[6px] max-md:tracking-[1.4px]">YOUR VISION. OUR TECHNOLOGY.</p>
      </div>

      <a className="group absolute right-0 bottom-0 z-4 h-[clamp(150px,15vw,220px)] w-[clamp(150px,15vw,230px)] rounded-tl-[25px] bg-(--brand-paper) pt-2 pl-2 max-md:h-[115px] max-md:w-[124px] max-md:rounded-tl-[20px] max-md:pt-1.5 max-md:pl-1.5" href="/products/aynx-core">
        <span className="relative block h-full w-full overflow-hidden rounded-[17px] border border-[#d4c9df] p-3 [background:radial-gradient(ellipse_at_70%_0,#7543d62b,transparent_90%),#201b29] max-md:rounded-[14px] max-md:p-[9px]">
          <img className="block h-[66%] w-full rounded-[7px] object-cover object-center opacity-85 [transition:opacity_.3s] group-hover:opacity-100 motion-reduce:[transition:none] max-md:h-[56%]" src="/images/platform-accounts.svg" alt="AynX Core account management preview." width="1280" height="660" loading="lazy" />
          <span className="mt-[9px] flex flex-col gap-1 max-md:mt-[7px] max-md:gap-[3px]"><strong className="text-[10px] font-medium text-[#dcd3e8] max-md:text-[8px]">Beyond the chart.</strong><span className="text-[7px] text-[#9a8ba9] max-md:text-[6px]">Explore AynX Core</span></span>
          <span className="absolute right-3 bottom-3 text-[17px] text-(--brand-violet) max-md:right-[9px] max-md:bottom-2.5 max-md:text-[13px]" aria-hidden="true">↗</span>
        </span>
      </a>
    </section>
  );
}
