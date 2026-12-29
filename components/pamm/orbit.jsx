import { body, inner, lead, light, panel, primary, screen, secondary, title } from './shared';

const links = [
  ['Live share calculation', 'Percentages update when investors join, add funds or leave.'],
  ['Performance fee rules', 'PAMM software with performance fee calculation based on terms you set.'],
  ['Controlled money movement', 'Route deposit and withdrawal requests through clear approvals.'],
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
          <p className="mb-2 text-[16px] font-semibold text-(--brand-primary)">Allocation engine</p>
          <h2 id="pamm-engine-heading" className={title}>A PAMM system that does the maths.</h2>
          <p className={`${lead} max-w-[600px] leading-[1.55]! mt-[clamp(8px,2svh,18px)]`}>A PAMM system for money managers and investors should remove spreadsheet work. Trades, shares and fees stay connected from the first deposit to the final statement.</p>
          <ul className="my-[clamp(10px,3svh,28px)] grid flex-1 gap-[clamp(8px,1.4svh,14px)] max-md:flex-none">
            {links.map(([name, text]) => (
              <li key={name} className={`${panel} flex flex-col justify-center border-l-4 border-l-(--brand-primary) px-[clamp(16px,2vw,28px)] py-2.5`}>
                <h3 className="text-[clamp(15px,1.5vw,22px)]">{name}</h3>
                <p className={body}>{text}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a className={primary} href="#pamm-features">See the capabilities</a>
            <a className={secondary} href="/contact">Speak to sales</a>
          </div>
        </div>
      </div>
    </section>
  );
}
