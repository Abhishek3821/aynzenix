import { button, cover, screen } from './shared';

export default function Hero() {
  return (
    <section className={`${screen} hero bg-[#0b0c14] text-[#f3edf8]`} aria-labelledby="copy-heading">
      <img className={`${cover} -z-10 object-[50%_70%]`} src="/images/sections/stargazer.webp" alt="" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b0c14ee_10%,#0b0c1499_55%,#0b0c1466),linear-gradient(transparent_55%,#0b0c14e6)]" />
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-1 items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1 max-lg:gap-4">
        <div>
          <p className="mb-[clamp(8px,1.8svh,18px)] text-[clamp(15px,1.2vw,19px)] font-semibold text-[#c9b6ff]">AYNX COPY</p>
          <h1 id="copy-heading" className="text-[clamp(38px,min(5.6vw,11svh),104px)] leading-[1.02] font-semibold tracking-[-.05em]">Follow the lead.<br />Keep your limits.</h1>
          <p className="mt-[clamp(12px,3svh,26px)] max-w-[520px] text-[clamp(16px,1.25vw,20px)] leading-[1.6] text-[#d5cfe2]">AynX Copy is copy trading software for brokers who want clients to follow strategies under the broker’s own brand.</p>
          <div className="mt-[clamp(14px,3.6svh,34px)] flex flex-wrap gap-3">
            <a className={`${button} bg-[#7543d6] text-white hover:bg-[#8753e8]`} href="/contact">Talk to us</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[clamp(12px,2.6svh,28px)] grid w-full max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-x-[clamp(20px,3vw,56px)] gap-y-3 border-t border-[#ffffff40] pt-[clamp(12px,2.4svh,26px)] max-md:grid-cols-1">
        <p className="col-span-full text-[15px] font-medium text-[#c9b6ff]">AYNX COPY / STRATEGIES IN MOTION</p>
        <h2 className="text-[clamp(22px,min(2vw,4svh),34px)] leading-[1.1] font-semibold tracking-[-.03em]">One strategy.<br />Many followers.</h2>
        <p className="max-w-[34ch] text-[clamp(16px,1.15vw,19px)] leading-[1.5] text-[#d5cfe2]">See how trades can carry from a provider to linked accounts.</p>
        <a className={`${button} border border-[#d9c8fa80] text-white hover:bg-[#b899f526]`} href="#ac-journey-heading">Explore</a>
      </div>
    </section>
  );
}
