import { body, dark, inner, screen, title } from './shared';
import { LayersArt } from './art';

const benefits = [
  ['Allocation', 'Proportional distribution around your account structure and investor participation.'],
  ['Insight', 'Strategy performance, account activity and investor participation in one place.'],
  ['Operations', 'Reporting and account workflows connected to your brokerage infrastructure.'],
];

export default function Benefits() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(ellipse_at_25%_60%,#7543d666,transparent_55%)]`} id="pamm-benefits" aria-labelledby="pamm-benefits-heading">
      <div className={inner}>
        <h2 id="pamm-benefits-heading" className={title}>More control. A clearer picture.</h2>
        <div className="mt-[clamp(10px,2.5svh,28px)] grid flex-1 grid-cols-[1.1fr_1fr] gap-[clamp(14px,4vw,72px)] max-lg:flex max-lg:flex-col">
          <LayersArt className="w-full max-lg:min-h-0 max-lg:flex-1 max-lg:basis-0 lg:h-0 lg:min-h-full" />
          <ul className="flex flex-col justify-evenly max-lg:gap-4">
            {benefits.map(([name, text]) => (
              <li key={name}>
                <h3 className="font-[Georgia,serif] text-[clamp(26px,min(4vw,7.5svh),68px)] leading-[1.08] tracking-[-.02em] text-(--brand-violet)">{name}</h3>
                <p className={`${body} mt-2 max-w-[520px] text-[clamp(13px,1.15vw,18px)]!`}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
