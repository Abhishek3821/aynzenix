export default function About() {
  return (
    <section className="text-(--brand-ink) grid grid-cols-[1fr_1fr] max-md:grid-cols-[1fr] bg-(--brand-paper) px-[clamp(18px,3vw,55px)] max-md:px-[14px] md:max-[68.8125rem]:px-[25px] py-[clamp(48px,6vw,100px)] max-md:py-[43px] gap-[clamp(35px,7vw,115px)] max-md:gap-[25px] md:max-[68.8125rem]:gap-[40px]" aria-labelledby="cb-about-heading">
      <div className="flex flex-col min-w-0">
        <p className="text-(--brand-purple-ink) text-[8px] max-md:text-[7px] font-medium tracking-[1.4px] max-md:tracking-[1px] leading-[1.7]">A BROADER PERSPECTIVE ON BROKERAGE TECHNOLOGY</p>
        <h2 className="mt-[21px] max-md:mt-[17px] text-[clamp(32px,3.5vw,56px)] max-md:text-[clamp(33px,8.1vw,48px)] md:max-[68.8125rem]:text-[38px] leading-[1.08] tracking-[-.045em] max-md:tracking-[-1.4px] font-medium" id="cb-about-heading">Ideas, expertise,<br />and technology.<br /><span className="text-(--brand-purple-ink)">Better together.</span></h2>
        <figure className="mt-[39px] max-md:mt-[28px] h-[345px] max-md:h-[300px] rounded-[18px] bg-[#e3ddeb] overflow-hidden">
          <img className="block w-full h-full object-cover [filter:saturate(.65)] object-[center_60%]" src="/images/financial-workspace.jpg" alt="A bright collaborative office with open spaces and large windows." width="1200" height="1500" loading="lazy" decoding="async" />
        </figure>
      </div>
      <div className="flex flex-col min-w-0">
        <figure className="rounded-[18px] bg-[#e3ddeb] h-[360px] max-md:h-[270px] overflow-hidden">
          <img className="block w-full h-full object-cover [filter:saturate(.65)]" src="/images/vortex-analytics.jpg" alt="Business analytics shown on a laptop in a workspace." width="720" height="480" loading="lazy" decoding="async" />
        </figure>
        <div className="pt-[28px] max-md:pt-[23px] px-[3px]">
          <p className="text-[13px] max-md:text-[12px] leading-[1.85] text-(--brand-muted) max-w-[460px] max-md:max-w-[500px]">Every brokerage starts with a different ambition. We bring platforms, business tools, and integration perspectives into the same conversation, so the details support the bigger picture.</p>
          <p className="mt-[15px] text-[13px] max-md:text-[12px] leading-[1.85] text-(--brand-muted) max-w-[460px] max-md:max-w-[500px]">From the trader-facing workspace to the connections behind it, explore an approach shaped around your next chapter.</p>
          <a className="inline-flex items-center mt-[25px] text-[11px] text-(--brand-purple-ink) gap-[14px]" href="/company/about-us"><span className="grid place-items-center w-[35px] h-[35px] rounded-[50%] text-(--brand-purple-ink) text-[18px] border border-[#c8b8dc]" aria-hidden="true">↗</span><span>Meet Aynzenix</span></a>
        </div>
      </div>
    </section>
  );
}
