import Dashboard from '../../../components/aynx-core/dashboard';
import { Hub, Layers } from '../../../components/aynx-core/graphics';
import Hero from '../../../components/aynx-core/hero';
import Journey from '../../../components/aynx-core/journey';
import Modules from '../../../components/aynx-core/modules';
import Teams from '../../../components/aynx-core/teams';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Core | Aynzenix' };

const section = 'relative mt-3.5 overflow-hidden rounded-[22px] max-[37.5625rem]:mt-2.5 max-[37.5625rem]:rounded-[18px]';
const spaced = 'px-[clamp(20px,5vw,90px)] py-[clamp(48px,7vw,110px)]';
const graphic = 'px-[clamp(20px,5vw,90px)] py-[clamp(24px,4vw,60px)] max-[37.5625rem]:px-1';
const h2 = 'text-[clamp(30px,3.8vw,58px)] leading-[1.1] font-semibold tracking-[-.04em] text-balance';
const header = 'mx-auto mb-[clamp(32px,4vw,56px)] max-w-[760px] text-center';
const lead = 'text-[15px] leading-[1.7]';
const button = 'inline-block rounded-xl px-7 py-4 text-[15px] font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#3acac8]';

export default function AynxCorePage() {
  return (
    <SiteFrame route="/products/aynx-core">
      <main className="bg-(--brand-paper) p-3.5 max-md:p-2.5">
        <Hero />

        <section className={`${section} ${graphic} bg-[#101020] text-[#f3edf8]`} aria-label="How AynX Core connects your brokerage">
          <Hub />
        </section>

        <section className={`${section} ${spaced} bg-[#f6f4fb] text-[#1d1a2b]`} aria-labelledby="kx-mod-h">
          <header className={header}>
            <h2 id="kx-mod-h" className={h2}>Everything your brokerage runs on</h2>
            <p className={`${lead} mt-4 text-[#6c687b]`}>Five areas of daily work, kept in one place so your team sees the same record.</p>
          </header>
          <Modules />
        </section>

        <section className={`${section} ${spaced} bg-[#101020] text-[#f3edf8]`} aria-labelledby="kx-journey-h">
          <header className={header}>
            <h2 id="kx-journey-h" className={h2}>From sign-up to first trade</h2>
            <p className={`${lead} mt-4 text-[#b4aec4]`}>One client path your team can follow at every stage.</p>
          </header>
          <Journey />
        </section>

        <section className={`${section} ${spaced} grid grid-cols-[.75fr_1.25fr] items-center gap-[clamp(32px,5vw,90px)] bg-[#f6f4fb] text-[#1d1a2b] max-lg:grid-cols-[minmax(0,1fr)]`} aria-labelledby="kx-dash-h">
          <div>
            <h2 id="kx-dash-h" className={h2}>Your day, on one screen</h2>
            <p className={`${lead} mt-5 mb-[30px] max-w-[420px] text-[#6c687b]`}>Start with what needs attention: waiting verifications, funding requests and account activity.</p>
            <a className={`${button} bg-[#7543d6] text-white hover:bg-[#6433c4]`} href="/contact">Request a walkthrough</a>
          </div>
          <Dashboard />
        </section>

        <section className={`${section} ${graphic} bg-[radial-gradient(ellipse_at_50%_40%,#7543d640,transparent_65%),linear-gradient(#0b0c14,#0b0c14)]`} aria-label="Layered brokerage system illustration">
          <Layers />
        </section>

        <section className={`${section} ${spaced} group/teams bg-[#101020] text-[#f3edf8]`} aria-labelledby="kx-team-h">
          <header className={header}><h2 id="kx-team-h" className={h2}>A clear view for every team</h2></header>
          <Teams />
        </section>

        <section className={`${section} ${spaced} flex flex-col items-start gap-[22px] bg-[linear-gradient(120deg,#5f3aab,#7543d6_55%,#268f9d)] text-white`} aria-labelledby="kx-cta-h">
          <svg className="pointer-events-none absolute inset-0 z-1 block h-full w-full" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeOpacity=".2">{Array.from({ length: 9 }, (_, i) => <circle key={i} cx="1050" cy="200" r={60 + i * 55} />)}</g>
          </svg>
          <figure className="absolute inset-y-0 right-0 left-[58%] max-lg:static max-lg:order-5 max-lg:h-60 max-lg:w-full">
            <img className="block h-full w-full object-cover mask-[linear-gradient(90deg,transparent,#000_45%)] max-lg:rounded-2xl max-lg:mask-none" src="/images/financial-workspace.jpg" alt="A bright meeting room with a long table." width="1200" height="1500" loading="lazy" decoding="async" />
          </figure>
          <h2 id="kx-cta-h" className={`${h2} relative z-2 max-w-[min(640px,100%)] lg:max-w-[52%]`}>See AynX Core with your own workflow</h2>
          <p className={`${lead} relative z-2 max-w-[min(640px,100%)] lg:max-w-[52%]`}>Tell us how your brokerage works today, and we will walk you through the parts that matter to you.</p>
          <a className={`${button} relative z-2 bg-white text-[#2c1d55]`} href="/contact">Talk to our team</a>
        </section>
      </main>
    </SiteFrame>
  );
}
