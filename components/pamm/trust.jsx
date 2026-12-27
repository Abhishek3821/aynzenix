import { body, inner, lead, light, screen, title } from './shared';
import { promiseArt } from './art';

const promises = [
  ['brand', 'Your brand. Your experience.', 'A consistent investor journey with a branded interface and tailored account workflows.', '#e4d8fc'],
  ['share', 'Allocation, without the complexity.', 'Connect master accounts and investor allocations with configurable rules.', '#c9f1ef'],
  ['view', 'Visibility at every step.', 'Bring account activity and strategy performance into focus for your team and investors.', '#f8d9e3'],
];

export default function Trust() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="pamm-trust-heading">
      <div className={inner}>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <h2 id="pamm-trust-heading" className={`${title} max-w-[760px]`}>Your technology partner for managed investing.</h2>
          <p className={`${lead} max-w-[440px] max-md:mt-3`}>From your first strategy to a growing manager network, a PAMM experience that fits how your brokerage works.</p>
        </div>
        <ul className="mt-[clamp(14px,4svh,44px)] grid flex-1 grid-cols-3 gap-[clamp(16px,3vw,48px)] max-md:grid-cols-1 max-md:gap-3">
          {promises.map(([key, name, text, colour]) => (
            <li key={key} className="flex min-w-0 flex-col max-md:flex-row max-md:items-center max-md:gap-4">
              <div className="flex min-h-0 flex-1 basis-0 items-center justify-center rounded-[999px] max-md:aspect-square max-md:w-[34%] max-md:flex-none" style={{ background: colour }}>
                <svg className="h-[88%] w-[88%]" viewBox="0 0 240 200" fill="none" aria-hidden="true">{promiseArt[key]}</svg>
              </div>
              <div className="md:mt-[clamp(10px,2.4svh,24px)] md:text-center max-md:flex-1">
                <h3 className="font-[Georgia,serif] text-[clamp(18px,1.8vw,30px)] leading-[1.2]">{name}</h3>
                <p className={`${body} mt-2`}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
