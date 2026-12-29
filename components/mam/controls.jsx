import { body, dark, inner, screen, title } from '../pamm/shared';
import { ControlArt } from './art';

const sides = [
  [['Defined authority', 'Set which actions belong to managers, investors and your staff.'], ['Transparent charges', 'Record each fee arrangement before trading begins.']],
  [['Traceable activity', 'Give your team a view across linked accounts.'], ['Branded access', 'Keep managers and investors within your brokerage identity.']],
];

export default function Controls() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(circle_at_50%_62%,#7543d666,transparent_45%)]`} id="mam-controls" aria-labelledby="mam-controls-heading">
      <div className={inner}>
        <h2 id="mam-controls-heading" className={`${title} text-center`}>Money Manager Software for Brokers with Full Oversight</h2>
        <div className="mt-[clamp(10px,2.5svh,28px)] grid flex-1 grid-cols-[1fr_1.35fr_1fr] gap-[clamp(14px,2.5vw,48px)] max-lg:flex max-lg:flex-col">
          {sides.map((points, side) => (
            <ul key={side} className={`flex flex-col justify-evenly max-lg:grid max-lg:grid-cols-2 max-lg:gap-4 ${side ? 'lg:order-3' : 'lg:text-right'}`}>
              {points.map(([name, text]) => (
                <li key={name}>
                  <h3 className="font-[Georgia,serif] text-[clamp(20px,2.2vw,37px)] leading-[1.15] text-(--brand-violet)">{name}</h3>
                  <p className={`${body} mt-2 text-[clamp(16px,1.15vw,18px)]!`}>{text}</p>
                </li>
              ))}
            </ul>
          ))}
          <ControlArt className="h-full min-h-0 w-full max-lg:order-first max-lg:flex-1 max-lg:basis-0 lg:order-2" />
        </div>
      </div>
    </section>
  );
}
