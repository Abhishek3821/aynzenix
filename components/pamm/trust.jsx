import { body, inner, lead, light, screen, title } from './shared';
import { promiseArt } from './art';

const promises = [
  ['brand', 'White label PAMM, your identity.', 'Your logo, colours and client journey, so investors stay with your brand.', '#e4d8fc'],
  ['share', 'One master, many investors.', 'One position is divided across participants according to their portion of the pool.', '#c9f1ef'],
  ['view', 'Every figure in view.', 'Track equity, activity and fees without piecing together separate reports.', '#f8d9e3'],
];

export default function Trust() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="pamm-trust-heading">
      <div className={inner}>
        <div className="flex items-end justify-between gap-8 max-md:block">
          <div>
            <p className="mb-2 text-[16px] font-semibold text-(--brand-primary)">Technology partner</p>
            <h2 id="pamm-trust-heading" className={`${title} max-w-[760px]`}>Forex PAMM software, shaped by you.</h2>
          </div>
          <p className={`${lead} max-w-[440px] max-md:mt-3`}>Start with a few trusted managers and expand at your pace. We help you plan the setup around your clients and operations.</p>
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
