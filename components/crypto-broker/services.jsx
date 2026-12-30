import DeskArt from './desk-art';
import { dark, inner, screen, secondary, text } from './shared';

const services = [
  { kind: '01 / CLIENT TRADING', tone: 'text-[#d0b8ff]', heading: 'Crypto brokerage platform.', body: 'Let clients follow prices, read charts and manage orders on desktop or mobile, with your brand in view.', href: '/products/aynx-trader', link: 'View AynX Trader' },
  { kind: '02 / BROKER OPERATIONS', tone: 'text-[#6fe0d8]', heading: 'Crypto CFD broker software.', body: 'Planning a crypto CFD trading platform for brokers? Map accounts, margin rules and reporting alongside the trading screen.', href: '/products/aynx-core', link: 'View AynX Core' },
];

export default function Services() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="cb-services-heading">
      <div className={`${inner} grid! grid-cols-[minmax(0,.72fr)_minmax(0,1fr)] gap-[clamp(20px,3vw,56px)] max-lg:grid-cols-1`}>
        <div className="flex flex-col justify-between gap-[clamp(8px,1.8svh,30px)]">
          <header>
            <p className="mb-2 text-[15px] font-semibold text-[#c9b6ff]">WHAT RUNS YOUR BUSINESS</p>
            <h2 className="text-[clamp(28px,min(3.1vw,6.8svh),54px)] leading-[1.06] font-medium tracking-[-.045em]" id="cb-services-heading">Crypto brokerage software.<br /><span className="text-(--brand-violet)">Built around the client.</span></h2>
            <p className={`${text} mt-[clamp(8px,1.4svh,18px)] max-w-[46ch]`}>One side helps clients trade. The other helps your team look after them.</p>
          </header>
          {services.map(item => (
            <article key={item.href} className="flex flex-col items-start gap-[clamp(5px,.9svh,12px)] border-t border-[#b899f540] pt-[clamp(8px,1.7svh,24px)]">
              <p className={`text-[15px] font-semibold ${item.tone}`}>{item.kind}</p>
              <h3 className="text-[clamp(21px,min(2vw,4svh),36px)] leading-[1.1] font-medium tracking-[-.035em]">{item.heading}</h3>
              <p className={`${text} max-w-[58ch] leading-[1.5]! text-[#d3cbdd]!`}>{item.body}</p>
              <a className={`${secondary} mt-1 min-h-[40px]!`} href={item.href}>{item.link}</a>
            </article>
          ))}
        </div>
        <div className="relative min-h-[clamp(270px,68vw,600px)] overflow-hidden rounded-[clamp(20px,2.2vw,36px)] bg-[radial-gradient(circle_at_22%_30%,#7a48dc_0,transparent_58%),radial-gradient(circle_at_85%_85%,#16807f_0,transparent_60%)] bg-[#2a1b4b] lg:min-h-0"><DeskArt /></div>
      </div>
    </section>
  );
}
