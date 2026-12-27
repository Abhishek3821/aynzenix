import { cover, dark, inner, round, screen, secondary, text, title } from './shared';

const services = [
  { box: 'bg-[#251c35] border-[#b899f54d]', heading: 'Put your traders first.', body: 'An organised place to follow markets and place orders, familiar on a desk and on a phone.', href: '/products/aynx-trader', link: 'Explore AynX Trader', img: 'phone-laptop', alt: 'A hand holding a phone above a laptop', at: 'object-[center_28%]' },
  { box: 'bg-[#142b32] border-[#3acac84d]', heading: 'Run it all from one side.', body: 'Accounts, requests and partner tools behind the trading screen, treated as one setup.', href: '/products/aynx-core', link: 'Explore AynX Core', img: 'server-aisle', alt: 'A woman walking through a server room with blue lights', flip: true },
];

export default function Services() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="cb-services-heading">
      <div className={`${inner} gap-[clamp(12px,3svh,34px)]`}>
        <header className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-2">
          <h2 className={title} id="cb-services-heading">Connected technology.<br /><span className="text-(--brand-violet)">A considered experience.</span></h2>
          <p className={`${text} max-w-[380px]`}>Two sides of the same brokerage: what your clients see, and what your team uses.</p>
        </header>
        <div className="grid flex-1 grid-rows-2 gap-[clamp(8px,1vw,16px)]">
          {services.map(item => (
            <article key={item.href} className={`grid min-w-0 gap-2 border p-[clamp(8px,.8vw,14px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto] ${item.flip ? 'grid-cols-[1.5fr_1fr]' : 'grid-cols-[1fr_1.5fr]'} ${round} ${item.box}`}>
              <div className={`flex flex-col items-start justify-center gap-[clamp(6px,1.5svh,18px)] px-[clamp(8px,1.5vw,28px)] py-1.5 max-md:order-2 ${item.flip ? 'md:order-2' : ''}`}>
                <h3 className="text-[clamp(21px,min(2.7vw,5svh),50px)] leading-[1.06] font-medium tracking-[-.04em]">{item.heading}</h3>
                <p className={`${text} max-w-[46ch] text-[#d3cbdd]!`}>{item.body}</p>
                <a className={`${secondary} min-h-[42px]!`} href={item.href}>{item.link}</a>
              </div>
              <figure className="relative min-h-[9svh] overflow-hidden rounded-[clamp(10px,1.1vw,18px)]"><img className={`${cover} ${item.at || ''}`} src={`/images/sections/${item.img}.webp`} alt={item.alt} loading="lazy" /></figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
