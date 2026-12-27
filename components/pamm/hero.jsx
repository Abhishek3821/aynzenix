import { dark, inner, lead, primary, screen, secondary } from './shared';

const short = '[@media(max-width:640px)_and_(max-height:760px)]:hidden';
const highlights = [
  ['Master account', 'One pooled account to trade'],
  ['Proportional split', 'Results follow each share'],
  ['Investor reporting', 'Activity and performance in view'],
  ['Your branding', 'An experience that looks like you'],
];

// The "hero" class lets the section run under the fixed header (see app/layout.jsx).
export default function Hero() {
  return (
    <section className={`hero ${screen} ${dark} isolate`} aria-labelledby="pamm-heading">
      <img className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_48%]" src="/images/pamm-hero-city.jpg" alt="" width="2000" height="2502" fetchPriority="high" />
      {/* Darkens the photo behind the text while the lit street stays visible. */}
      <div className="absolute inset-0 -z-10 [background:linear-gradient(90deg,#0b0c14e6_0%,#0b0c1499_42%,#0b0c1433_70%,#0b0c1480),linear-gradient(0deg,#0b0c14_2%,transparent_38%,transparent_75%,#0b0c14b3)]" />
      <div className={inner}>
        <div className="grid flex-1 grid-cols-[1.2fr_1fr] content-center items-center gap-[clamp(18px,4vw,72px)] max-lg:flex max-lg:flex-col max-lg:items-stretch">
          <div>
            <h1 id="pamm-heading" className="font-[Georgia,serif] text-[clamp(36px,min(6.4vw,11.5svh),108px)] leading-[1.02] font-normal tracking-[-.035em]">One trade.<br />Every share,<br className="max-sm:hidden" /> in proportion.</h1>
            <p className={`${lead} mt-[clamp(12px,2.5svh,28px)] text-[#d8d3e8]!`}>PAMM (percentage allocation) lets a money manager trade one pooled account while each investor’s result follows their share.<span className={short}> Explore a module shaped around your brokerage.</span></p>
            <div className="mt-[clamp(16px,3.5svh,36px)] flex flex-wrap gap-3">
              <a className={primary} href="/contact">Discuss your PAMM setup</a>
              <a className={`${secondary} bg-[#0b0c1466] backdrop-blur-md ${short}`} href="#pamm-workflow">See how it works</a>
            </div>
          </div>
        </div>
        <dl className="mt-[clamp(14px,3svh,28px)] grid grid-cols-4 overflow-hidden rounded-[20px] border border-[#ffffff1f] bg-[#0b0c1499] backdrop-blur-xl max-lg:hidden">
          {highlights.map(([name, text]) => (
            <div key={name} className="border-l border-[#ffffff14] px-6 py-[clamp(12px,2.2svh,22px)] first:border-l-0">
              <dt className="font-[Georgia,serif] text-[clamp(17px,1.5vw,24px)]">{name}</dt>
              <dd className="mt-1 text-[13px] text-(--brand-muted-dark)">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
