import { dark, img, label, padded } from './shared';

const reasons = [
  ['Built for Compliance', 'Security-first architecture designed around RBI, PCI, and GDPR requirements.'],
  ['Legacy Integration', 'Seamless compatibility with existing core systems and third-party platforms.'],
  ['Scalable by Design', 'Microservices architecture built to handle millions of concurrent users.'],
  ['AI-Ready', 'Machine learning and predictive analytics embedded where they create real value.'],
];

export default function Banks() {
  return (
    <section className={`${padded} ${dark}`} aria-labelledby="ac-banks-heading">
      <header className="mb-[45px] grid grid-cols-[1fr_2fr] [align-items:start] gap-[30px] md:max-[68.8125rem]:grid-cols-[.65fr_1.35fr] max-md:mb-7 max-md:grid-cols-[1fr] max-md:gap-5">
        <span className={`${label} mt-2.5 font-semibold text-[#c8c1ae]`}>✦ {'\u00a0'} WHY CAPYNGEN</span>
        <h2 id="ac-banks-heading" className="text-[clamp(40px,4.5vw,80px)] leading-[1.1] font-semibold tracking-[-.045em] md:max-[68.8125rem]:text-[49px] max-md:text-[43px]">Why Banks <span className="text-[#bfaf77]">Choose<br />Capyngen</span></h2>
      </header>
      <div className="grid grid-cols-[.95fr_1.05fr] items-stretch gap-[clamp(30px,5vw,85px)] md:max-[68.8125rem]:grid-cols-[.85fr_1.15fr] md:max-[68.8125rem]:gap-[30px] max-md:grid-cols-[1fr] max-md:gap-[27px]">
        <figure className="min-h-[380px] overflow-hidden rounded-[23px] max-md:h-[300px] max-md:min-h-0"><img className={img} src="/images/copy-reference/banks.png" alt="Banking professionals collaborating in a city office around a digital table." loading="lazy" decoding="async" /></figure>
        <div>
          <div className="grid grid-cols-[1fr_1fr] gap-[25px] border-b border-[#c5bd9d29] pt-1.5 pb-7 md:max-[68.8125rem]:grid-cols-[1fr] md:max-[68.8125rem]:gap-[15px] max-md:grid-cols-[.8fr_1.2fr] max-md:gap-[22px] max-md:pb-[23px]">
            <div className="flex items-center gap-[15px] max-md:gap-2.5">
              <strong className="text-[53px] font-semibold tracking-[-.06em] max-md:text-[46px]">04</strong>
              <div>
                <span className="rounded-[20px] bg-[#a49763] px-[9px] py-[5px] text-[11px] tracking-[1px] text-white max-md:text-[8px]">Outcomes</span>
                <p className="mt-[11px] text-[11px] leading-[1.7] text-[#a7ad9b] max-md:text-[9px]">That matter</p>
              </div>
            </div>
            <p className="text-[13px] leading-[1.65] text-[#c2c0bc] min-[100rem]:text-[17px] md:max-[68.8125rem]:text-[12px] max-md:text-[11px]">As a Banking Software Development Company, we focus on the outcomes that matter: reliability, compliance, and customer trust.</p>
          </div>
          <div className="mt-[30px] grid grid-cols-[1fr_1fr] gap-x-[30px] gap-y-[25px] md:max-[68.8125rem]:gap-x-[17px] md:max-[68.8125rem]:gap-y-[22px] max-md:mt-[23px] max-md:gap-x-[18px] max-md:gap-y-[23px]">
            {reasons.map(([title, text]) => (
              <article key={title} className="border-t border-[#a49763] pt-[21px]">
                <h3 className="text-[21px] font-semibold tracking-[-.035em] md:max-[68.8125rem]:text-[18px] max-md:text-[19px]">{title}</h3>
                <p className="mt-[15px] text-[12px] leading-[1.7] text-[#afb4a7] min-[100rem]:text-[17px] max-[68.8125rem]:text-[11px] max-md:mt-3">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
