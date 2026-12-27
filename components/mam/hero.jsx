import { dark, inner, lead, primary, screen, secondary } from '../pamm/shared';
import { MobileArt } from './art';

// The "hero" class lets the section run under the fixed header (see app/layout.jsx).
export default function Hero() {
  return (
    <section className={`hero ${screen} ${dark} isolate`} aria-labelledby="mam-heading">
      <img className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_70%] brightness-125" src="/images/mam-hero-city.jpg" alt="" width="2200" height="1467" fetchPriority="high" />
      {/* Darkens the photo behind the text while the city lights stay visible. */}
      <div className="absolute inset-0 -z-10 [background:linear-gradient(90deg,#0b0c14cc_0%,#0b0c1480_45%,#0b0c1440),linear-gradient(0deg,#0b0c14_1%,transparent_30%,transparent_78%,#0b0c14b3)]" />
      <div className={`${inner} grid grid-cols-[1.1fr_1fr] items-center gap-[clamp(8px,3vw,56px)] max-lg:flex max-lg:items-start`}>
        <div>
          <h1 id="mam-heading" className="font-[Georgia,serif] text-[clamp(36px,min(6.4vw,12.5svh),116px)] leading-[1.02] font-normal tracking-[-.035em]">One order.<br />Many accounts,<br />each its own size.</h1>
          <p className={`${lead} mt-[clamp(12px,3svh,32px)] text-[#e0dbee]!`}>MAM (multi-account management) lets a manager trade many investor accounts at once. Money is never pooled: every account keeps its own balance, settings and trade size.</p>
          <div className="mt-[clamp(16px,4svh,40px)] flex flex-wrap gap-3">
            <a className={primary} href="/contact">Discuss your MAM setup</a>
            <a className={`${secondary} bg-[#0b0c1466] backdrop-blur-md`} href="#mam-accounts">See how it works</a>
          </div>
        </div>
        <MobileArt className="h-full max-h-[78svh] w-full max-lg:min-h-0 max-lg:flex-1 max-lg:basis-0" />
      </div>
    </section>
  );
}
