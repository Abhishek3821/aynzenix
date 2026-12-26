const button = 'inline-flex min-h-[43px] items-center justify-center gap-[22px] rounded-[30px] border px-5 py-[13px] text-[11px] leading-normal transition-colors duration-200 motion-reduce:transition-none max-md:min-h-10 max-md:gap-[15px] max-md:px-[17px] max-md:py-3 max-md:text-[10px]';
const eyebrow = 'block text-[8px] leading-[1.7] tracking-[1.5px] text-(--brand-purple-ink) max-md:text-[7px] max-md:tracking-[1.1px]';

const circles = [
  ['/#broker-platform', '/images/platform-accounts.svg', 'Account workspace preview.', 1280, 660, 'Accounts'],
  ['/products/aynx-connect', '/images/hero-connect-art.svg', 'Connection hub illustration.', 1200, 1000, 'Connections'],
  ['/#global-markets', '/images/vortex-markets.jpg', 'Market chart.', 720, 480, 'Perspective'],
];
const figure = 'relative min-h-0 overflow-hidden rounded-[22px] bg-(--brand-purple-soft) max-md:rounded-[17px]';

export default function Hero() {
  return (
    <section aria-labelledby="core-heading" className="relative isolate grid min-h-(--hc-h) min-w-0 grid-cols-[1fr_1.1fr] gap-8 overflow-hidden rounded-[22px] bg-(--brand-white) p-[25px] text-(--brand-ink) [--hc-h:max(670px,calc(100svh-92px))] [@media(max-height:700px)_and_(min-width:768px)]:[--hc-h:720px] md:max-[68.8125rem]:gap-[22px] md:max-[68.8125rem]:p-5 max-md:grid-cols-[1fr] max-md:gap-[27px] max-md:rounded-[18px] max-md:px-[17px] max-md:py-[22px] max-md:[--hc-h:740px]">
      <div className="flex min-w-0 flex-col items-start">
        <span className={eyebrow}>AYNX CORE / BROKERAGE OPERATIONS</span>
        <h1 id="core-heading" className="mt-[25px] text-[clamp(46px,5.2vw,88px)] leading-[.99] font-[750] tracking-[-.055em] md:max-[68.8125rem]:text-[53px] max-md:mt-[17px] max-md:text-[clamp(50px,12vw,74px)]">
          Run smarter.<br /><span className="text-(--brand-purple-ink)">Think bigger.</span>
        </h1>
        <p className="mt-6 max-w-[420px] text-[13px] leading-[1.75] text-(--brand-muted) md:max-[68.8125rem]:text-[12px] max-md:mt-5 max-md:max-w-[450px] max-md:text-[12px]">From accounts to the wider picture. Bring your brokerage operations into a workspace designed to connect the details.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className={`${button} border-transparent bg-(--brand-primary) text-(--brand-white) hover:bg-(--brand-primary-hover)`} href="/contact">Our approach</a>
          <a className={`${button} border-(--brand-border) hover:border-(--brand-violet) hover:bg-[#b899f514]`} href="/documentation">Explore AynX Core</a>
        </div>

        <div className="mt-8 grid w-full max-w-[560px] grid-cols-4 gap-3.5 md:max-[68.8125rem]:gap-[9px] max-md:mt-[26px] max-md:gap-[9px]">
          {circles.map(([href, src, alt, width, height, label]) => (
            <a key={label} href={href}>
              <img className="aspect-square w-full rounded-full object-cover" src={src} alt={alt} width={width} height={height} />
              <span className="mt-2 block text-center text-[8px] leading-normal text-(--brand-muted) max-md:text-[7px]">{label}</span>
            </a>
          ))}
          <a className="flex aspect-square flex-col items-center justify-center gap-1.5 self-start rounded-full bg-(--brand-primary) text-white" href="/documentation">
            <span className="block text-center text-[8px] leading-normal max-md:text-[7px]">Explore<br />the ecosystem</span>
            <span aria-hidden="true" className="block text-center text-[20px] leading-normal">↗</span>
          </a>
        </div>

        <div className="mt-auto grid w-full grid-cols-[1fr_1.25fr] gap-[13px] pt-[30px] md:max-[68.8125rem]:gap-[9px] max-md:gap-2.5 max-md:pt-[25px]">
          <a className="relative min-h-[145px] overflow-hidden rounded-[15px] bg-(--brand-surface)" href="/products/aynx-trader">
            <img className="h-full w-full object-cover opacity-70" src="/images/vortex-terminal.jpg" alt="Multi-device trading setup." width="720" height="480" loading="lazy" />
            <span className="absolute right-2.5 bottom-[15px] left-[15px] text-[7px] tracking-[.7px] text-(--brand-text)">YOUR NEXT WORKSPACE ↗</span>
          </a>
          <div className="rounded-[15px] bg-(--brand-purple-soft) px-[17px] py-5 md:max-[68.8125rem]:px-3 md:max-[68.8125rem]:py-4 max-md:px-3.5 max-md:py-[19px]">
            <span className={eyebrow}>THE AYNZENIX APPROACH</span>
            <h2 className="mt-[18px] text-[21px] leading-[1.1] font-medium tracking-[-.03em] md:max-[68.8125rem]:text-[18px]">The details,<br />brought together.</h2>
            <p className="mt-3 text-[10px] leading-[1.6] text-(--brand-muted)">Room for your ideas. A clearer view of your business.</p>
          </div>
        </div>
      </div>

      <div className="grid min-h-[650px] min-w-0 grid-cols-2 grid-rows-[2fr_1fr] gap-[15px] max-md:min-h-[520px] max-md:gap-3">
        <figure className={`${figure} col-span-full`}>
          <img className="h-full w-full object-cover" src="/images/vortex-analytics.jpg" alt="An analytics dashboard on a laptop in a bright workspace." width="720" height="480" fetchPriority="high" />
          <figcaption className="absolute top-[18px] left-[18px] rounded-[30px] bg-[#ffffffe6] px-[13px] py-[9px] text-[7px] tracking-[1px]">THE BIGGER PICTURE, IN VIEW.</figcaption>
        </figure>
        <figure className={figure}><img className="h-full w-full object-cover" src="/images/platform-accounts.svg" alt="Illustrative account management interface." width="1280" height="660" /></figure>
        <figure className={figure}><img className="h-full w-full object-cover" src="/images/project-team.jpg" alt="A team collaborating around a laptop." width="1200" height="720" /></figure>
      </div>
    </section>
  );
}
