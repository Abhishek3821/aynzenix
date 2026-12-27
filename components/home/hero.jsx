const wide = 'min-[100rem]:';

const button = 'inline-flex min-h-[46px] items-center justify-center gap-3 rounded-[7px] border px-5 text-[12px] font-semibold [transition:transform_.2s,background_.2s,box-shadow_.2s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] min-[100rem]:min-h-[49px] min-[100rem]:text-[13px] md:max-[68.8125rem]:px-[13px] md:max-[68.8125rem]:text-[10px] max-md:px-[13px] max-md:text-[11px] max-[23.1875rem]:px-2.5 max-[23.1875rem]:text-[10px]';
const primary = 'border-[#b899f559] bg-(--brand-primary) text-(--brand-white) [box-shadow:0_6px_20px_#7543d61f] hover:bg-(--brand-primary-hover) hover:[box-shadow:0_4px_28px_#9264e34a]';
const secondary = 'border-[#ffffff40] bg-[#ffffff0a] text-white hover:bg-[#ffffff0d]';

const markets = [
  { symbol: '↗', tone: 'text-(--brand-cyan) bg-[#3acac812]', pair: 'EUR / USD', group: 'Forex', price: '1.0842', change: '+0.24% ↗', featured: true },
  { symbol: '₿', tone: 'text-(--brand-violet) bg-[#b899f512]', pair: 'BTC / USD', group: 'Digital assets', price: '67,432', change: '+1.82% ↗' },
  { symbol: '▥', tone: 'text-(--brand-cyan) bg-[#3acac812]', pair: 'NAS 100', group: 'Indices', price: '18,246', change: '−0.32% ↘', negative: true },
];

const icon = { width: 25, height: 25, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': true };

const features = [
  {
    title: 'ADVANCED TRADING PLATFORMS',
    text: 'A clear view of charts, instruments, and your trading workspace.',
    icon: <svg {...icon} strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M8 15v-3m4 3V8m4 7v-5" /></svg>,
  },
  {
    title: 'CONNECTED GLOBAL MARKETS',
    text: 'Explore forex, digital assets, and indices in one connected ecosystem.',
    icon: <svg {...icon}><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 6.5c4 2 10 2 14 0M5 17.5c4-2 10-2 14 0" /></svg>,
  },
  {
    title: 'SMARTER MARKET ANALYSIS',
    text: 'Bring market movements into focus with intuitive tools and visual insights.',
    icon: <svg {...icon} strokeLinejoin="round"><path d="m14 3 2.3 6.7L23 12l-6.7 2.3L14 21l-2.3-6.7L5 12l6.7-2.3ZM5 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" /></svg>,
  },
];

function MarketPreview() {
  return (
    <div id="market-preview" className="mt-[31px] max-w-[590px] scroll-mt-[30px] min-[100rem]:mt-[38px] max-md:mt-[27px] max-md:max-w-none">
      <div className="mb-3 flex items-center justify-between gap-2.5 text-[10px] tracking-[1.5px] text-[#bab6ca]">
        <span>A WORLD OF MARKETS</span>
        <span className="text-[10px] tracking-[0px] text-[#9d9aad]">Illustrative prices</span>
      </div>
      <div className="grid grid-cols-3 gap-2 md:max-[68.8125rem]:gap-[5px] max-md:gap-[5px]" role="group" aria-label="Illustrative market prices">
        {markets.map(market => (
          <div key={market.pair} className={`min-w-0 rounded-lg border motion-reduce:[transition:none] px-2.5 py-3 text-left min-[100rem]:px-[13px] min-[100rem]:py-4 md:max-[68.8125rem]:px-[7px] md:max-[68.8125rem]:py-2.5 max-md:px-[7px] max-md:py-2.5 ${market.featured ? 'border-[#a178dfa6] [background:linear-gradient(130deg,#a47ee433,#55d7d512)]' : 'border-[#ffffff24] bg-[#ffffff0a]'}`}>
            <span className="flex items-center gap-[7px] text-[10px] font-semibold whitespace-nowrap min-[100rem]:text-[12px] md:max-[68.8125rem]:gap-[5px] md:max-[68.8125rem]:text-[8px] max-md:gap-[5px] max-md:text-[9px] max-[23.1875rem]:text-[8px]">
              <span className={`grid size-[25px] shrink-0 place-items-center rounded-[50%] text-[15px] md:max-[68.8125rem]:size-5 md:max-[68.8125rem]:text-[12px] max-md:size-5 max-md:text-[12px] max-[23.1875rem]:hidden ${market.tone}`}>{market.symbol}</span>
              <span>{market.pair}<small className="mt-[3px] block text-[10px] font-normal text-[#aaa7b9] md:max-[68.8125rem]:text-[8px] max-md:text-[9px]">{market.group}</small></span>
            </span>
            <span className="mt-[11px] flex justify-between gap-[5px] text-[12px] font-semibold text-white tabular-nums min-[100rem]:text-[15px] md:max-[68.8125rem]:flex-wrap md:max-[68.8125rem]:text-[10px] max-md:flex-wrap max-md:text-[11px]">
              {market.price}<small className={`self-center text-[10px] min-[100rem]:text-[11px] md:max-[68.8125rem]:text-[9px] max-md:text-[9px] ${market.negative ? 'text-(--brand-negative)' : 'text-(--brand-positive)'}`}>{market.change}</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Home hero. `.hero`, `#globe-canvas` and the holder's `is-ready` class are used by globe.js and navigation.js. */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero relative isolate min-h-[calc(100svh-64px)] overflow-hidden bg-(--brand-background) pt-[110px] before:absolute before:inset-0 before:-z-1 before:content-[''] before:[background:radial-gradient(ellipse_at_79%_28%,#7543d640,transparent_48%),radial-gradient(ellipse_at_65%_66%,#3acac81c,transparent_45%)] max-lg:pt-[94px] max-[37.5625rem]:pt-[88px] [.scroll-stack>&]:sticky [.scroll-stack>&]:top-[var(--hero-pin-top,0px)] [.scroll-stack>&]:z-0 [.scroll-stack>&]:min-h-svh [.scroll-stack>&]:after:pointer-events-none [.scroll-stack>&]:after:absolute [.scroll-stack>&]:after:inset-0 [.scroll-stack>&]:after:z-4 [.scroll-stack>&]:after:bg-[#020207] [.scroll-stack>&]:after:opacity-[calc(var(--cover-progress,0)*.42)] [.scroll-stack>&]:after:content-[''] motion-reduce:[.scroll-stack>&]:relative motion-reduce:[.scroll-stack>&]:top-auto motion-reduce:[.scroll-stack>&]:after:hidden">
      <div className="pointer-events-none absolute inset-0 -z-1 bg-grain opacity-[.04]" aria-hidden="true" />
      <div className="relative mx-auto w-full px-[clamp(28px,5vw,96px)] pb-9 md:max-[68.8125rem]:px-8 max-md:px-6 max-md:pb-7 max-[23.1875rem]:px-[18px] [.scroll-stack>.hero_&]:origin-center [.scroll-stack>.hero_&]:[transform:scale(calc(1-var(--cover-progress,0)*.018))] motion-reduce:[.scroll-stack>.hero_&]:[transform:none]">
        <div className="relative grid min-h-[600px] grid-cols-2 items-center gap-6 pt-5 pb-8 min-[100rem]:min-h-[660px] md:max-[68.8125rem]:min-h-[580px] md:max-[68.8125rem]:grid-cols-[1.05fr_.95fr] md:max-[68.8125rem]:gap-2.5 max-md:block max-md:min-h-[auto] max-md:pt-[22px] max-md:pb-5">
          <div className="relative z-2 w-full max-w-[650px] min-[100rem]:max-w-[720px] max-md:max-w-none">
            <div className="text-[11px] font-semibold tracking-[2px] text-(--brand-violet) min-[100rem]:text-[12px] md:max-[68.8125rem]:text-[10px] md:max-[68.8125rem]:tracking-[1.4px] max-md:text-[10px] max-md:tracking-[1.2px]">GLOBAL MARKETS. ONE CONNECTED WORLD.</div>
            <h1 id="hero-heading" className="mt-[15px] mb-5 text-[clamp(52px,5.2vw,88px)] leading-[1.03] font-bold tracking-[-3.5px] text-[#fafafa] md:max-[68.8125rem]:text-[54px] md:max-[68.8125rem]:tracking-[-2.5px] max-md:text-[clamp(48px,10vw,70px)] max-md:tracking-[-2px]">
              Trade smarter.<br /><span className="bg-clip-text [-webkit-text-fill-color:transparent] [background-image:linear-gradient(105deg,var(--brand-violet),#aa83ec_48%,var(--brand-cyan))]">Think global.</span>
            </h1>
            <p className="max-w-[470px] text-[16px] leading-[1.7] text-pretty text-[#d3cee0] min-[100rem]:max-w-[540px] min-[100rem]:text-[18px] md:max-[68.8125rem]:text-[14px] max-md:max-w-[490px] max-md:text-[15px]">Your gateway to a world of trading opportunities. Connect forex, digital assets, and global indices through one powerful trading ecosystem.</p>
            <div className="mt-[29px] flex flex-wrap gap-3 md:max-[68.8125rem]:gap-2 max-md:mt-[23px] max-md:gap-[9px]">
              <a href="#features" className={`${button} ${primary}`}>Explore Our Platforms <span aria-hidden="true">↗</span></a>
              <a href="#market-preview" className={`${button} ${secondary}`}><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 14 7 9l4 3 6-8M12 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>Explore the Markets</a>
            </div>
            <MarketPreview />
            <div className="mt-[22px] flex items-center gap-[7px] text-[12px] tracking-[.2px] text-[#a9b0b4] max-md:mt-4 max-md:text-[11px]"><span className="size-1 rounded-[50%] bg-(--brand-cyan)" />Technology that connects you to the bigger picture.</div>
          </div>
          <div className="group relative top-0 right-[35px] z-1 aspect-[1.05] h-auto max-h-[740px] w-[calc(100%+80px)] max-md:top-auto max-md:right-auto max-md:-mx-5 max-md:mt-3 max-md:mb-7 max-md:aspect-square max-md:w-[calc(100%+40px)]" role="group" aria-label="A rotating purple and cyan Earth connecting global financial hubs">
            <div className="absolute inset-[13%_12%] rounded-[50%] group-[.is-ready]:invisible [background:radial-gradient(circle_at_30%_24%,#bba2ff55,transparent_47%),linear-gradient(110deg,#9161d666,#03272dcc_80%),url('/images/earth-night-4k.jpg')_center/cover] [background-blend-mode:screen,color,normal] [box-shadow:inset_10px_6px_14px_#bd95ff88,inset_-30px_-14px_46px_#000,0_0_40px_#8559cf25]" aria-hidden="true" />
            <canvas id="globe-canvas" className="absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] cursor-grab touch-pan-y active:cursor-grabbing" aria-hidden="true" />
          </div>
        </div>
        <div id="features" className="relative z-2 scroll-mt-6 rounded-[10px] border border-[#ffffff16] px-[30px] pt-[30px] pb-7 [backdrop-filter:blur(12px)] [background:linear-gradient(120deg,#0b0e0fbd,#0a0b0b85)] [box-shadow:inset_0_1px_0_#ffffff03] max-md:px-[22px] max-md:py-[26px]">
          <p className="text-center text-[10px] font-semibold tracking-[1px] text-[#b7bbbc] max-md:text-[9px] max-md:leading-[1.8] max-md:tracking-[.6px]">ONE ECOSYSTEM. <span className="text-[#f4f4f4]">EVERY MARKET OPPORTUNITY.</span></p>
          <div className="mt-7 grid grid-cols-3 max-md:mt-[25px] max-md:grid-cols-1 max-md:gap-6">
            {features.map(feature => (
              <article key={feature.title} data-tilt className="relative rounded-xl px-6 text-center not-first:border-l not-first:border-l-[#ffffff0c] max-md:px-0 max-md:not-first:border-t max-md:not-first:border-l-0 max-md:not-first:border-t-[#ffffff0d] max-md:not-first:pt-6">
                <div className="mb-[15px] flex justify-center text-[#f2f3f3]">{feature.icon}</div>
                <h2 className="mb-2.5 text-[10px] font-semibold tracking-[.65px] text-[#e2e4e4]">{feature.title}</h2>
                <p className="mx-auto max-w-[260px] text-[12px] leading-[1.65] text-[#8c9396] max-md:max-w-[290px]">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
