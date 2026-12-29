import { body, dark, inner, screen, title } from './shared';
import { LayersArt } from './art';

const benefits = [
  ['Programme rules', 'Set minimum investments, joining windows, exit terms and manager fees.'],
  ['Performance view', 'Compare strategy history, drawdown and investor participation.'],
  ['Daily operations', 'PAMM software for MT5 brokers, planned around your server, client area and back office.'],
];

export default function Benefits() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(ellipse_at_25%_60%,#7543d666,transparent_55%)]`} id="pamm-benefits" aria-labelledby="pamm-benefits-heading">
      <div className={inner}>
        <h2 id="pamm-benefits-heading" className={title}>A PAMM Platform You Can Control</h2>
        <div className="mt-[clamp(10px,2.5svh,28px)] grid flex-1 grid-cols-[1.1fr_1fr] gap-[clamp(14px,4vw,72px)] max-lg:flex max-lg:flex-col">
          <LayersArt className="w-full max-lg:min-h-0 max-lg:flex-1 max-lg:basis-0 lg:h-0 lg:min-h-full" />
          <ul className="flex flex-col justify-evenly max-lg:gap-4">
            {benefits.map(([name, text]) => (
              <li key={name}>
                <h3 className="font-[Georgia,serif] text-[clamp(26px,min(3.6vw,6.8svh),62px)] leading-[1.08] tracking-[-.02em] text-(--brand-violet)">{name}</h3>
                <p className={`${body} mt-2 max-w-[520px] text-[clamp(16px,1.2vw,19px)]!`}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
