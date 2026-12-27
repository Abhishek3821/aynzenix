import { body, dark, inner, screen, title } from '../pamm/shared';
import { methodArt } from './art';

const methods = [
  ['balance', 'By balance', 'Larger accounts take a larger part of the order.'],
  ['equity', 'By equity', 'Sizes follow live equity, open trades included.'],
  ['equal', 'Equal lots', 'Every account receives exactly the same size.'],
  ['custom', 'Custom lots', 'The manager sets a size for each account.'],
];

export default function Methods() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(ellipse_at_50%_55%,#7543d659,transparent_62%)]`} id="mam-methods" aria-labelledby="mam-methods-heading">
      <div className={inner}>
        <h2 id="mam-methods-heading" className={`${title} text-center`}>Four ways to size a trade.</h2>
        <ul className="mt-[clamp(14px,4svh,44px)] grid flex-1 grid-cols-4 max-lg:grid-cols-2 max-lg:grid-rows-2">
          {methods.map(([key, name, text]) => (
            <li key={key} className="flex min-w-0 flex-col border-l border-(--pm-line) px-[clamp(10px,1.8vw,32px)] text-center first:border-l-0 max-lg:py-3 max-lg:odd:border-l-0">
              <svg className="min-h-0 w-full flex-1 basis-0" viewBox="0 0 240 200" fill="none" aria-hidden="true">{methodArt[key]}</svg>
              <h3 className="mt-3 font-[Georgia,serif] text-[clamp(20px,2.3vw,38px)] leading-[1.15]">{name}</h3>
              <p className={`${body} mt-2 mb-[clamp(0px,2svh,24px)] min-h-[3.3em]`}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
