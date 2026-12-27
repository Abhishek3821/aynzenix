import { body, inner, lead, light, panel, primary, screen, secondary, title } from './shared';

const links = [
  ['Trade distribution', 'Each position is split by investor share.'],
  ['Performance reporting', 'Managers and investors see the same record.'],
  ['Account management', 'Deposits, withdrawals and permissions in one flow.'],
];

export default function Orbit() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="pamm-engine-heading">
      <div className={`${inner} grid grid-cols-2 gap-[clamp(14px,4vw,64px)] max-md:flex`}>
        {/* The artwork has its own dark background, so it sits in a dark tile. */}
        <figure className="relative min-h-[200px] overflow-hidden rounded-[28px] bg-[#15121e] max-md:flex-1 max-md:[@media(max-height:760px)]:min-h-[140px]">
          <img className="absolute inset-0 h-full w-full object-contain p-3" src="/images/hero-pamm-art.svg" alt="Purple PAMM allocation sculpture with interconnected allocation rings" width="1200" height="1000" loading="lazy" />
        </figure>
        <div className="flex min-w-0 flex-col">
          <h2 id="pamm-engine-heading" className={title}>One engine behind every allocation.</h2>
          <p className={`${lead} mt-[clamp(8px,2svh,18px)]`}>Connect money managers and investors through one allocation engine, with a clearer workflow from trade to report.</p>
          <ul className="my-[clamp(10px,3svh,28px)] grid flex-1 gap-[clamp(8px,1.4svh,14px)] max-md:flex-none">
            {links.map(([name, text]) => (
              <li key={name} className={`${panel} flex flex-col justify-center border-l-4 border-l-(--brand-primary) px-[clamp(16px,2vw,28px)] py-2.5`}>
                <h3 className="text-[clamp(15px,1.5vw,22px)]">{name}</h3>
                <p className={body}>{text}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a className={primary} href="#pamm-features">Explore features</a>
            <a className={secondary} href="/contact">Let’s talk</a>
          </div>
        </div>
      </div>
    </section>
  );
}
