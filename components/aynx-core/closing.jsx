import { button, h2, lead, section, wrap } from './ui';

export default function Closing() {
  return (
    <section aria-labelledby="core-cta-heading" className="bg-(--brand-primary-hover) text-white">
      <div className={`${wrap} ${section} flex items-end justify-between gap-[clamp(28px,5vw,84px)] max-lg:flex-col max-lg:items-start`}>
        <div>
          <h2 id="core-cta-heading" className={`${h2} max-w-[12em]`}>Which part of your brokerage needs order?</h2>
          <p className={`${lead} text-[#efe8ff]`}>Tell us what slows your team down, and we will help you plan a clearer way to run it.</p>
        </div>
        <a className={`${button} shrink-0 bg-white text-[#2c1d55] hover:bg-[#ece4fc]`} href="/contact">Start the conversation</a>
      </div>
    </section>
  );
}
