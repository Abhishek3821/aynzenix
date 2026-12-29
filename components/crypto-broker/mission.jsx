import { cover, inner, light, name, primary, round, screen, secondary, soft, text } from './shared';

const cards = [
  ['/products/aynx-trader', 'pair-work', 'Two colleagues looking at a laptop together', 'A screen clients return to.', 'A crypto broker platform with mobile trading, charts and watchlists.', 'AynX Trader', <path key="i" d="M4 5h16v11H4zM9 20h6M12 16v4" />],
  ['/products/aynx-core', 'towers-up', 'Dark towers seen from the street', 'A desk in control.', 'Crypto brokerage back office software for accounts and daily work.', 'AynX Core', <path key="i" d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />],
  ['/products/aynx-connect', 'cables', 'Blue network cables in a server rack', 'Services in step.', 'Link payments, data and the other providers your business relies on.', 'AynX Connect', <g key="i"><circle cx="6" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m8 8 8 8M14 3h7v7M3 14v7h7" /></g>],
];

export default function Mission() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="cb-mission-heading">
      <div className={`${inner} grid grid-cols-[1fr_1.8fr] gap-[clamp(20px,3.4vw,60px)] max-lg:grid-cols-1 max-lg:grid-rows-[auto_1fr] max-lg:gap-4`}>
        <div className="flex flex-col items-start gap-[clamp(10px,2.8svh,28px)]">
          <div><p className="mb-3 text-[15px] font-semibold text-(--brand-purple-ink)">WHAT WE PUT TOGETHER</p><h2 className="text-[clamp(28px,min(4.3vw,8.4svh),80px)] leading-[1.05] font-medium tracking-[-.045em] text-balance" id="cb-mission-heading">White label crypto broker, <span className={soft}>made to feel yours.</span></h2></div>
          <p className={`${text} max-w-[440px]`}>Start your own crypto brokerage business with a setup matched to your clients, your team and your budget.</p>
          <div className="mt-auto flex flex-wrap gap-3 max-lg:mt-0"><a className={primary} href="/contact">Shape my setup</a><a className={secondary} href="#cb-process">See the steps</a></div>
        </div>
        <div className="grid grid-cols-3 gap-[clamp(8px,1vw,16px)] max-md:grid-cols-1 max-md:grid-rows-3">
          {cards.map(([href, image, alt, heading, line, product, icon]) => (
            <a key={href} className={`group relative isolate flex min-w-0 flex-col justify-end overflow-hidden p-[clamp(14px,1.6vw,28px)] text-white max-md:py-2 no-underline ${round}`} href={href}>
              <img className={`${cover} -z-20 transition-transform duration-700 motion-safe:group-hover:scale-104`} src={`/images/sections/${image}.webp`} alt={alt} loading="lazy" />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-[#0e0a1af2] from-22% via-[#0e0a1a99] via-45% to-transparent max-md:via-85%" />
              <span className={`mb-auto grid aspect-square w-[clamp(42px,3.8vw,64px)] place-items-center rounded-full bg-[#f0e9f9] ${soft} max-md:absolute max-md:top-3 max-md:right-3`} aria-hidden="true"><svg className="w-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{icon}</svg></span>
              <h3 className={name}>{heading}</h3>
              <p className={`${text} mt-1.5 text-[#e0d8ec]! max-md:mt-0.5 max-md:pr-12 max-md:leading-[1.4]!`}>{line}</p>
              <span className="mt-[clamp(6px,2svh,20px)] text-[14px] max-md:mt-1 text-[#d9c2ff] underline-offset-4 group-hover:underline">See {product}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
