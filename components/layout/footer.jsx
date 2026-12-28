import siteMap from '../../site-map.cjs';

const { groups } = siteMap;
const names = { turnkey: 'Turnkey', products: 'Products', platforms: 'Platforms', services: 'Services', company: 'Company' };
const extra = { company: [['/documentation', 'Documentation'], ['/contact', 'Contact us']] };

const columns = groups.map(group => ({
  slug: group.slug,
  title: names[group.slug],
  links: [...group.items.map(item => [`/${group.slug}/${item.slug}`, item.label]), ...(extra[group.slug] || [])],
}));

const quiet = 'text-[#cbc6d9] underline-offset-4 transition-colors duration-200 hover:text-white hover:underline motion-reduce:transition-none';
const disc = 'absolute top-0 left-1/2 aspect-square w-[max(240vw,1400px)] -translate-x-1/2 rounded-full';

// The map layers share one 2700px stage, so routes and labels stay on their cities at every size.
const stage = 'absolute top-0 left-1/2 w-[2700px] origin-top -translate-x-1/2 max-lg:scale-80 max-md:ml-[30px] max-md:scale-55';

// Positions on the stage, taken from each city's latitude and longitude.
const cities = [
  { name: 'London', zone: 'Europe/London', x: 1020, y: 64, label: 'right-[14px] top-[2px]' },
  { name: 'Dubai', zone: 'Asia/Dubai', x: 1435, y: 261, label: 'right-[14px] -translate-y-1/2' },
  { name: 'Mumbai', zone: 'Asia/Kolkata', x: 1566, y: 307, label: 'left-[14px] -translate-y-1/2' },
  { name: 'Hong Kong', zone: 'Asia/Hong_Kong', x: 1876, y: 283, label: 'top-[12px] -translate-x-1/2' },
];

const routes = [
  { d: 'M1020 64Q1260 10 1435 261', time: '9s' },
  { d: 'M1435 261Q1525 225 1566 307', time: '6s' },
  { d: 'M1435 261Q1660 70 1876 283', time: '11s' },
  { d: 'M1020 64Q1470 -200 1876 283', time: '14s' },
];

/** The horizon of the homepage globe: city lights, trade routes and local times. */
function Horizon() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-1" aria-hidden="true">
      <div className={`${disc} opacity-55 blur-[46px] [background:linear-gradient(90deg,#7543d6_32%,#8f6bf0_46%,#3acac8_66%)]`} />
      <div className={`${disc} -mt-[2px] [background:linear-gradient(90deg,#7543d6_30%,#d9c8ff_47%,#7be9e6_58%,#3acac8_70%)]`} />
      <div className={`${disc} overflow-hidden bg-[#06070d]`}>
        <div className={`${stage} h-[380px] overflow-hidden [mask-image:linear-gradient(#000_55%,transparent)]`}>
          <img className="absolute top-[-225px] left-[-330px] w-[2700px] max-w-none brightness-150 contrast-125 grayscale" src="/images/earth-night-4k.jpg" alt="" width="4096" height="2048" loading="lazy" decoding="async" />
          <div className="absolute inset-0 mix-blend-multiply [background:linear-gradient(90deg,#9a6bff_30%,#b9a4ff_48%,#4fe0dc_68%)]" />
        </div>
      </div>
      <div className={`${stage} h-[380px]`}>
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 2700 380" fill="none" strokeLinecap="round">
          <defs><linearGradient id="footer-route" gradientUnits="userSpaceOnUse" x1="1020" y1="0" x2="1876" y2="0"><stop stopColor="#b899f5" /><stop offset="1" stopColor="#3acac8" /></linearGradient></defs>
          {routes.map(({ d, time }) => (
            <g key={d}>
              <path d={d} stroke="url(#footer-route)" strokeWidth="1.5" opacity=".6" />
              {/* One bright dash per 134 units keeps the shared kx-flow loop seamless. */}
              <path d={d} pathLength="134" stroke="#fff" strokeWidth="2.5" strokeDasharray="5 129" className="animate-kx-flow motion-reduce:hidden" style={{ animationDuration: time }} />
            </g>
          ))}
        </svg>
        {cities.map(({ name, zone, x, y, label }) => (
          <div key={name} className="absolute" style={{ left: x, top: y }}>
            <span className="absolute size-[9px] -translate-1/2 rounded-full bg-white shadow-[0_0_0_5px_#ffffff26,0_0_22px_5px_#a98bff]" />
            <span className={`absolute flex gap-2 text-[14px] leading-none whitespace-nowrap text-white [text-shadow:0_0_6px_#000,0_0_12px_#000] max-lg:hidden ${name === 'Hong Kong' ? 'max-xl:hidden' : ''} ${label}`}>
              <b className="font-semibold">{name}</b><span data-footer-time={zone} className="text-[#cbc6d9] tabular-nums" suppressHydrationWarning />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate z-2 overflow-hidden bg-(--brand-background) text-(--brand-text)" aria-label="Aynzenix footer">
      <div className="px-6 pt-[clamp(72px,9vw,136px)] pb-[clamp(64px,7vw,104px)] text-center">
        <h2 className="mx-auto max-w-[15ch] text-[clamp(38px,5.4vw,84px)] leading-[1.03] font-bold tracking-[-.045em] text-balance text-white">Tell us what you want to launch.</h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-pretty text-[#d3cee0]">A brokerage, an exchange or one missing piece. Describe it and we will help you plan the technology.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <a href="/contact" className="inline-flex min-h-[52px] items-center rounded-[8px] bg-(--brand-primary) px-7 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-(--brand-primary-hover) motion-reduce:transition-none">Contact us</a>
          <a href="mailto:sales@aynzenix.com" className="inline-flex min-h-11 items-center text-[16px] text-white underline decoration-[#ffffff59] underline-offset-[6px] transition-colors duration-200 hover:decoration-(--brand-cyan) motion-reduce:transition-none">sales@aynzenix.com</a>
        </div>
      </div>

      <div className="relative isolate">
        <Horizon />
        <div className="mx-auto max-w-[1500px] px-[clamp(24px,5vw,96px)] pt-[370px] pb-8 max-lg:pt-[290px] max-md:pt-[205px]">
          <div className="grid grid-cols-5 gap-x-8 gap-y-11 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-x-5">
            {columns.map(({ slug, title, links }) => (
              <nav key={slug} aria-labelledby={`footer-${slug}`} className={slug === 'company' ? 'max-lg:col-span-2' : ''}>
                <h3 id={`footer-${slug}`} className="text-[17px] font-semibold text-white">{title}</h3>
                <ul className={`mt-3 ${slug === 'company' ? 'max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-8 max-md:gap-x-5' : ''}`}>
                  {links.map(([href, label]) => <li key={href}><a href={href} className={`${quiet} inline-block py-[7px] text-[15px] leading-[1.35]`}>{label}</a></li>)}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-[clamp(48px,5vw,76px)] flex items-center gap-x-8 gap-y-5 border-t border-[#ffffff1f] pt-7 text-[14px] max-lg:flex-wrap">
            <a href="/" aria-label="Aynzenix home" className="shrink-0"><img className="size-[60px] object-contain" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="60" height="60" loading="lazy" /></a>
            <p className="max-w-[62ch] leading-[1.55] text-(--brand-muted-dark) max-lg:min-w-[220px] max-lg:flex-1">© <span id="footer-year" suppressHydrationWarning>{new Date().getFullYear()}</span> Aynzenix. All rights reserved. Prices, charts and balances shown on this site are illustrative.</p>
            <div className="ml-auto flex gap-7 max-lg:ml-0 max-lg:w-full">
              <a className={`${quiet} py-2 whitespace-nowrap`} href="https://www.aynzenix.com/privacy-policy">Privacy policy</a>
              <a className={`${quiet} py-2 whitespace-nowrap`} href="#">Back to top</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
