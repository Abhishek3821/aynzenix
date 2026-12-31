import { lead, Screen, secondary } from '../platforms/shared';

// The photo is 2200 x 1468. It is sized so it always covers the screen, and placed so the summit
// (48.7% across, 48.1% down) stays in the middle at 56% of the height. The headline sits between
// the photo and a cut-out of the ridge (rows 560 to 1060), so the summit stands in front of it.
const scene = 'absolute left-[calc(50%-var(--w)*.487)] h-auto w-(--w) max-w-none';

export default function VertexHero() {
  return (
    <Screen id="vertex-heading" tone="dark" className="hero isolate bg-[#07131f]! [--w:max(103vw,176svh)]">
      <img className={`${scene} top-[calc(56svh-var(--w)*.321)] -z-30`} src="/images/platforms/vertex-hero.webp" alt="A snow-covered summit under the Milky Way" width="2200" height="1468" fetchPriority="high" />
      <div className="absolute inset-x-0 top-0 -z-20 h-[60svh] bg-linear-to-b from-[#07131fb0] to-transparent" />
      <h1 id="vertex-heading" className="absolute inset-x-0 bottom-[calc(100%-57svh)] -z-10 text-center text-[clamp(48px,min(9.6vw,19svh),200px)] leading-[.92] font-semibold tracking-[-.065em] whitespace-nowrap max-lg:bottom-[calc(100%-54svh)] max-lg:text-[clamp(42px,12.6vw,120px)]">Your VertexFX <br />trading platform</h1>
      <img className={`${scene} top-[calc(56svh-var(--w)*.0665)] -z-10`} src="/images/platforms/vertex-hero-ridge.webp" alt="" width="2200" height="500" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[34svh] bg-linear-to-t from-[#07131f] to-transparent" />
      <div className="relative mx-auto mt-auto flex w-full max-w-[1500px] items-end justify-between gap-8 pb-[2svh] max-lg:flex-col max-lg:items-start max-lg:gap-5">
        <p className={`${lead} max-w-[54ch] text-[clamp(15px,1.3vw,20px)]! leading-[1.5]! text-white!`}>Our VertexFX trading platform service gives ambitious brokers a faster route to market, with installation, custom branding and client onboarding handled by one dedicated specialist crew.</p>
        <div className="flex flex-wrap gap-3">
          <a className={`${secondary} border-transparent bg-white text-[#07131f] hover:bg-[#dfe6f5]!`} href="/contact">Get in touch</a>
          <a className={`${secondary} border-white/60 text-white`} href="#vertex-stages">View the stages</a>
        </div>
      </div>
    </Screen>
  );
}
