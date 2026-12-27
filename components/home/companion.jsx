const card = 'relative min-w-0 overflow-hidden rounded-[19px] border border-[#b899f514] text-[#efedf8] max-lg:rounded-[14px]';
const plain = '[background:radial-gradient(ellipse_at_20%_0%,#7543d614,transparent_75%),var(--brand-raised)]';
const padding = 'p-[clamp(18px,2.2vw,29px)] max-lg:p-[19px] max-[23.1875rem]:p-[15px]';
const small = 'leading-[1.65] text-(--brand-muted-dark) text-[clamp(10px,.95vw,12px)] max-md:text-[10px] max-md:leading-[1.6] max-[23.1875rem]:text-[9px]';
const heading = 'text-[clamp(12px,1.3vw,16px)] leading-[1.3] font-medium tracking-[-.2px] max-md:text-[13px] max-[23.1875rem]:text-[12px]';
const feature = `${card} ${plain} row-[3/5] flex scroll-mt-6 flex-col justify-end gap-3 p-[clamp(18px,2.2vw,29px)] max-lg:gap-[9px] max-lg:p-[19px] max-md:justify-center max-md:gap-2.5 max-md:p-[18px] max-[23.1875rem]:p-[15px]`;
const featureIcon = 'mb-[5px] grid size-9 place-items-center rounded-[50%] text-[20px] max-lg:size-[31px] max-lg:text-[17px] max-md:mb-px';
const token = '-ml-[9px] grid size-[31px] place-items-center rounded-[50%] border-[3px] border-(--brand-raised) text-[9px] font-semibold';
const track = 'absolute h-[30px] rounded-[30px] border border-[#9e83cf55] [box-shadow:inset_0_0_0_4px_#b595f00b,0_0_0_6px_#a687d50b]';
const node = 'absolute grid place-items-center rounded-[50%] text-[16px] [box-shadow:inset_0_1px_2px_#ffffff66,0_3px_9px_#0003] max-md:text-[13px]';
const orbGradient = '[background:radial-gradient(circle_at_30%_25%,#ddffff_2%,#56cece_25%,#236b81_65%,#1b1732_90%)]';

const features = [
  { id: 'ai-capabilities', place: 'col-[2] max-md:row-[5]', symbol: '✦', tone: `${orbGradient} text-(--brand-text) [box-shadow:0_0_12px_#3acac826,inset_0_1px_2px_#fff7]`, title: 'Clarity from complexity.', text: 'Turn market questions into a clearer view of the bigger picture.' },
  { place: 'col-[3] max-md:col-[1] max-md:row-[6]', symbol: '↗', tone: 'text-[#f3e8ff] [background:radial-gradient(circle_at_30%_24%,#d2b6ff,#8654db_60%,#48316d)] [box-shadow:0_0_12px_#ad7deb33,inset_0_1px_2px_#fff7]', title: 'Stay in perspective.', text: 'Bring forex, digital assets, and equities into one connected market view.' },
];

/** `#ai-companion` gets `is-visible` from recurring.js; the orb gets `is-ready` from companion-logo.js. */
export default function Companion() {
  return (
    <section id="ai-companion" aria-labelledby="companion-heading" className="relative z-2 bg-(--brand-background) px-[clamp(18px,2.5vw,48px)] py-[clamp(28px,4svh,48px)] max-md:px-[18px] max-md:pt-7 max-md:pb-[52px] max-[23.1875rem]:px-3.5">
      <div className="relative mx-auto grid h-[clamp(600px,78svh,760px)] w-full grid-cols-[1fr_1.1fr_1.1fr_1fr] grid-rows-[1fr_1.15fr_1.4fr_.8fr] gap-[clamp(12px,1.2vw,20px)] max-md:h-auto max-md:grid-cols-2 max-md:grid-rows-[280px_auto_110px_130px_200px_210px_76px] max-md:gap-3 max-[23.1875rem]:gap-2.5">
        <article data-reveal="left" data-tilt className={`${card} ${plain} ${padding} col-[1] row-[1/3] flex flex-col items-start max-md:row-[3/5]`}>
          <svg className="mb-5 shrink-0 [filter:drop-shadow(0_0_9px_#b6a0ff30)] max-lg:mb-[15px] max-lg:size-[29px]" width="37" height="37" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M9 14c0-7 8-10 15-7 6 3 6 11 1 14-3 2-6 1-8 5l-3 7" stroke="#b7a1f9" strokeWidth="6" strokeLinecap="round" /><circle className="fill-(--brand-cyan)" cx="8" cy="19" r="4" /></svg>
          <h3 className="text-[clamp(19px,2.6vw,32px)] leading-[1.06] font-semibold tracking-[-1.1px] max-lg:text-[24px] max-md:text-[clamp(22px,6vw,28px)] max-[23.1875rem]:text-[22px]">Effortless<br />market<br />perspective.</h3>
          <p className="mt-auto pt-5 text-[11px] leading-[1.6] text-(--brand-muted-dark) max-lg:text-[10px]">A little clarity.<br />A bigger picture.</p>
        </article>

        <div data-reveal="deep" className={`${card} ${padding} col-[2/4] row-[1/3] text-center [background:radial-gradient(ellipse_at_50%_100%,#b899f54d,transparent_70%),linear-gradient(125deg,#7543d6,#5f3aab)] max-md:col-[1/3] max-md:row-[1] max-md:pt-[27px] max-[23.1875rem]:pt-7`}>
          <p className="mt-[3px] flex items-center justify-center gap-[7px] text-[8px] leading-none font-medium tracking-[1px] text-[#e0cdfb] max-lg:text-[6px] max-lg:tracking-[.6px] max-md:text-[7px] max-md:tracking-[.8px]"><span className="text-[19px]" aria-hidden="true">✦</span> AYNZENIX INTELLIGENCE</p>
          <h2 id="companion-heading" className="mt-[18px] text-[clamp(28px,3.5vw,46px)] leading-[1.06] font-normal tracking-[-1.6px] text-[#faf4ff] max-lg:text-[clamp(28px,3.8vw,36px)] max-md:text-[clamp(31px,8.5vw,41px)] max-md:tracking-[-1px]">Your AI Trading<br />Companion</h2>
        </div>

        <div id="companion-logo-orb" role="img" aria-label="Aynzenix logo rotating in 3D inside a purple and cyan glass orb." className="group pointer-events-none absolute top-[29%] left-1/2 z-3 aspect-square w-[min(24%,280px,34svh)] select-none [transform:translateX(-50%)] max-lg:top-[28.5%] max-lg:w-[26%] max-md:relative max-md:top-auto max-md:left-auto max-md:col-[1/3] max-md:row-[2] max-md:-mt-[110px] max-md:w-[216px] max-md:justify-self-center max-md:[transform:none]">
          <div className="absolute inset-0 isolate overflow-hidden rounded-[50%] border-2 border-[#64448a70] [background:radial-gradient(ellipse_at_28%_16%,#b899f533,transparent_46%),radial-gradient(ellipse_at_80%_90%,#3acac81a,transparent_45%),#0b0918] [box-shadow:inset_-12px_-12px_25px_#000,inset_4px_5px_13px_#b899f577,0_20px_40px_#08061399,0_0_0_9px_#13102070]">
            <img className="absolute top-[17%] left-[17%] h-[66%] w-[66%] animate-companion-logo-turn object-contain group-[.is-ready]:invisible group-[.is-ready]:[animation:none] motion-reduce:[animation:none] [#ai-companion:not(.is-visible)_&]:[animation-play-state:paused]" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="1024" height="1024" loading="lazy" decoding="async" />
            <canvas id="companion-logo-canvas" className="absolute inset-0 h-full w-full opacity-0 group-[.is-ready]:opacity-100" aria-hidden="true" />
            <span className="pointer-events-none absolute inset-0 rounded-[50%] [background:radial-gradient(ellipse_at_29%_14%,#e9dbff1c,transparent_25%)] [box-shadow:inset_0_0_15px_#d2baff0f]" aria-hidden="true" />
          </div>
        </div>

        <div data-reveal="right" data-tilt className={`${card} ${plain} ${padding} col-[4] row-[1] flex items-center justify-center gap-4 max-md:col-[2] max-md:row-[3]`} aria-hidden="true">
          <span className={`aspect-square w-[45px] rounded-[50%] text-(--brand-text) ${orbGradient} [box-shadow:inset_0_1px_3px_#fff8,0_7px_13px_#0004] max-md:w-[38px]`} />
          <span className="h-px w-[33px] bg-[#63596e88] max-md:w-6" />
        </div>

        <article data-reveal="right" data-tilt className={`${card} ${plain} ${padding} col-[4] row-[2] flex flex-col justify-center text-center max-md:col-[2] max-md:row-[4]`}>
          <strong className="text-[clamp(32px,3.8vw,49px)] font-medium tracking-[-2px] text-[#d5caed] max-md:text-[37px]">AI</strong>
          <p className="mt-[11px] text-[7px] leading-[1.6] tracking-[1px] text-[#8f86aa] max-md:mt-2 max-md:text-[6px]">MORE CONTEXT.<br />CLEARER PERSPECTIVE.</p>
          <div className="pointer-events-none absolute inset-[28%_17%] border-x border-[#a891d526]" aria-hidden="true" />
        </article>

        <article data-reveal="left" data-tilt className={`${card} ${plain} ${padding} col-[1] row-[3] flex flex-col items-center justify-center text-center max-md:row-[5]`}>
          <strong className="text-[clamp(30px,3.8vw,49px)] leading-none font-medium tracking-[-2px] text-(--brand-cyan) max-md:text-[40px]">360°</strong>
          <p className="mt-2.5 text-[9px] text-[#9c92af] max-md:text-[8px]">A world of possibilities.</p>
          <div className="mt-[23px] flex pl-[9px] max-md:mt-5" aria-label="Forex, digital assets, and equities">
            <span className={`${token} bg-(--brand-purple-soft) text-(--brand-purple-ink)`}>FX</span>
            <span className={`${token} bg-(--brand-cyan-soft) text-(--brand-cyan-ink)`}>₿</span>
            <span className={`${token} bg-(--brand-primary) text-(--brand-white)`}>EQ</span>
          </div>
        </article>

        <div data-reveal="left" className={`${card} ${plain} col-[1] row-[4] grid place-items-center p-3.5 max-lg:p-[19px] max-md:col-[1/3] max-md:row-[7] max-md:p-3.5 max-[23.1875rem]:p-[15px]`}>
          <a href="#ai-capabilities" className="inline-flex items-center justify-center gap-2 rounded-[30px] bg-(--brand-primary) px-3.5 py-3 text-[clamp(9px,.85vw,11px)] whitespace-nowrap text-(--brand-white) [box-shadow:0_6px_20px_#7543d61f] [transition:box-shadow_.2s] hover:bg-(--brand-primary-hover) hover:[box-shadow:inset_0_1px_0_#d1b4ff88,0_3px_24px_#7c41dd55] max-lg:px-2.5 max-lg:py-[11px] max-md:px-[22px] max-md:py-3 max-md:text-[11px]"><span aria-hidden="true">✦</span> Explore the tools <span aria-hidden="true">↗</span></a>
        </div>

        {features.map(item => (
          <article key={item.title} id={item.id} data-reveal="rise" data-tilt className={`${feature} ${item.place}`}>
            <span className={`${featureIcon} ${item.tone}`} aria-hidden="true">{item.symbol}</span>
            <h3 className={heading}>{item.title}</h3>
            <p className={small}>{item.text}</p>
          </article>
        ))}

        <article data-reveal="right" data-tilt className={`${card} ${plain} col-[4] row-[3/5] flex flex-col justify-between p-[clamp(18px,2.2vw,29px)] max-lg:p-[18px] max-md:col-[2] max-md:row-[6] max-[23.1875rem]:p-[15px]`}>
          <div><h3 className={heading}>Connected thinking.</h3><p className={`mt-[9px] ${small}`}>A world of insights,<br />brought together.</p></div>
          <div className="relative mt-[18px] h-[155px] min-h-[100px] max-md:mt-3 max-md:h-[100px] max-md:min-h-[86px]" aria-hidden="true">
            <span className={`${track} top-[45%] left-[2%] w-[76%] [transform:rotate(-39deg)]`} />
            <span className={`${track} top-[62%] left-[34%] w-[56%] [transform:rotate(-73deg)]`} />
            <span className="absolute top-[5%] right-[-3%] rounded-[20px] border border-[#9e83cf70] px-2.5 py-[7px] text-[6px] tracking-[.7px] text-[#ab9ac9] [transform:rotate(-28deg)] max-lg:p-1.5 max-lg:text-[5px] max-md:top-[-3%]">MARKET CONTEXT</span>
            <span className={`${node} top-[52%] left-[44%] size-[31px] text-(--brand-text) ${orbGradient} max-md:size-6`}>✦</span>
            <span className={`${node} bottom-0 left-[5%] size-[31px] text-[#f7edff] [background:radial-gradient(circle_at_30%_25%,#c29cfc,#7645cf_70%)] max-md:size-6`}>↗</span>
            <span className={`${node} right-0 bottom-[4%] size-3.5 text-[#f7edff] [background:radial-gradient(circle_at_30%_25%,#f4d2aa,#b77855_70%)] max-md:size-[11px]`} />
          </div>
        </article>
      </div>
    </section>
  );
}
