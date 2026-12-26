import { button, eyebrow, hero, overlay, page, still } from './styles';

const links = [
  ['/products/aynx-trader', '/images/platform-overview.svg', 'Trading workspace.', 1280, 660, 'The platform'],
  ['/products/aynx-core', '/images/platform-accounts.svg', 'Account management workspace.', 1280, 660, 'The operations'],
  ['/turnkey/liquidity-provider', '/images/hero-liquidity-art.svg', 'Connected liquidity hub concept.', 1200, 1000, 'The ecosystem'],
];

export default function ConnectHero() {
  return (
    <main className={page}>
      <section aria-labelledby="connect-heading" className={`${hero} bg-(--brand-paper) text-(--brand-ink)`}>
        <div className={`relative h-[calc(var(--hc-h)*.74)] min-h-[480px] overflow-hidden rounded-[22px] bg-(--brand-surface) text-white ${overlay} after:[background:linear-gradient(110deg,#261634b8,#16142d30_60%,#0b0c1477)] max-md:h-[540px] max-md:min-h-0 max-md:rounded-[18px]`}>
          <img className="absolute inset-0 h-full w-full object-cover object-[center_55%] saturate-[.6]" src="/images/vortex-city.jpg" alt="A city of connected financial institutions at dusk." width="720" height="480" fetchPriority="high" />
          <div className="absolute top-[30px] right-7 left-[35px] z-1 max-md:top-[25px] max-md:right-5 max-md:left-[23px]">
            <span className={`${eyebrow} text-[#ddd0ed]`}>AYNX CONNECT</span>
            <h1 id="connect-heading" className="mt-[15px] [font-family:Georgia,serif] text-[clamp(41px,4.7vw,82px)] leading-[1.05] font-normal tracking-[-.05em] max-md:mt-3.5 max-md:text-[clamp(39px,9vw,57px)]">Technology that<br /><em className="font-normal text-[#e3cef9]">connects possibility.</em></h1>
          </div>
          <p className="absolute top-[52%] right-10 z-1 w-1/4 max-w-[310px] text-[12px] leading-[1.7] text-[#d8cfe2] max-md:top-[53%] max-md:right-[23px] max-md:left-[23px] max-md:w-auto max-md:max-w-[340px]">Bring your platforms, operations, and ideas together. Integrations considered around the way your business works.</p>
          <a className={`${button} absolute right-10 bottom-[35px] z-1 border-transparent bg-white text-(--brand-ink) hover:bg-(--brand-purple-soft) max-md:right-auto max-md:bottom-[75px] max-md:left-[23px]`} href="/contact">Explore the connections <span aria-hidden="true">↗</span></a>
        </div>
        <div className="relative grid grid-cols-[1.7fr_1fr] [align-items:end] gap-[30px] pr-2 pb-2.5 max-md:grid-cols-[1fr] max-md:gap-4 max-md:pr-0 max-md:pb-3">
          <div className="-mt-[55px] grid grid-cols-3 gap-3.5 rounded-tr-[25px] bg-(--brand-paper) pt-2.5 pr-2.5 md:max-[68.8125rem]:gap-2.5 max-md:-mt-[35px] max-md:gap-[9px] max-md:pt-2 max-md:pr-2">
            {links.map(([href, src, alt, width, height, label]) => (
              <a key={href} href={href} className={`relative h-[210px] overflow-hidden rounded-[17px] bg-(--brand-raised) before:absolute before:top-[9px] before:right-[9px] before:z-1 before:h-7 before:w-7 before:rounded-[50%] before:border before:border-[#d7c9eb66] before:content-[''] md:max-[68.8125rem]:h-[175px] max-md:h-[165px] max-md:rounded-[13px] max-md:before:top-[7px] max-md:before:right-[7px] max-md:before:h-[23px] max-md:before:w-[23px] ${still}`}>
                <img className="h-full w-full object-cover opacity-70" src={src} alt={alt} width={width} height={height} />
                <span className="absolute right-[13px] bottom-3 left-[13px] flex justify-between gap-2 text-[10px] text-white max-md:right-2 max-md:bottom-2.5 max-md:left-2 max-md:gap-[5px] max-md:text-[7px]">{label} <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
          <div className="rounded-[18px] bg-(--brand-purple-soft) px-6 py-[25px] md:max-[68.8125rem]:p-5 max-md:mx-2 max-md:p-[22px]">
            <span className={`${eyebrow} text-(--brand-purple-ink)`}>MORE THAN THE SUM OF ITS PARTS</span>
            <p className="mt-4 text-[12px] leading-[1.75] text-(--brand-purple-ink) md:max-[68.8125rem]:text-[11px]">Thoughtful connections make room for a clearer experience. Build an ecosystem that feels like your own.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
