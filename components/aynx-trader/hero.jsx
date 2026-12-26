import { focus, focusWhite } from './styles';
import Ticker from './ticker';

// Hero: curved 3D card carousel. To change a card, edit its entry. Any number of cards (5+) works.
const cards = [
  { pos: -2, title: 'Multi-timeframe charts', tag: 'Charting', glow: '#7543d6', image: 'vortex-markets.jpg', alt: 'Candlestick chart with moving averages.', loading: 'lazy' },
  { pos: -1, title: 'Performance at a glance', tag: 'Analytics', glow: '#3acac8', image: 'vortex-analytics.jpg', alt: 'Analytics dashboard on a laptop.', fetchPriority: 'high' },
  { pos: 0, title: 'One-click trading', tag: 'Platform', glow: '#8f5cf0', image: 'vortex-terminal.jpg', alt: 'Trading workspace across laptop, phone and watch.', fetchPriority: 'high' },
  { pos: 1, title: 'Five asset classes', tag: 'Markets', glow: '#dc7d9e', image: 'vortex-assets.jpg', alt: 'Digital asset coins on a dark surface.', fetchPriority: 'high' },
  { pos: 2, title: 'Built for brokerages', tag: 'Brokers', glow: '#4f6bdc', image: 'vortex-institutional.jpg', alt: 'Glass towers in a financial district.', loading: 'lazy' },
  { pos: 3, title: 'Trade from anywhere', tag: 'Mobile', glow: '#3acac8', image: 'learning-workspace.jpg', alt: 'Two colleagues reviewing the platform.', loading: 'lazy' },
  { pos: -3, title: 'Your brand, everywhere', tag: 'Branding', glow: '#b899f5', image: 'financial-workspace.jpg', alt: 'A bright, open office workspace.', loading: 'lazy' },
];

// src/aynx-trader.js moves cards by changing data-pos, and sets --px/--py on the hero for the parallax.
const card = [
  'at-hc-card group/card absolute top-1/2 left-1/2 z-1 h-(--h) w-(--w) overflow-hidden rounded-[26px] bg-[#1a1b28] opacity-0 pointer-events-none',
  '[box-shadow:0_40px_70px_-30px_#000c] [transform-style:preserve-3d] [transform:translate(-50%,-60%)_scale(.5)] will-change-transform',
  '[-webkit-box-reflect:below_6px_linear-gradient(transparent_86%,#ffffff14)] max-md:[-webkit-box-reflect:unset] max-md:rounded-[20px]',
  '[transition:transform_.85s_cubic-bezier(.65,0,.35,1),opacity_.6s,filter_.6s] motion-reduce:[transition:none]',
  'animate-trader-card-in motion-safe:[animation-delay:.25s] motion-reduce:animate-none',
  "after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_45%,#0b0c14d9_100%)] after:content-['']",
  'data-[pos=0]:z-5 data-[pos=0]:pointer-events-auto data-[pos=0]:opacity-100 data-[pos=0]:[transform:translate(-50%,-49%)]',
  'data-[pos=0]:[box-shadow:0_40px_80px_-30px_#000d,0_0_0_1px_#ffffff1f]',
  'data-[pos=-1]:z-4 data-[pos=-1]:pointer-events-auto data-[pos=-1]:opacity-100 data-[pos=-1]:[filter:brightness(.82)] data-[pos=-1]:[animation-delay:.38s]!',
  'data-[pos=-1]:[transform:translate(calc(-50%_-_var(--x1)),-56%)_rotateY(-24deg)_scale(.8)]',
  'data-[pos=1]:z-4 data-[pos=1]:pointer-events-auto data-[pos=1]:opacity-100 data-[pos=1]:[filter:brightness(.82)] data-[pos=1]:[animation-delay:.38s]!',
  'data-[pos=1]:[transform:translate(calc(-50%_+_var(--x1)),-56%)_rotateY(24deg)_scale(.8)]',
  'data-[pos=-2]:z-3 data-[pos=-2]:pointer-events-auto data-[pos=-2]:opacity-100 data-[pos=-2]:[filter:brightness(.68)] data-[pos=-2]:[animation-delay:.5s]!',
  'data-[pos=-2]:[transform:translate(calc(-50%_-_var(--x2)),-60%)_rotateY(-32deg)_scale(.68)]',
  'data-[pos=2]:z-3 data-[pos=2]:pointer-events-auto data-[pos=2]:opacity-100 data-[pos=2]:[filter:brightness(.68)] data-[pos=2]:[animation-delay:.5s]!',
  'data-[pos=2]:[transform:translate(calc(-50%_+_var(--x2)),-60%)_rotateY(32deg)_scale(.68)]',
  'max-md:data-[pos=-2]:pointer-events-none max-md:data-[pos=-2]:opacity-0 max-md:data-[pos=2]:pointer-events-none max-md:data-[pos=2]:opacity-0',
  'data-[pos=-3]:[transform:translate(calc(-50%_-_var(--x3)),-62%)_rotateY(-38deg)_scale(.56)]',
  'data-[pos=3]:[transform:translate(calc(-50%_+_var(--x3)),-62%)_rotateY(38deg)_scale(.56)]',
].join(' ');

const hit = 'at-hc-hit absolute inset-0 z-3 w-full cursor-pointer group-data-[pos=0]/card:cursor-default focus-visible:rounded-[26px] focus-visible:outline-3 focus-visible:outline-solid focus-visible:-outline-offset-6 focus-visible:outline-white';

const image = 'h-full w-full object-cover [transition:transform_1.2s_cubic-bezier(.2,.7,.2,1)] motion-reduce:[transition:none] group-data-[pos=0]/card:group-[:hover]/card:[transform:scale(1.05)]';

const tag = [
  'absolute top-[18px] left-[18px] z-2 rounded-[999px] bg-[#ffffff2e] px-[14px] py-[7px] text-[13px] text-white',
  'opacity-0 [transform:translateY(-6px)] [transition:opacity_.5s_.25s,transform_.5s_.25s] motion-reduce:[transition:none]',
  'group-data-[pos=0]/card:opacity-100 group-data-[pos=0]/card:[transform:none] max-md:top-[14px] max-md:left-[14px] max-md:text-[12px]',
].join(' ');

const cardTitle = [
  'absolute right-[22px] bottom-[24px] left-[22px] z-2 text-[17px] leading-[1.2] font-normal tracking-[.02em] text-white uppercase',
  '[transition:font-size_.6s,letter-spacing_.6s] motion-reduce:[transition:none]',
  'group-data-[pos=0]/card:text-[clamp(20px,1.6vw,26px)] group-data-[pos=0]/card:tracking-[-.01em] group-data-[pos=0]/card:normal-case',
  'max-md:right-[16px] max-md:bottom-[18px] max-md:left-[16px] max-md:text-[13px] max-md:group-data-[pos=0]/card:text-[19px]',
].join(' ');

const control = [
  'at-hc-btn grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-[50%] border border-[#ffffff38] bg-[#ffffff0d] text-white',
  '[transition:background_.25s,color_.25s,transform_.2s] [&:hover]:bg-white [&:hover]:text-[#0b0c14] active:[transform:scale(.94)]',
  focusWhite,
].join(' ');

const title = [
  '[justify-self:end] overflow-hidden pt-[.04em] pb-[.08em] whitespace-nowrap text-white',
  "[font-family:'Arial_Black','Helvetica_Neue',Arial,sans-serif] text-[clamp(44px,6.2vw,118px)] leading-[.9] font-black tracking-[-.035em]",
  '[translate:calc(var(--px)*-16px)_calc(var(--py)*-8px)] [transition:translate_.8s_cubic-bezier(.2,.7,.2,1)]',
  'max-[68.8125rem]:-order-1 max-[68.8125rem]:[justify-self:start] max-[68.8125rem]:text-[clamp(44px,9vw,96px)] max-md:text-[clamp(36px,11vw,72px)]',
].join(' ');

const word = 'inline-block bg-[linear-gradient(180deg,#ffffff_30%,#c9b4f0_100%)] bg-clip-text text-transparent animate-trader-word-in motion-reduce:animate-none';

const stage = [
  'at-hc-stage relative min-h-[calc(var(--h)_+_8px)] flex-1 [perspective:1500px] touch-pan-y',
  '[--w:clamp(200px,min(21vw,calc((100svh_-_392px)_/_1.28)),390px)] [--h:calc(var(--w)*1.28)]',
  '[--x1:calc(var(--w)*1.08)] [--x2:calc(var(--w)*2.05)] [--x3:calc(var(--w)*2.8)]',
  'max-[68.8125rem]:[--w:clamp(200px,min(34vw,calc((100svh_-_490px)_/_1.28)),360px)]',
  'max-md:[--w:min(70vw,330px)] max-md:[--x1:calc(var(--w)*.78)] max-md:[--x2:calc(var(--w)*1.4)]',
  '[translate:calc(var(--px)*14px)_calc(var(--py)*8px)] [perspective-origin:calc(50%_-_var(--px)*40%)_calc(50%_-_var(--py)*30%)]',
  '[transition:translate_.9s_cubic-bezier(.2,.7,.2,1),perspective-origin_.9s_cubic-bezier(.2,.7,.2,1)]',
  '[@media(hover:none)]:[translate:none] motion-reduce:[translate:none] motion-reduce:[transition:none]',
].join(' ');

const glow = [
  'at-hc-glow pointer-events-none absolute top-[46%] left-1/2 -z-1 h-[72%] w-[min(56vw,820px)] rounded-[50%] bg-[#7543d6] opacity-42 [filter:blur(90px)]',
  '[transform:translate(-50%,-50%)] [translate:calc(var(--px)*40px)_calc(var(--py)*24px)]',
  '[transition:background-color_1.1s_ease,translate_1s_cubic-bezier(.2,.7,.2,1)] animate-trader-glow',
  '[@media(hover:none)]:[translate:none] motion-reduce:[translate:none] motion-reduce:[transition:none] motion-reduce:animate-none',
  'max-md:h-[60%] max-md:w-[90vw] max-md:[filter:blur(60px)]',
].join(' ');

const chevron = d => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function Hero() {
  return (
    <section
      className={[
        'at-hero relative isolate flex min-h-[calc(100svh_-_110px)] flex-col overflow-hidden bg-[#0b0c14] text-[#f3f0fa] [--px:0] [--py:0]',
        'px-[clamp(20px,3.5vw,64px)] pt-[clamp(14px,2.4vh,36px)] pb-[clamp(14px,2vh,24px)]',
        'max-md:min-h-0 max-md:px-[18px] max-md:pt-[22px] max-md:pb-[20px]',
        "before:pointer-events-none before:absolute before:inset-0 before:-z-2 before:content-['']",
        'before:[background:radial-gradient(ellipse_70%_55%_at_50%_100%,#7543d61f,transparent_70%),radial-gradient(#ffffff0d_1px,transparent_1.2px)_0_0/28px_28px]',
        'before:[mask-image:linear-gradient(180deg,transparent,#000_35%,#000_75%,transparent)]',
      ].join(' ')}
      aria-labelledby="trader-heading"
    >
      <div className="grid grid-cols-[minmax(260px,380px)_1fr] [align-items:start] gap-[clamp(20px,3vw,48px)] max-[68.8125rem]:grid-cols-[1fr]">
        <div className="max-[68.8125rem]:max-w-[520px]">
          <p className="text-[15px] leading-[1.6] text-[#c9c2d8] italic animate-trader-fade-up [animation-delay:.35s]! motion-reduce:animate-none max-md:text-[14px]">A multi-asset trading platform with fast charts, live watchlists and one-click trading, carrying your brand on desktop, web and mobile.</p>
          <div className="mt-[16px] flex flex-wrap items-center gap-x-[18px] gap-y-[12px] animate-trader-fade-up [animation-delay:.5s]! motion-reduce:animate-none">
            <a className={`rounded-[999px] bg-[#f3f0fa] px-[20px] py-[12px] text-[14px] font-semibold text-[#0b0c14] [transition:background_.25s] [&:hover]:bg-(--brand-violet) ${focus}`} href="/contact">Book a demo</a>
            <a className={`text-[14px] text-[#e6dff3] underline underline-offset-4 ${focus}`} href="#at-tools-heading">Explore the platform</a>
          </div>
        </div>
        <h1 id="trader-heading" className={title}><span className={word}>AYNX</span> <span className={`${word} [animation-delay:.12s]!`}>TRADER</span></h1>
      </div>

      <div className="group/hc relative isolate mt-[clamp(0px,1vh,20px)] flex min-h-0 flex-1 flex-col" id="at-hc" aria-roledescription="carousel" aria-label="AynX Trader highlights">
        <div className={glow} aria-hidden="true" />
        <ul className={stage}>
          {cards.map((item, i) => (
            <li key={item.title} className={card} data-pos={item.pos} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${cards.length}: ${item.title}`} style={{ '--glow': item.glow }}>
              <button type="button" className={hit} aria-label={`Show ${item.title}`} />
              <img className={image} src={`/images/${item.image}`} alt={item.alt} width="720" height="480" loading={item.loading} fetchPriority={item.fetchPriority} decoding="async" />
              <span className={tag}>{item.tag}</span>
              <h2 className={cardTitle}>{item.title}</h2>
            </li>
          ))}
        </ul>
        <div className="mt-[4px] flex items-center justify-center gap-[16px] animate-trader-fade-up motion-safe:[animation-delay:.8s] motion-reduce:animate-none">
          <button type="button" className={control} data-dir="-1" aria-label="Previous card">{chevron('M15 5l-7 7 7 7')}</button>
          <span className="at-hc-count inline-flex min-w-0 items-center gap-[12px] text-center text-[14px] text-[#8d86a0] tabular-nums" aria-live="polite">
            <b className="font-semibold text-white">03</b>
            <span className="at-hc-progress relative h-[2px] w-[72px] overflow-hidden rounded-[2px] bg-[#ffffff26] max-md:w-[48px] motion-reduce:hidden" aria-hidden="true">
              <i className="absolute inset-0 origin-left bg-white [transform:scaleX(0)] animate-trader-progress group-[.is-paused]/hc:[animation-play-state:paused] group-[.is-static]/hc:animate-none group-[.is-static]/hc:opacity-50 group-[.is-static]/hc:[transform:scaleX(1)]" />
            </span>
            <span className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip:rect(0_0_0_0)]"> of </span>07
          </span>
          <button type="button" className={control} data-dir="1" aria-label="Next card">{chevron('M9 5l7 7-7 7')}</button>
        </div>
      </div>

      <Ticker />
    </section>
  );
}
