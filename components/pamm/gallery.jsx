import { actions, arrow, heading, primary, wrap } from './shared';

// The five tiles fan out differently: outer pair, inner pair and the raised centre one.
const item = 'relative min-w-0 overflow-hidden rounded-[18px] [transition:transform_.3s] after:absolute after:inset-0 after:bg-[linear-gradient(transparent_35%,#09070be6)] after:content-[\'\'] motion-reduce:[transition:none]';
const outer = `${item} h-[clamp(200px,31vh,290px)] [transform:perspective(900px)_rotateY(15deg)] max-[33.8125rem]:h-[200px] max-[33.8125rem]:[transform:none] [&:hover]:[transform:translateY(-8px)]`;
const inner = `${item} h-[clamp(220px,34vh,320px)] [transform:perspective(900px)_rotateY(-15deg)] max-[33.8125rem]:h-[200px] [&:hover]:[transform:translateY(-8px)] max-[33.8125rem]:[transform:none]!`;
const centre = `${item} h-[clamp(240px,37vh,350px)] [transform:translateY(12px)] max-[33.8125rem]:col-span-full max-[33.8125rem]:h-[240px] max-[33.8125rem]:[transform:none]`;

const items = [
  ['vortex-institutional.jpg', 'Institutional brokerage architecture', 400, 'Broker infrastructure', outer],
  ['platform-accounts.svg', 'Account management interface', 400, 'Account management', inner],
  ['platform-chart.svg', 'Performance chart interface', 500, 'Performance in perspective', centre],
  ['vortex-terminal.jpg', 'Trading workspace', 400, 'Manager workspace', inner],
  ['vortex-city.jpg', 'Connected global financial district', 400, 'A connected ecosystem', outer],
];

export default function Gallery() {
  return (
    <section className="overflow-hidden bg-[#130f0d]" aria-labelledby="pamm-gallery-heading">
      <div className={wrap}>
        <div className="mb-7 flex items-center justify-between gap-[35px] max-[50.0625rem]:gap-5 max-[33.8125rem]:flex-col max-[33.8125rem]:items-start">
          <p className="max-w-[190px] text-[12px] leading-[1.7] text-[#aaa7b7]">Individual tools.<br />One connected ecosystem.<br />Built around your brokerage.</p>
          <h2 id="pamm-gallery-heading" className={`${heading} scroll-mt-[125px] text-[clamp(42px,6.5vw,90px)] font-bold! tracking-[-4px]! max-[50.0625rem]:tracking-[-2px]! max-[33.8125rem]:text-[48px] max-[33.8125rem]:tracking-[-1px]!`}>YOUR EDGE.</h2>
        </div>
        <div className="grid grid-cols-[1fr_1fr_1.35fr_1fr_1fr] items-center gap-[17px] max-[50.0625rem]:gap-2.5 max-[33.8125rem]:grid-cols-[repeat(2,1fr)] max-[33.8125rem]:gap-[15px]">
          {items.map(([image, alt, width, caption, classes]) => (
            <div key={image} className={classes}>
              <img className="h-full w-full object-cover" src={`/images/${image}`} alt={alt} loading="lazy" width={width} height="600" />
              <span className="absolute right-3 bottom-[22px] left-4 z-1 text-[13px]">{caption}</span>
            </div>
          ))}
        </div>
        <div className={`${actions} mt-[38px] justify-center max-[33.8125rem]:mt-6`}>
          <a className={primary} href="/contact">Build your PAMM experience {arrow}</a>
        </div>
      </div>
    </section>
  );
}
