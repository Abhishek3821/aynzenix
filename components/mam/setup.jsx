import { body, dark, inner, screen, title } from '../pamm/shared';

// The cards rise like a staircase on wide screens, leaving the top left for the heading.
const steps = [
  ['handshake', 'Shape the offer', 'Discuss your clients, managers and trading environment.', 'lg:h-[56%]'],
  ['notes', 'Define the terms', 'Agree allocation, authority and charges.', 'lg:h-[62%]'],
  ['security', 'Rehearse the trades', 'Test sizing and exceptions on demo accounts.', 'lg:h-[80%]'],
  ['tower', 'Welcome managers', 'Start with a small group and review before expanding.', 'lg:h-full'],
];

export default function Setup() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(ellipse_at_20%_10%,#7543d640,transparent_55%)]`} id="mam-setup" aria-labelledby="mam-setup-heading">
      <div className={inner}>
        <div className="z-1 lg:absolute lg:top-0 lg:left-0 lg:w-[49%]">
          <h2 id="mam-setup-heading" className={title}>Implementing Your MAM Trading Platform</h2>
        </div>
        <ol className="grid flex-1 grid-cols-4 items-end gap-4 max-lg:mt-4 max-lg:grid-cols-2 max-lg:items-stretch max-md:grid-cols-1 max-md:gap-3">
          {steps.map(([image, name, text, height], i) => (
            <li key={image} className={`relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[22px] border border-(--pm-line) max-lg:min-h-[112px] ${height}`}>
              <img className="absolute inset-0 h-full w-full object-cover" src={`/images/core/${image}.jpg`} alt="" width="600" height="400" loading="lazy" />
              <div className="relative bg-[linear-gradient(transparent,#0b0c14d9_35%,#0b0c14)] p-[clamp(12px,1.6vw,26px)] pt-[clamp(28px,8svh,80px)] max-md:flex max-md:flex-1 max-md:flex-col max-md:justify-center max-md:bg-[linear-gradient(90deg,#0b0c14e6_30%,#0b0c1480)] max-md:pt-3">
                <h3 className="flex items-center gap-3 text-[clamp(17px,1.6vw,26px)] leading-[1.2]"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--brand-primary) text-[14px]">{i + 1}</span>{name}</h3>
                <p className={`${body} mt-2 text-[#d8d3e8]!`}>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
