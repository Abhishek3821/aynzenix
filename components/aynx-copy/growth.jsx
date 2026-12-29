import { button, cover, dark, focus, screen, text, title } from './shared';

const plans = [
  ['Launch', 'shoreline', 'A blue sea meeting a pale beach, seen from above', 'For new brokers testing demand with a focused set of strategy providers.', 'Start small.', 'Learn what clients follow before you widen the offer.'],
  ['Growth', 'golden-gate', 'A red suspension bridge over blue water', 'For active brokers bringing providers, followers and fee plans together.', 'Build a community.', 'Reward providers and keep followers informed.'],
  ['Scale', 'lake-city', 'A city of towers beside a lake', 'For larger firms with several brands, regions or trading platforms.', 'Extend your reach.', 'Plan permissions and rules for each market.'],
];

// src/aynx-copy.js moves .is-active between the panels; the parts inside follow it through group-[.is-active]/plan.
export default function Growth() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="ac-growth-heading">
      <header className="mx-auto flex w-full max-w-[1500px] items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3">
        <div><p className="mb-2 text-[15px] font-semibold text-[#c3d0b0]">ROLLOUT OPTIONS</p><h2 id="ac-growth-heading" className={`${title} font-normal`}>Add copy trading<br />at <span className="relative before:absolute before:-bottom-[.2em] before:right-[-5%] before:left-[-4%] before:h-[.24em] before:-rotate-3 before:rounded-[50%] before:border-t-3 before:border-[#a5b292]">your own</span> pace</h2></div>
        <div className="flex max-w-[480px] flex-col gap-3.5 max-md:gap-3">
          <p className={`${text} text-[#cbc7d0]`}>Your copy trading software price depends on platforms, user numbers, branding and support. Tell us your plans for a quote.</p>
          <a className={`${button} bg-[#eeeae3] text-[#302d34] hover:bg-white`} href="/contact">Request pricing <span aria-hidden="true">→</span></a>
        </div>
      </header>
      <div className="mx-auto mt-[clamp(14px,3.4svh,36px)] flex w-full max-w-[1500px] flex-1 gap-[clamp(8px,1vw,16px)] max-md:min-h-[370px] max-md:flex-col">
        {plans.map(([name, image, alt, line, noteTitle, note], i) => (
          <article key={name} className={`ac-plan group/plan relative isolate min-w-0 flex-1 overflow-hidden rounded-[clamp(18px,1.8vw,30px)] [transition:flex_.75s_cubic-bezier(.22,.68,.2,1)] before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(90deg,#062028d9,#06202826_75%)] motion-reduce:[transition:none] [&.is-active]:flex-[4.15] ${i === 0 ? 'is-active' : ''}`} data-plan={i}>
            <img className={`${cover} -z-2`} src={`/images/sections/${image}.webp`} alt={alt} loading="lazy" />
            <button type="button" className={`ac-plan-toggle absolute inset-0 z-3 grid cursor-pointer place-items-center bg-transparent p-0 text-white group-[.is-active]/plan:pointer-events-none ${focus} focus-visible:-outline-offset-4!`} aria-expanded={i === 0} aria-controls={`ac-plan-content-${i}`}>
              <span className="text-[clamp(22px,2.6vw,42px)] tracking-[-.04em] [text-shadow:0_1px_10px_#0008] [writing-mode:vertical-rl] rotate-180 group-[.is-active]/plan:opacity-0 max-md:rotate-0 max-md:[writing-mode:horizontal-tb]">{name}</span>
            </button>
            <div className="ac-plan-content pointer-events-none absolute inset-[clamp(16px,2vw,34px)] flex flex-col justify-between gap-3 overflow-hidden text-white opacity-0 [transition:opacity_.25s] group-[.is-active]/plan:pointer-events-auto group-[.is-active]/plan:opacity-100 group-[.is-active]/plan:delay-[.25s] motion-reduce:[transition:none]" id={`ac-plan-content-${i}`} inert={i !== 0}>
              <div className="w-[min(420px,72vw)]">
                <h3 className="text-[clamp(26px,min(3.4vw,6.4svh),58px)] leading-none tracking-[-.045em]">{name}</h3>
                <p className="mt-[clamp(8px,1.8svh,18px)] text-[clamp(14px,min(1.3vw,2.5svh),21px)] leading-[1.45]">{line}</p>
              </div>
              <div className="w-[min(320px,66vw)] rounded-[clamp(14px,1.4vw,24px)] bg-[#fffffff2] p-[clamp(12px,1.4vw,24px)] text-[#2b332f]">
                <h4 className="text-[clamp(17px,1.6vw,26px)] leading-[1.1] tracking-[-.035em]">{noteTitle}</h4>
                <p className={`${text} mt-1.5 text-[#535b53]`}>{note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
