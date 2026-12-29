import { inner, lead, light, primary, screen, secondary } from '../pamm/shared';

export default function Closing() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="mam-closing-heading">
      <div className={`${inner} grid grid-cols-[1fr_1.1fr] items-center gap-[clamp(16px,4vw,72px)] max-lg:flex max-lg:items-stretch`}>
        <div>
          <h2 id="mam-closing-heading" className="font-[Georgia,serif] text-[clamp(36px,min(5.2vw,10.5svh),96px)] leading-[1.03] tracking-[-.035em] text-balance">Request a MAM Software Demo</h2>
          <p className={`${lead} mt-[clamp(12px,3svh,32px)]`}>Request a MAM software demo using your own workflow. MAM software price depends on your platform, integrations and setup, so we quote after understanding your scope.</p>
          <div className="mt-[clamp(16px,4svh,40px)] flex flex-wrap gap-3">
            <a className={primary} href="/contact">Request a demo</a>
            <a className={secondary} href="/products/pamm">Compare with PAMM</a>
          </div>
        </div>
        {/* Photo collage: a tall pill, a circle and an arch. */}
        <div className="grid h-full min-h-0 w-full grid-cols-2 grid-rows-[1.15fr_1fr] gap-[clamp(10px,1.2vw,20px)] *:h-full *:min-h-0 *:w-full *:object-cover max-lg:flex-1 max-lg:basis-0">
          <img className="row-span-2 rounded-full" src="/images/core/meeting.jpg" alt="Two colleagues celebrating at a meeting table" width="600" height="800" loading="lazy" />
          <img className="rounded-t-[12vw] rounded-b-[28px] max-md:rounded-t-[22vw]" src="/images/core/office.jpg" alt="A team working together in an open office" width="600" height="400" loading="lazy" />
          <img className="rounded-[28px] rounded-br-[120px]" src="/images/core/present.jpg" alt="A team listening to a presentation" width="600" height="400" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
