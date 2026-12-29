import { cover, inner, light, primary, round, screen, soft, text, title } from './shared';

export default function About() {
  return (
    <section className={`${screen} ${light}`} aria-labelledby="cb-about-heading">
      <div className={`${inner} grid grid-cols-2 gap-[clamp(20px,4.6vw,90px)] max-md:grid-cols-1 max-md:grid-rows-[1fr_auto] max-md:gap-4`}>
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3.6svh,40px)]">
          <div><p className="mb-3 text-[15px] font-semibold text-(--brand-purple-ink)">THE FOUNDATIONS UNDER YOUR BRAND</p><h2 className={title} id="cb-about-heading">Crypto brokerage setup, <span className={soft}>without the guesswork.</span></h2></div>
          <figure className={`relative min-h-[12svh] flex-1 overflow-hidden ${round}`}><img className={`${cover} object-[center_60%]`} src="/images/financial-workspace.jpg" alt="A bright meeting room with a wooden table and red chairs" loading="lazy" /></figure>
        </div>
        <div className="flex min-w-0 flex-col gap-[clamp(14px,3svh,32px)]">
          <figure className={`relative min-h-[12svh] flex-1 overflow-hidden ${round}`}><img className={cover} src="/images/sections/loft-team.webp" alt="Three colleagues talking at a desk in a loft office" loading="lazy" /></figure>
          <div>
            <p className="max-w-[34ch] text-[clamp(17px,min(1.8vw,3.5svh),32px)] leading-[1.25] tracking-[-.03em]">Your crypto brokerage setup cost depends on the platform, liquidity, integrations, licensing and support you need.</p>
            <p className={`${text} mt-2.5 max-w-[540px]`}>We help you list each item before you commit, so you can compare options and decide what belongs in the first release.</p>
            <a className={`${primary} mt-[clamp(12px,2.6svh,26px)]`} href="/company/about-us">About Aynzenix</a>
          </div>
        </div>
      </div>
    </section>
  );
}
