import { dark, focus, img, padded } from './shared';

const plans = [
  ['Personal', 'The all-in-one plan for startups and solo founders. SEO, website, and social media — home or away, local or global.', 'Grow your way.', 'Build visibility, leads, and brand presence in one place.'],
  ['Business', 'A simpler way to run your company’s digital growth. Manage campaigns, CRM, and team systems in one place.', 'Business to grow.', 'Keep marketing, sales systems, and business finances connected.'],
  ['Enterprise', 'Built for the way large teams work. Keep IT services company in India operations, CRM & management software, and marketing aligned — wherever work takes you.', 'Work your way.', 'Bring projects, platforms, and enterprise growth together.'],
];

// src/aynx-copy.js moves .is-active between the panels; the parts inside follow it through group-[.is-active]/plan.
export default function Growth() {
  return (
    <section className={`${padded} ${dark}`} aria-labelledby="ac-growth-heading">
      <header className="mb-[34px] grid grid-cols-[1.7fr_1fr] [align-items:start] gap-[45px] md:max-[68.8125rem]:grid-cols-[1.5fr_1fr] md:max-[68.8125rem]:gap-7 max-md:mb-[27px] max-md:grid-cols-[1fr] max-md:gap-4">
        <div>
          <span className="text-[11px] font-semibold text-[#afbd91] max-md:text-[9px]">GROWTH PLANS</span>
          <h2 id="ac-growth-heading" className="mt-[15px] text-[clamp(35px,3.8vw,68px)] leading-[1.15] font-normal tracking-[-.055em] md:max-[68.8125rem]:text-[37px] max-md:text-[34px]">Discover The Freedom<br />of Growing on <em className="relative not-italic before:absolute before:top-[-5px] before:right-[-5%] before:left-[-4%] before:h-[13px] before:rounded-[50%] before:border-t-3 before:border-[#a5b292] before:content-[''] before:[transform:rotate(-4deg)]">Your</em> Terms</h2>
        </div>
        <div className="max-w-[350px] pt-6 max-md:max-w-none max-md:pt-0">
          <p className="text-[13px] leading-[1.4] text-[#bcb8c1] max-[68.8125rem]:text-[12px] max-md:max-w-[420px]">Get SEO, ads, web development, CRM &amp; management software, and HRMS software development — all in one scalable partnership.</p>
          <a className={`mt-5 flex items-center justify-between rounded-[30px] bg-[#eeeae3] py-1 pr-1 pl-[17px] text-[10px] text-[#302d34] no-underline max-md:mt-[17px] max-md:max-w-[330px] ${focus}`} href="/contact">Get Growth Plan <span className="grid h-[34px] w-[43px] place-items-center rounded-[30px] bg-[#353437] text-[19px] text-white" aria-hidden="true">→</span></a>
        </div>
      </header>
      <div className="flex h-[clamp(390px,56svh,640px)] gap-[13px] max-md:h-[720px] max-md:flex-col max-md:gap-2.5" aria-label="Growth plans">
        {plans.map(([name, text, noteTitle, note], i) => (
          <article key={name} className={`ac-plan group/plan relative isolate min-w-0 flex-1 overflow-hidden rounded-[25px] [transition:flex_.75s_cubic-bezier(.22,.68,.2,1)] before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(90deg,#08262b90,transparent_70%)] before:content-[''] motion-reduce:[transition:none] max-md:rounded-[21px] [&.is-active]:flex-[4.15] max-md:[&.is-active]:flex-[4.4] ${i === 0 ? 'is-active' : ''}`} data-plan={i}>
            <img className={`${img} absolute inset-0 -z-2`} src={`/images/copy-reference/plan-${name.toLowerCase()}.webp`} alt={`${name} growth plan illustration.`} loading="lazy" decoding="async" />
            <button type="button" className={`ac-plan-toggle absolute inset-0 z-3 grid cursor-pointer place-items-center bg-transparent p-0 text-white group-[.is-active]/plan:bottom-auto group-[.is-active]/plan:left-auto group-[.is-active]/plan:h-[45px] group-[.is-active]/plan:w-[45px] ${focus}`} aria-expanded={i === 0} aria-controls={`ac-plan-content-${i}`}>
              <span className="text-[29px] tracking-[-.04em] [text-shadow:0_1px_10px_#0008] [writing-mode:vertical-rl] [transform:rotate(180deg)] group-[.is-active]/plan:opacity-0 max-md:text-[24px] max-md:[writing-mode:horizontal-tb] max-md:[transform:none]">{name}</span>
            </button>
            <div className="ac-plan-content pointer-events-none absolute inset-7 overflow-hidden text-white opacity-0 [transition:opacity_.25s] group-[.is-active]/plan:pointer-events-auto group-[.is-active]/plan:opacity-100 group-[.is-active]/plan:delay-[.25s] motion-reduce:[transition-property:none] motion-reduce:[transition-duration:0s] md:max-[68.8125rem]:inset-[21px] max-md:inset-6" id={`ac-plan-content-${i}`} inert={i !== 0}>
              <h3 className="text-[30px] font-normal tracking-[-.045em] max-md:text-[28px]">{name}</h3>
              <p className="mt-[13px] w-[240px] max-w-[48%] text-[14px] leading-[1.35] min-[100rem]:text-[17px] md:max-[68.8125rem]:w-[230px] md:max-[68.8125rem]:max-w-[78%] md:max-[68.8125rem]:text-[12px] max-md:w-[235px] max-md:max-w-[83%] max-md:text-[13px]">{text}</p>
              <div className="absolute bottom-0 left-0 w-[265px] max-w-[70%] rounded-[23px] bg-[#fffffff0] p-5 text-[#343c38] [backdrop-filter:blur(5px)] md:max-[68.8125rem]:w-[210px] md:max-[68.8125rem]:max-w-[76%] md:max-[68.8125rem]:p-[17px] max-md:w-[220px] max-md:max-w-[80%] max-md:p-[18px]">
                <h4 className="text-[21px] font-normal tracking-[-.04em] md:max-[68.8125rem]:text-[20px]">{noteTitle}</h4>
                <p className="mt-[9px] text-[11px] leading-normal text-[#747b72] min-[100rem]:text-[17px] max-[68.8125rem]:text-[10px]">{note}</p>
              </div>
              <a className={`absolute right-0 bottom-0 grid h-[52px] w-[52px] place-items-center rounded-[50%] border-5 border-[#f5f1e9] bg-[#303431] text-[25px] text-white no-underline max-[68.8125rem]:h-[42px] max-[68.8125rem]:w-[42px] ${focus}`} href="/contact" aria-label={`Explore the ${name} growth plan`}>→</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
