import { button, cover, screen } from './shared';

const steps = [
  ['Choose a trader', 'Compare styles and history.'],
  ['Set your amount', 'Decide how much to allocate.'],
  ['Copy their trades', 'Stop copying whenever you choose.'],
];

export default function Hero() {
  return (
    <section className={`${screen} hero bg-[#0b0c14] text-[#f3edf8]`} aria-labelledby="copy-heading">
      <img className={`${cover} -z-10 object-[50%_70%]`} src="/images/sections/stargazer.webp" alt="" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b0c14ee_10%,#0b0c1499_55%,#0b0c1466),linear-gradient(transparent_55%,#0b0c14e6)]" />
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-1 items-center gap-[clamp(20px,5vw,90px)] max-lg:grid-cols-1 max-lg:gap-4">
        <div>
          <h1 id="copy-heading" className="text-[clamp(38px,min(5.6vw,11svh),104px)] leading-[1.02] font-semibold tracking-[-.05em]">Follow traders.<br />Copy their moves.</h1>
          <p className="mt-[clamp(12px,3svh,26px)] max-w-[520px] text-[clamp(14px,1.25vw,19px)] leading-[1.6] text-[#d5cfe2]">AynX Copy is a copy trading platform. Pick a trader you want to follow, and their trades are mirrored in your account.</p>
          <div className="mt-[clamp(14px,3.6svh,34px)] flex flex-wrap gap-3">
            <a className={`${button} bg-[#7543d6] text-white hover:bg-[#8753e8]`} href="/contact">Start copying</a>
            <a className={`${button} border border-[#d9c8fa80] text-white hover:bg-[#b899f526]`} href="#ac-journey-heading">How we set it up</a>
          </div>
        </div>
      </div>
      <ol className="mx-auto mt-[clamp(12px,2.6svh,28px)] grid w-full max-w-[1500px] list-none grid-cols-3 gap-x-6 gap-y-2 border-t border-[#ffffff40] pt-[clamp(10px,2.2svh,24px)] max-md:grid-cols-1">
        {steps.map(([name, line], i) => (
          <li key={name} className="flex items-center gap-4 max-md:gap-3">
            <span className="text-[clamp(26px,2.6vw,42px)] leading-none font-semibold text-[#c9b6ff]" aria-hidden="true">{i + 1}</span>
            <div><strong className="block text-[clamp(14px,1.2vw,18px)] font-semibold">{name}</strong><span className="text-[13px] leading-[1.4] text-[#cfc8de]">{line}</span></div>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-3 w-full max-w-[1500px] text-[12px] leading-[1.4] text-[#bdb5cd]">Trading involves risk. Past performance does not guarantee future results.</p>
    </section>
  );
}
