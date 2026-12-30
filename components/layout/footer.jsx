import siteMap from '../../site-map.cjs';

const { groups } = siteMap;
const names = { turnkey: 'Turnkey', products: 'Products', platforms: 'Platforms', services: 'Services', company: 'Company' };
const extra = { company: [['/documentation', 'Documentation'], ['/contact', 'Contact us']] };

const columns = groups.map(group => ({
  slug: group.slug,
  title: names[group.slug],
  links: [...group.items.map(item => [`/${group.slug}/${item.slug}`, item.label]), ...(extra[group.slug] || [])],
}));

const social = [
  ['Facebook', 'https://www.facebook.com/aynzenix', <path key="f" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />],
  ['Instagram', 'https://www.instagram.com/aynzenix/', <g key="i"><rect width="20" height="20" x="2" y="2" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" /></g>],
];

const companies = [
  ['AynX Markets Limited', 'is registered and regulated in Seychelles under registration number 0958584 and operates under license number SD365. The registered office of the company is located at Office No. 305, Level 3, House of Francis, Ile Du Port, Mahe, Seychelles.'],
  ['Aynzenix Liquidity Solutions LTD.', 'is incorporated in The Bahamas under company license number SIA-A265. The company provides institutional liquidity connectivity, trading infrastructure, and market access solutions for brokers and financial institutions. Its registered address is 45, E Bay St, Nassau, Bahamas.'],
  ['AynX Payment Limited', 'is authorized in the Union of the Comoros under license number A2365787. The company operates payment processing and financial transaction services, with an additional office located at 98X5+G8W Mangani, Bd Karthala, Moroni, Grande Comore, Comoros.'],
];

const notices = [
  ['Legal & Compliance', 'This website and the information contained herein are intended exclusively for professional clients, institutional investors, financial intermediaries, and eligible counterparties. The services described on this website are not intended for retail clients or the general public, unless permitted under applicable laws and regulations. Access to this website does not constitute an offer or solicitation in any jurisdiction where such distribution would be contrary to local laws or regulatory requirements. The services offered by the Aynzenix group may not be available in certain jurisdictions and it is the responsibility of users to ensure compliance with the laws applicable in their country of residence.'],
  ['Jurisdictional Restrictions', 'This website is not directed to residents of the United States or to any US Person, as defined under applicable US laws and regulations. Users who fall within this definition should refrain from accessing this website or using any services provided by the Aynzenix group.'],
  ['AML & Sanctions Compliance', 'The Aynzenix group maintains strict compliance with international Anti-Money Laundering (AML) and Counter-Terrorist Financing (CTF) regulations. The company reserves the right to decline services or terminate business relationships with individuals, entities, or jurisdictions subject to international sanctions or regulatory restrictions.'],
  ['Risk Disclosure', 'Trading in financial instruments including Forex, CFDs, derivatives, and leveraged financial products carries a high level of risk and may not be suitable for all investors. The value of investments may increase or decrease and investors may lose all or part of their invested capital. In leveraged trading, losses may exceed the initial invested amount.', 'Clients should ensure they fully understand the risks involved before engaging in trading activities.'],
  ['Intellectual Property', 'All trademarks, logos, and brand names appearing on this website are the property of their respective owners. Any reference to third-party trademarks is used strictly for identification purposes and does not imply endorsement or affiliation unless explicitly stated.'],
];

// Only the privacy policy has a page here so far. The others are still on the current public website.
const policies = [
  ['Terms & Conditions', 'https://www.aynzenix.com/terms-and-conditions'],
  ['Privacy Policy', '/privacy-policy'],
  ['AML & KYC Policy', 'https://www.aynzenix.com/aml-and-kyc-policy'],
  ['Risk Disclosure', 'https://www.aynzenix.com/risk-disclosure'],
  ['Cookie Policy', 'https://www.aynzenix.com/cookie-policy'],
  ['Regulatory Information', 'https://www.aynzenix.com/regulatory-information'],
];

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
      {/* The footer is taller than the globe on small screens, so its colour carries on to the end. */}
      <div className="absolute inset-x-0 top-[600px] bottom-0 bg-[#06070d]" />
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
          <div className="grid grid-cols-[minmax(0,1.9fr)_repeat(5,minmax(0,1fr))] gap-x-7 gap-y-11 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-x-5">
            <div className="lg:contents max-lg:col-span-full max-lg:grid max-lg:grid-cols-[1.5fr_1fr] max-lg:gap-x-10 max-md:grid-cols-1">
              <div className="lg:col-1 lg:row-[1/3] lg:pr-6">
                <a href="/" aria-label="Aynzenix home" className="inline-block"><img className="size-[92px] object-contain" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="92" height="92" loading="lazy" /></a>
                <p className="mt-4 text-[15px] leading-[1.6] text-[#cbc6d9]">Aynzenix Technology Limited is a global fintech infrastructure provider delivering institutional-grade trading technology, liquidity connectivity, and payment solutions for brokers, financial institutions, and fintech companies. The Aynzenix group focuses on scalable financial infrastructure and advanced trading technology to support the evolving digital financial ecosystem.</p>
              </div>
              <div className="max-lg:mt-6 max-lg:self-end lg:col-[2/-1] lg:row-2 lg:flex lg:gap-x-[clamp(40px,5vw,90px)] lg:self-end">
                <div>
                  <p className="text-[15px] text-(--brand-muted-dark)">Email</p>
                  <a href="mailto:query@aynzenix.com" className={`${quiet} inline-block py-1 text-[16px]`}>query@aynzenix.com</a>
                </div>
                <div className="lg:flex lg:items-end lg:gap-x-7">
                  <div>
                    <h3 className="max-lg:mt-6 text-[17px] font-semibold text-white">Stay Connected</h3>
                    <p className="mt-1 text-[15px] text-[#cbc6d9]">Follow us on social media</p>
                  </div>
                  <div className="flex gap-3 max-lg:mt-3">
                    {social.map(([label, href, icon]) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-[10px] bg-[#ffffff14] text-white transition-colors duration-200 hover:bg-(--brand-primary) motion-reduce:transition-none">
                        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {columns.map(({ slug, title, links }) => (
              <nav key={slug} aria-labelledby={`footer-${slug}`} className={slug === 'company' ? 'max-lg:col-span-2' : ''}>
                <h3 id={`footer-${slug}`} className="text-[17px] font-semibold text-white">{title}</h3>
                <ul className={`mt-3 ${slug === 'company' ? 'max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-8 max-md:gap-x-5' : ''}`}>
                  {links.map(([href, label]) => <li key={href}><a href={href} className={`${quiet} inline-block py-[7px] text-[15px] leading-[1.35]`}>{label}</a></li>)}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-[clamp(48px,5vw,76px)] grid grid-cols-3 gap-x-[clamp(24px,3vw,52px)] gap-y-6 border-t border-[#ffffff1f] pt-9 text-[15px] leading-[1.6] text-[#bdb7cb] max-lg:grid-cols-1">
            {companies.map(([name, line]) => <p key={name}><b className="font-semibold text-white">{name}</b> {line}</p>)}
          </div>
          <div className="mt-9 columns-2 gap-x-[clamp(24px,3vw,52px)] border-t border-[#ffffff1f] pt-9 text-[15px] leading-[1.6] text-[#bdb7cb] max-lg:columns-1">
            {notices.map(([title, ...lines]) => (
              <div key={title} className="mb-6 break-inside-avoid">
                <h3 className="font-semibold text-white">{title}</h3>
                {lines.map(line => <p key={line} className="mt-1">{line}</p>)}
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start justify-between gap-x-10 gap-y-5 border-t border-[#ffffff1f] pt-6 text-[14px] max-lg:flex-col">
            <p className="max-w-[46ch] py-2 leading-[1.55] text-(--brand-muted-dark)">© <span id="footer-year" suppressHydrationWarning>{new Date().getFullYear()}</span> Aynzenix Group. All rights reserved. Prices, charts and balances shown on this site are illustrative.</p>
            <div className="flex flex-wrap justify-end gap-x-6 max-lg:justify-start">
              {policies.map(([label, href]) => <a key={label} className={`${quiet} py-2 whitespace-nowrap`} href={href}>{label}</a>)}
              <a className={`${quiet} py-2 whitespace-nowrap`} href="#">Back to top</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
