import { primary, secondary } from './shared';

export default function GlobeHero() {
  return (
    <section className="hero relative isolate flex h-svh min-h-[560px] snap-start flex-col overflow-hidden bg-black text-[#faf6ff]" aria-labelledby="crypto-broker-heading">
      <div className="absolute -z-1 bg-[radial-gradient(circle_at_20%_30%,#ffffffa6_0_1px,transparent_1.8px),radial-gradient(circle_at_70%_70%,#bd93efaa_0_.7px,transparent_1.5px),radial-gradient(circle_at_30%_60%,#ffffff5c_0_.6px,transparent_1.2px),radial-gradient(ellipse_at_50%_50%,#6a29a71a,transparent_65%)] [background-size:181px_137px,117px_193px,79px_109px,100%_100%] opacity-60 inset-0" aria-hidden="true" />
      <div className="group/globe-visual absolute inset-0" id="cb-globe-visual" suppressHydrationWarning role="img" aria-label="A rotating three-dimensional globe with violet illuminated continents and moving connection trails.">
        <div className="absolute top-[16%] max-md:top-[36%] aspect-[1] rounded-[50%] bg-[radial-gradient(circle_at_35%_20%,#6e27ac44,transparent_55%),linear-gradient(#2b0c4d80,#09070fe0),url('/images/earth-night.png')] [background-position:0%_0%,0%_0%,center] [background-size:auto,auto,cover] [box-shadow:inset_0_0_24px_#ac47ffbd,inset_0_0_65px_#7622bb55,0_0_45px_#8f36e244] inset-x-[7%] max-md:inset-x-[-12%] border-[2px] border-[#b355ff] group-[.is-ready]/globe-visual:hidden" aria-hidden="true" />
        <canvas className="block absolute w-full h-full opacity-0 inset-0 group-[.is-ready]/globe-visual:opacity-100" id="cb-globe-canvas" aria-hidden="true" />
      </div>
      <div className="relative z-2 mx-auto max-w-[1240px] px-5 pt-[clamp(140px,31svh,350px)] text-center before:absolute before:inset-x-[-10%] before:top-[19svh] before:bottom-[-70px] before:-z-1 before:bg-[radial-gradient(closest-side,#07050df2_45%,#07050dbf_70%,transparent)] max-md:before:top-[4svh] max-md:pt-[clamp(104px,15svh,140px)]">
        <p className="mb-3 text-[15px] font-semibold text-[#d9c2ff]">AYNZENIX / CRYPTO BROKER</p>
        <h1 className="text-[clamp(44px,min(6vw,11.6svh),112px)] leading-[1] font-[700] tracking-[-.045em] text-white [text-shadow:0_2px_24px_#07050d]" id="crypto-broker-heading">YOUR BRAND.<br />YOUR CLIENTS.<br /><span className="text-[#e2d0ff] md:whitespace-nowrap">YOUR NEXT MARKET.</span></h1>
        <p className="mx-auto mt-[clamp(14px,3svh,28px)] max-w-[640px] text-[clamp(17px,1.4vw,22px)] leading-[1.55] font-medium text-balance text-[#f4eefb] [text-shadow:0_1px_12px_#07050d]">A crypto broker solution that brings your trading platform, client accounts and integrations together under one brand.</p>
        <div className="mt-[clamp(16px,3.6svh,34px)] flex flex-wrap justify-center gap-3">
          <a className={`${primary} text-[16px]!`} href="/contact">Plan my brokerage</a>
          <a className={`${secondary} border-white/50! bg-[#0b0715b3] text-[16px]! text-white`} href="#cb-process">See how it works</a>
        </div>
      </div>
    </section>
  );
}
