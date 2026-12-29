import { cover, inner, light, primary, round, screen, secondary, soft, text, title } from './shared';

const collage = [
  ['sections/night-earth.webp', 'City lights on the earth at night'],
  ['sections/study-group.webp', 'Three people sharing ideas in front of bookshelves'],
  ['hero-liquidity-art.svg', 'A purple cylinder circled by a teal ring'],
  ['sections/handshake.webp', 'Two people shaking hands'],
  ['hero-vertex-art.svg', 'A row of purple and teal peaks'],
  ['sections/lake-city.webp', 'A city of towers beside a lake'],
];

export default function Welcome() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="cb-welcome-heading">
      <div className={`${inner} grid grid-cols-[1fr_1.25fr] gap-[clamp(20px,4vw,76px)] max-md:grid-cols-1 max-md:grid-rows-[auto_1fr] max-md:gap-5`}>
        <div className="flex flex-col justify-center gap-[clamp(12px,3svh,32px)]">
          <h2 className="text-[clamp(34px,min(5vw,9.6svh),92px)] leading-[1.02] font-medium tracking-[-.05em]" id="cb-welcome-heading">Your name.<br /><span className={soft}>Their next market.</span></h2>
          <p className="max-w-[26ch] font-[Georgia,serif] text-[clamp(18px,min(1.8vw,3.6svh),32px)] leading-[1.35] text-[#65506f] italic">Every brokerage begins with someone deciding to try.</p>
          <p className={`${text} max-w-[480px]`}>Start a crypto brokerage with the questions you have now. We will help you work out what comes first.</p>
          <div className="flex flex-wrap gap-3"><a className={primary} href="/contact">Let’s talk</a><a className={secondary} href="/company/about-us">Meet Aynzenix</a></div>
        </div>
        <div className="grid grid-cols-3 grid-rows-2 gap-[clamp(6px,.8vw,14px)]">
          {collage.map(([src, alt]) => <figure key={src} className={`relative min-w-0 overflow-hidden bg-(--brand-purple-soft) ${round}`}><img className={cover} src={`/images/${src}`} alt={alt} loading="lazy" /></figure>)}
        </div>
      </div>
    </section>
  );
}
