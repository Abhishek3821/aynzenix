const column = 'grid min-w-0 grid-rows-[1fr_1fr] gap-[clamp(14px,1.4vw,24px)] max-lg:gap-[15px] max-md:grid-cols-[1fr_1fr] max-md:grid-rows-[auto] max-md:gap-3 max-[23.1875rem]:grid-cols-[1fr]';
const point = 'text-[clamp(22px,2vw,34px)] leading-[1.12] font-medium tracking-[-.035em] text-balance';
const pointText = 'mt-2.5 text-[clamp(14px,1.05vw,17px)] leading-[1.55]';
const lightCard = 'w-full rounded-[14px] border border-(--brand-border) bg-(--brand-paper) p-6 text-(--brand-ink) max-lg:p-[17px]';
const labelRow = 'flex items-center justify-between gap-2.5';
const labelTitle = 'text-[11px] font-semibold max-md:text-[9px]';
const labelTag = 'text-[6px] tracking-[.7px] text-[#8f998a] max-md:text-[5px]';
const marketRow = 'mt-3 flex items-center gap-[7px] border-t border-(--brand-border) pt-[15px] max-md:gap-1';
const marketValue = 'text-[13px] font-semibold text-(--brand-ink) max-md:text-[12px]';
const marketNote = 'text-[5px] text-(--brand-muted) max-lg:hidden';
const marketSpark = { className: 'ml-auto w-[42px] max-md:w-[30px]', width: 56, height: 23, viewBox: '0 0 56 23', fill: 'none', 'aria-hidden': true };
const pulseLine = 'M0 77 14 70 24 75 38 57 49 65 60 20 70 64 81 50 92 61 104 36 114 43 126 13 136 48 148 43 162 53 174 36 186 42 198 26 211 34 224 14 237 21 250 4';
const stop = '[stop-color:var(--brand-primary)]';
const arrow = <path d="M6 18 18 6M6 6h12v12" />;

const assets = [
  { name: 'Global stocks', share: '40%', tone: 'bg-(--brand-violet)' },
  { name: 'Forex', share: '25%', tone: 'bg-(--brand-cyan)' },
  { name: 'Commodities', share: '20%', tone: 'bg-(--brand-violet)' },
  { name: 'Digital assets', share: '15%', tone: 'bg-(--brand-cyan)' },
];

export default function CourseSection() {
  return (
    <section id="financial-future" aria-labelledby="course-heading" className="relative z-2 overflow-hidden px-[clamp(16px,1.5vw,28px)] pt-[65px] pb-[30px] text-(--brand-text) [background:radial-gradient(ellipse_at_15%_100%,#7543d61f,transparent_60%),linear-gradient(var(--brand-background),#181726)] max-lg:px-[18px] max-lg:pt-[50px] max-lg:pb-6 max-md:px-3.5 max-md:pt-[46px] max-md:pb-[23px] max-[23.1875rem]:px-4">
      <div data-reveal="rise" className="mx-auto max-w-[1600px] text-center">
        <p className="mb-[22px] text-[13px] font-medium tracking-[.12em] text-(--brand-violet) max-md:mb-[19px]">HOW WE WORK AT AYNZENIX</p>
        <h2 id="course-heading" className="mx-auto max-w-[17em] text-[clamp(38px,4.6vw,78px)] leading-[1.06] font-semibold tracking-[-.045em] text-balance max-lg:text-[52px] max-md:text-[clamp(32px,7.7vw,52px)]">Brokerage technology provider <span className="text-[#d3c2ef]">for every stage</span></h2>
        <p className="mx-auto mt-6 max-w-[630px] text-[clamp(16px,1.15vw,19px)] leading-[1.6] text-pretty text-(--brand-muted-dark) max-md:mt-[21px]">We shape end to end brokerage technology solutions and aim to be your turnkey brokerage technology partner.</p>
      </div>

      <div className="mx-auto mt-12 grid min-h-[clamp(620px,74svh,800px)] w-full grid-cols-[minmax(0,.95fr)_minmax(0,1.2fr)_minmax(0,.95fr)] items-stretch gap-[clamp(14px,1.4vw,24px)] max-lg:mt-[43px] max-lg:min-h-[570px] max-lg:gap-[15px] max-md:mt-[35px] max-md:min-h-0 max-md:grid-cols-[1fr] max-md:gap-[15px]">
        <div className={`${column} max-md:row-[1]`}>
          <article data-reveal="left" data-tilt className="relative flex flex-col rounded-[15px] border border-[#b899f521] bg-(--brand-surface) p-[27px] max-lg:p-[21px] max-md:px-[17px] max-md:py-5 max-[23.1875rem]:p-[25px]">
            <svg className="text-(--brand-violet)" width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 44V32h10v12M21 44V22h10v22M34 44V10h10v34M4 44h44" /></svg>
            <div className="mt-auto pt-8">
              <h3 className={point}>Room to grow</h3>
              <p className={`${pointText} text-(--brand-muted-dark)`}>Explore FX, equities, crypto and beyond.</p>
            </div>
          </article>

          <article data-reveal="left" data-tilt aria-label="Illustrative portfolio overview" className={`relative ${lightCard} justify-self-stretch [box-shadow:0_8px_15px_#0000000a] max-md:self-stretch max-md:px-[15px] max-md:py-[19px]`}>
            <div className={labelRow}><h3 className={labelTitle}>Portfolio overview</h3><span className={labelTag}>DEMO</span></div>
            <div className="relative mt-[15px] flex flex-col rounded-lg px-3.5 py-3 [background:linear-gradient(110deg,var(--brand-primary),#8052c9)] max-md:px-2.5">
              <span className="text-[8px] text-[#ede4ff]">Sample balance</span>
              <strong className="mt-1 text-[22px] font-medium tracking-[-.7px] text-(--brand-white)">$34,852</strong>
              <svg className="absolute top-[23px] right-[13px] text-[#ede4ff] max-md:hidden" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{arrow}</svg>
            </div>
            <p className="mt-[15px] text-[6px] tracking-[.8px] text-(--brand-muted)">SAMPLE SPLIT</p>
            <ul className="mt-[13px] flex list-none flex-col gap-[11px] p-0 max-md:gap-[15px]">
              {assets.map(asset => (
                <li key={asset.name} className="flex items-center gap-[7px] text-[8px] text-(--brand-ink) max-md:text-[7px]">
                  <span className={`size-1.5 shrink-0 rounded-[50%] ${asset.tone}`} /><span>{asset.name}</span><span className="ml-auto text-(--brand-ink)">{asset.share}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <figure data-reveal="deep" className="relative min-w-0 overflow-hidden rounded-2xl bg-[#343c35] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(transparent_55%,#0b0c14c9)] max-md:row-[2] max-md:min-h-[380px]">
          <img data-pan className="absolute inset-0 h-full w-full object-cover object-[54%_center] max-md:object-center" src="/images/project-team.jpg" alt="A team sharing ideas and reviewing work together around a laptop." width="1200" height="720" loading="lazy" decoding="async" />
          <figcaption className="absolute right-6 bottom-[26px] left-6 z-1 flex items-center gap-[13px] text-[#dce3d9]">
            <span className="grid h-[47px] w-[47px] shrink-0 place-items-center rounded-[50%] bg-(--brand-surface) text-(--brand-text)" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{arrow}</svg></span>
            <div><h3 className={`${point} text-white`}>Parts that cooperate</h3><p className={pointText}>Charts, insight and learning stay linked.</p></div>
          </figcaption>
        </figure>

        <div className={`${column} max-md:row-[3]`}>
          <article data-reveal="right" data-tilt aria-label="Illustrative market performance chart" className={`relative ${lightCard} flex flex-col self-stretch max-md:h-full max-md:px-[15px] max-md:py-5`}>
            <div className={labelRow}><h3 className={labelTitle}>Market pulse</h3><span className={labelTag}>DEMO</span></div>
            <p className="mt-[7px] flex items-center gap-1 text-[5px] tracking-[.4px] text-(--brand-muted)"><span className="size-1 rounded-[50%] bg-(--brand-cyan-ink)" /> ILLUSTRATIVE OVERVIEW</p>
            <div className={marketRow}><strong className={marketValue}>+3.50%</strong><span className={marketNote}>Sample movement</span><svg {...marketSpark}><path className="stroke-(--brand-cyan-ink)" d="M1 16C7 18 8 4 14 6s6 15 12 11S31 2 37 5s7 12 18-4" strokeWidth="1.5" /></svg></div>
            <div className={marketRow}><strong className={marketValue}>$62,462</strong><span className={marketNote}>Sample value</span><svg {...marketSpark}><path className="stroke-(--brand-cyan-ink)" d="M1 17 8 15 13 19 20 6 27 13 34 8 40 13 47 4 55 7" strokeWidth="1.5" /></svg></div>
            <svg className="mt-[15px] block h-[90px] w-full grow max-md:h-[95px]" viewBox="0 0 250 96" fill="none" aria-hidden="true">
              <defs><linearGradient id="course-pulse-fill" x1="0" y1="0" x2="0" y2="1"><stop className={stop} stopOpacity=".25" /><stop className={stop} offset="1" stopOpacity="0" /></linearGradient></defs>
              <path d={`${pulseLine}V96H0Z`} fill="url(#course-pulse-fill)" />
              <path className="stroke-(--brand-primary)" d={pulseLine} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </article>

          <article data-reveal="right" data-tilt className="relative flex flex-col justify-between gap-[35px] rounded-[15px] p-[29px] text-(--brand-ink) [background:linear-gradient(135deg,#ede4ff,#e6dcf7)] max-lg:p-[21px] max-md:min-h-[275px] max-md:gap-6 max-md:px-[17px] max-md:py-[22px] max-[23.1875rem]:min-h-[255px] max-[23.1875rem]:p-[26px]">
            <svg className="h-[54px] w-[45px] text-(--brand-primary) max-md:h-[43px] max-md:w-[35px]" width="57" height="70" viewBox="0 0 57 70" fill="currentColor" aria-hidden="true"><rect x="0" y="0" width="12" height="30" rx="6" /><rect x="0" y="34" width="12" height="31" rx="6" /><rect x="22" y="17" width="12" height="30" rx="6" /><rect x="43" y="0" width="12" height="30" rx="6" /><rect x="43" y="34" width="12" height="31" rx="6" /></svg>
            <div>
              <h3 className={point}>For newcomers</h3>
              <p className={`${pointText} text-(--brand-purple-ink)`}>Ask us about all in one brokerage software for new brokers.</p>
            </div>
          </article>
        </div>
      </div>
      <p className="mx-auto mt-[18px] text-right text-[13px] text-(--brand-muted-dark)">Portfolio figures and charts are illustrative demo data.</p>
    </section>
  );
}
