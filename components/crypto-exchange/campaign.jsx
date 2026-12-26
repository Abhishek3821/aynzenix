const campaignProcess = [
  { icon: (
    <svg className="w-[37px] max-md:w-[34px] md:max-[68.8125rem]:w-[31px] min-[100rem]:w-[43px] h-[37px] max-md:h-[34px] md:max-[68.8125rem]:h-[31px] min-[100rem]:h-[43px] block mb-[23px] max-md:mb-[18px] text-[#ad93cc] mx-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 33 9 36l3-9M20 36l-1 7 9-7M13 29 8 28l4-9 8-1M21 34l-7-7C20 13 29 8 42 6c-1 13-7 23-21 28Z" /><circle cx="32" cy="16" r="4" /><path d="m10 35-5 5m12-2-5 7" /></svg>
  ), h3Class: 'text-[#f2dc98]', title: 'Audit & Plan', pClass: 'border-r border-r-[#c6b6e55e]', body: 'We review your campaigns, website, and tracking setup, then set clear targets like cost per lead, ROAS, and conversions.' },
  { icon: (
    <svg className="w-[37px] max-md:w-[34px] md:max-[68.8125rem]:w-[31px] min-[100rem]:w-[43px] h-[37px] max-md:h-[34px] md:max-[68.8125rem]:h-[31px] min-[100rem]:h-[43px] block mb-[23px] max-md:mb-[18px] text-[#ad93cc] mx-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="18" /><path d="M15 27q9 14 18 0M15 18h3m12 0h3" /></svg>
  ), h3Class: 'text-[#f2dc98]', title: 'Launch', pClass: 'border-r max-md:border-r-0 [border-right-style:solid] max-md:[border-right-style:none] border-r-[#c6b6e55e] max-md:border-r-current', body: 'Campaigns, ads, and landing pages go live — fully tracked from day one so nothing is left to guesswork.' },
  { icon: (
    <svg className="w-[37px] max-md:w-[34px] md:max-[68.8125rem]:w-[31px] min-[100rem]:w-[43px] h-[37px] max-md:h-[34px] md:max-[68.8125rem]:h-[31px] min-[100rem]:h-[43px] block mb-[23px] max-md:mb-[18px] text-[#ad93cc] mx-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 40h6V30H6Zm14 0h6V22h-6Zm14 0h6V14h-6ZM5 20l13-12 9 6L41 5M31 5h10v10" /></svg>
  ), h3Class: 'text-[#fff]', title: 'Optimize', pClass: 'border-r border-r-[#c6b6e55e]', body: 'Weekly testing and adjustments improve performance steadily, cutting wasted spend and boosting results.' },
  { icon: (
    <svg className="w-[37px] max-md:w-[34px] md:max-[68.8125rem]:w-[31px] min-[100rem]:w-[43px] h-[37px] max-md:h-[34px] md:max-[68.8125rem]:h-[31px] min-[100rem]:h-[43px] block mb-[23px] max-md:mb-[18px] text-[#ad93cc] mx-auto" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="18" /><path d="M24 9v30m8-23c-4-5-15-3-15 3s15 3 15 10-12 8-17 2" /></svg>
  ), h3Class: 'text-[#fff]', title: 'Scale', pClass: 'max-md:border-r-0 max-md:[border-right-style:none]', body: 'Once results are stable, we expand budgets and channels carefully — growing without breaking what works.' },
];

const campaignBenefitsArticleClass = 'relative isolate flex flex-col justify-between min-w-0 min-h-[clamp(285px,40svh,390px)] max-md:min-h-[250px] md:max-[68.8125rem]:min-h-[320px] rounded-[27px] max-md:rounded-[24px] md:max-[68.8125rem]:rounded-[22px] bg-[#2d2541] p-[26px] md:max-[68.8125rem]:p-[20px] min-[100rem]:p-[31px] gap-[65px] max-md:gap-[50px] overflow-hidden';
const campaignBenefitsH3Class = 'text-[#eee9f6] text-[clamp(24px,2vw,37px)] max-md:text-[29px] md:max-[68.8125rem]:text-[25px] font-normal leading-[1.12] tracking-[-.045em]';
const campaignBenefitsPClass = 'text-[#cfc5dc] text-[13px] md:max-[68.8125rem]:text-[11px] min-[100rem]:text-[16px] leading-[1.42] tracking-[-.015em]';
const campaignStepH3Class = 'mb-[15px] text-[clamp(25px,2.55vw,48px)] max-md:text-[24px] md:max-[68.8125rem]:text-[21px] font-semibold tracking-[-.03em] whitespace-nowrap leading-[1.12]';
const campaignStepPClass = 'min-h-[75px] max-md:min-h-[110px] md:max-[68.8125rem]:min-h-[100px] text-[#d7d0e8] text-[12px] max-md:text-[11px] md:max-[68.8125rem]:text-[10px] min-[100rem]:text-[14px] leading-[1.35] max-md:leading-[1.45] px-[13px] max-[68.8125rem]:px-[10px]';

export default function Campaign() {
  return (
    <section className="flex flex-col justify-center min-h-[100svh] max-md:min-h-0 bg-[#fffffc] text-[#eeebf5] p-[18px] max-md:p-[12px] gap-[23px] max-md:gap-[17px]" id="exchange-ecosystem" aria-labelledby="ce-campaign-heading">
      <div className="grid grid-cols-[1.8fr_repeat(4,minmax(0,1fr))] max-md:grid-cols-[1fr_1fr] md:max-[68.8125rem]:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))] items-center pr-[24px] max-md:pr-[22px] md:max-[68.8125rem]:pr-[16px] min-[100rem]:pr-[30px] pl-[36px] max-md:pl-[22px] md:max-[68.8125rem]:pl-[25px] min-[100rem]:pl-[44px] gap-y-0 max-md:gap-y-[30px] gap-x-0 min-h-[350px] min-[100rem]:min-h-[395px] bg-[linear-gradient(110deg,#1d193c,#25204e_48%,#39307c)] py-[34px] max-md:py-[30px] md:max-[68.8125rem]:py-[29px] min-[100rem]:py-[38px]">
        <div className="pr-[35px] max-md:pr-0 md:max-[68.8125rem]:pr-[18px] max-md:col-[1/-1] max-md:pl-0 max-md:mb-[6px] max-md:py-0">
          <span className="text-[#bfb6d5] text-[9px] min-[100rem]:text-[10px] font-semibold tracking-[1.3px]">OUR PROCESS</span>
          <h2 className="mt-[19px] text-[clamp(28px,2.55vw,48px)] max-md:text-[36px] md:max-[68.8125rem]:text-[29px] font-semibold leading-[1.04] max-md:leading-[1.06] tracking-[-.025em] text-[#fff]" id="ce-campaign-heading">How We Run<br />Performance<br />Campaigns</h2>
          <p className="mt-[18px] max-w-[330px] text-[#d5cee5] text-[12px] md:max-[68.8125rem]:text-[10px] min-[100rem]:text-[14px] leading-[1.7]">Audit, launch, optimize, and scale — with clear targets and tracking at every step.</p>
          <a className="inline-flex items-center justify-between mt-[19px] rounded-[3px] no-underline text-[9px] md:max-[68.8125rem]:text-[7px] min-[100rem]:text-[10px] tracking-[.2px] font-semibold text-[#fff] px-[17px] max-md:px-[16px] md:max-[68.8125rem]:px-[12px] min-[100rem]:px-[20px] py-[13px] md:max-[68.8125rem]:py-[12px] min-[100rem]:py-[15px] border border-[#a99ac5] gap-[17px] md:max-[68.8125rem]:gap-[10px] [&:hover]:bg-[#a78bd421] focus-visible:[outline:2px_solid_#f1d992] focus-visible:[outline-offset:5px]" href="/contact">BOOK A STRATEGY CALL <span className="text-[20px] font-normal leading-none" aria-hidden="true">⟶</span></a>
        </div>
        {campaignProcess.map((item) => (
          <article key={item.icon} className="text-center min-w-0 py-[12px] max-md:py-0">
            {item.icon}
            <h3 className={`${campaignStepH3Class} ${item.h3Class}`}>{item.title}</h3>
            <p className={`${campaignStepPClass} ${item.pClass}`}>{item.body}</p>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-[2.05fr_1fr_1fr] max-md:grid-cols-[1fr] md:max-[68.8125rem]:grid-cols-[1.65fr_1fr_1fr] gap-[20px] max-md:gap-[15px] md:max-[68.8125rem]:gap-[13px]">
        <article className="relative isolate flex flex-col justify-between min-w-0 min-h-[clamp(285px,40svh,390px)] max-md:min-h-[330px] md:max-[68.8125rem]:min-h-[320px] rounded-[27px] max-md:rounded-[24px] md:max-[68.8125rem]:rounded-[22px] bg-[#d1cee8] text-[#3b344f] p-[26px] md:max-[68.8125rem]:p-[20px] min-[100rem]:p-[31px] gap-[65px] max-md:gap-[50px] overflow-hidden">
          <img className="block absolute -z-1 w-full h-full object-cover object-[right_center] inset-0" src="/images/copy-reference/budget-optimization.webp" alt="A glass funnel directing gold coins toward growing lavender columns." loading="lazy" decoding="async" />
          <h3 className="text-[#39314c] text-[clamp(24px,2vw,37px)] max-md:text-[29px] md:max-[68.8125rem]:text-[25px] font-normal leading-[1.12] tracking-[-.045em] max-w-[70%]">Better Budget Use</h3>
          <p className="text-[#443b54] text-[13px] max-md:text-[12px] md:max-[68.8125rem]:text-[11px] min-[100rem]:text-[16px] leading-[1.42] tracking-[-.015em] max-w-[56%] md:max-[68.8125rem]:max-w-[60%]">We cut wasted spend by pausing weak keywords, audiences, and placements — so more of your budget goes to what actually converts.</p>
        </article>
        <article className={campaignBenefitsArticleClass}>
          <h3 className={campaignBenefitsH3Class}>Continuous Optimization</h3>
          <p className={campaignBenefitsPClass}>Bids, creatives, audiences, and landing pages are tested every week. Small improvements add up to big results over time.</p>
        </article>
        <article className={campaignBenefitsArticleClass}>
          <h3 className={campaignBenefitsH3Class}>Honest, Plain-Language Reporting</h3>
          <p className={campaignBenefitsPClass}>You see the same numbers we see. If a campaign underperforms, we tell you — and explain what we're changing.</p>
        </article>
      </div>
    </section>
  );
}
