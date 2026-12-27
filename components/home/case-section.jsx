const icon = { width: 21, height: 21, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

const benefits = [
  {
    title: 'A world of opportunity.',
    text: 'Explore forex, stocks, digital assets, and more. Find the markets that matter to you.',
    icon: <svg {...icon}><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg>,
  },
  {
    title: 'Everything works together.',
    text: 'Move from charts and insights to learning, with tools that keep your next step in view.',
    icon: <svg {...icon}><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></svg>,
  },
];

const highlights = [
  { count: '05', lines: ['asset classes.', 'A broader market', 'perspective.'], tag: 'GLOBAL MARKETS', float: 56, tone: 'top-0 right-0 bg-[#e7dcfb] text-(--brand-purple-ink)' },
  { count: '06', lines: ['feature views.', 'One connected', 'workspace.'], tag: 'BUILT TO CONNECT', float: -56, tone: 'bottom-0 left-0 bg-(--brand-cyan-soft) text-[#21575d]' },
];

export default function CaseSection() {
  return (
    <section id="connected-experience" aria-labelledby="case-heading" className="relative z-2 bg-(--brand-paper) px-[clamp(24px,4vw,72px)] py-[clamp(40px,6vw,90px)] text-(--brand-ink) max-md:px-6 max-md:py-[42px] max-[23.1875rem]:px-5">
      <div className="mx-auto grid max-w-[1460px] grid-cols-[.95fr_1.05fr] items-center gap-[clamp(35px,6vw,96px)] max-lg:gap-9 max-md:max-w-[560px] max-md:grid-cols-[1fr] max-md:gap-[35px]">
        <div data-reveal="rise" className="max-w-[590px] min-w-0 py-3">
          <p className="flex items-center gap-2.5 text-[9px] leading-normal font-semibold tracking-[1.8px] text-(--brand-purple-ink)"><span className="size-[7px] shrink-0 rounded-[50%] bg-(--brand-primary) [box-shadow:0_0_0_4px_#7543d612]" aria-hidden="true" /> THE AYNZENIX APPROACH</p>
          <h2 id="case-heading" className="mt-[23px] text-[clamp(34px,3.5vw,57px)] leading-[1.07] font-semibold tracking-[-2.3px] text-balance max-lg:text-[39px] max-lg:tracking-[-1.5px] max-md:text-[clamp(34px,8vw,46px)] max-md:tracking-[-1.6px]">Your markets.<br /><span className="text-(--brand-purple-ink)">A clearer perspective.</span></h2>
          <p className="mt-[23px] max-w-[480px] text-[15px] leading-[1.8] text-(--brand-muted) max-lg:text-[14px] max-md:mt-5">Bring the bigger picture into focus. Discover trading tools, global markets, and new ideas in one connected experience.</p>
          <div className="mt-7 max-w-[490px] border-t border-(--brand-border) max-md:mt-6">
            {benefits.map(benefit => (
              <div key={benefit.title} className="flex items-start gap-[15px] border-b border-(--brand-border) py-5 max-lg:gap-3 max-lg:py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-(--brand-purple-soft) text-(--brand-primary)" aria-hidden="true">{benefit.icon}</span>
                <div>
                  <h3 className="text-[15px] leading-[1.4] font-semibold tracking-[-.2px]">{benefit.title}</h3>
                  <p className="mt-[5px] max-w-[390px] text-[13px] leading-[1.65] text-(--brand-muted)">{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4 max-md:mt-[25px]">
            <a href="/products/aynx-trader" className="inline-flex items-center gap-7 rounded-[30px] border-[#b899f559] bg-(--brand-primary) px-[21px] py-[15px] text-[12px] font-medium text-(--brand-white) [box-shadow:0_6px_20px_#7543d61f] [transition:background-color_.2s] hover:bg-(--brand-primary-hover)">Explore our platform <span className="text-[16px] text-(--brand-white)" aria-hidden="true">↗</span></a>
            <span className="max-w-[130px] text-[10px] leading-[1.6] text-(--brand-muted)">Built around your next move.</span>
          </div>
        </div>

        <div className="relative aspect-[1/1.04] w-full min-w-0 max-lg:aspect-[1/1.25] max-md:aspect-[1/1.06]">
          <img data-swing className="block h-full w-full rounded-[40px] object-cover object-[center_60%] max-lg:rounded-[30px]" src="/images/financial-workspace.jpg" alt="A bright modern workspace with large windows and a collaborative meeting area." width="1200" height="1500" loading="lazy" decoding="async" />
          {highlights.map(item => (
            <article key={item.count} data-float={item.float} data-tilt className={`absolute flex min-h-[43%] w-[33%] flex-col justify-center rounded-[38px] p-[clamp(18px,2vw,29px)] outline-[13px] outline-(--brand-paper) outline-solid max-lg:w-[37%] max-lg:rounded-[28px] max-lg:p-5 max-lg:outline-[10px] max-md:w-[34%] max-md:rounded-[27px] max-md:p-[19px] max-md:outline-[9px] max-[23.1875rem]:w-[36%] max-[23.1875rem]:p-4 ${item.tone}`}>
              <strong className="text-[clamp(38px,4.5vw,68px)] leading-[.95] font-medium tracking-[-3px] max-lg:text-[46px] max-lg:tracking-[-2px] max-md:text-[clamp(38px,10vw,54px)]">{item.count}</strong>
              <p className="mt-[15px] text-[clamp(11px,1.05vw,15px)] leading-[1.35] tracking-[-.15px] max-lg:text-[11px] max-md:mt-2.5 max-[23.1875rem]:text-[10px]">{item.lines[0]}<br />{item.lines[1]}<br />{item.lines[2]}</p>
              <span className="mt-5 self-start rounded-[30px] border border-current px-[9px] py-[7px] text-[6px] leading-[1.2] tracking-[.3px] whitespace-nowrap max-lg:mt-[15px] max-lg:p-1.5 max-lg:text-[5px] max-md:mt-[13px] max-[23.1875rem]:p-[5px] max-[23.1875rem]:text-[4px]">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
