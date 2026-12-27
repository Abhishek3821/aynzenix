import { cover, inner, light, primary, round, screen, soft, text, title } from './shared';

export default function About() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="cb-about-heading">
      <div className={`${inner} grid grid-cols-2 gap-[clamp(20px,4.6vw,90px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto] max-md:gap-4`}>
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3.6svh,40px)]">
          <h2 className={title} id="cb-about-heading">Ideas, expertise, and technology. <span className={soft}>Better together.</span></h2>
          <figure className={`relative min-h-[12svh] flex-1 overflow-hidden ${round}`}><img className={`${cover} object-[center_60%]`} src="/images/financial-workspace.jpg" alt="A bright meeting room with a wooden table and red chairs" loading="lazy" /></figure>
        </div>
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3svh,32px)]">
          <figure className={`relative min-h-[12svh] flex-1 overflow-hidden ${round}`}><img className={cover} src="/images/sections/loft-team.webp" alt="Three colleagues talking at a desk in a loft office" loading="lazy" /></figure>
          <div>
            <p className="max-w-[34ch] text-[clamp(17px,min(1.8vw,3.5svh),32px)] leading-[1.25] tracking-[-.03em]">Every brokerage starts with a different ambition.</p>
            <p className={`${text} mt-2.5 max-w-[540px]`}>We talk about the platform, the tools and the links between them together, so nothing important is left for later.</p>
            <a className={`${primary} mt-[clamp(12px,2.6svh,26px)]`} href="/company/about-us">Meet Aynzenix</a>
          </div>
        </div>
      </div>
    </section>
  );
}
