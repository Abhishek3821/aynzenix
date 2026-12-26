const action = 'rounded-xl border px-7 py-4 text-[15px] font-semibold text-white no-underline [transition:background-color_.2s] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#3acac8] max-[37.5625rem]:flex-1 max-[37.5625rem]:text-center';

const steps = [
  ['Choose a trader', 'Compare styles and history.'],
  ['Set your amount', 'Decide how much to allocate.'],
  ['Copy their trades', 'Stop copying whenever you choose.'],
];

export default function Hero() {
  return (
    <section className="flex min-h-svh flex-col justify-center gap-[clamp(36px,6svh,72px)] [background:radial-gradient(ellipse_at_78%_35%,#7543d63d,transparent_55%),radial-gradient(ellipse_at_60%_85%,#3acac817,transparent_50%),#0b0c14] px-[clamp(20px,5vw,96px)] pt-[140px] pb-11 text-[#f3edf8] max-lg:pt-[124px] max-[37.5625rem]:pt-[112px] [body:has(&)]:pt-0!" aria-labelledby="copy-heading">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-[1.1fr_1fr] items-center gap-[clamp(32px,6vw,110px)] max-lg:grid-cols-[1fr]">
        <div>
          <h1 id="copy-heading" className="text-[clamp(40px,5.2vw,86px)] leading-[1.04] font-semibold tracking-[-.045em]">Follow traders.<br />Copy their moves.</h1>
          <p className="mt-[26px] max-w-[520px] text-[clamp(15px,1.25vw,19px)] leading-[1.7] text-[#b4aec4]">AynX Copy is a copy trading platform. Pick a trader you want to follow, and their trades are mirrored in your account.</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <a className={`${action} border-transparent bg-[#7543d6] [&:hover]:bg-[#8753e8]`} href="/contact">Start copying</a>
            <a className={`${action} border-[#b899f555] [&:hover]:bg-[#b899f51a]`} href="#cx-steps">How it works</a>
          </div>
        </div>
        <figure className="min-w-0">
          <img className="block aspect-3/2 h-auto w-full rounded-[22px] border border-[#b899f540] object-cover shadow-[0_30px_80px_#7543d633]" src="/images/vortex-terminal.jpg" alt="A laptop, phone and smartwatch showing trading charts on a dark desk." width="720" height="480" fetchPriority="high" />
          <figcaption className="mt-3.5 text-[11px] leading-[1.6] text-[#8b849f]">Trading involves risk. Past performance does not guarantee future results.</figcaption>
        </figure>
      </div>
      <ol className="mx-auto grid w-full max-w-[1500px] scroll-mt-[120px] list-none grid-cols-[repeat(3,1fr)] gap-6 border-t border-[#b899f52e] pt-[26px] [counter-reset:cx] max-[37.5625rem]:grid-cols-[1fr]" id="cx-steps">
        {steps.map(([title, text]) => (
          <li key={title} className="grid grid-cols-[auto_1fr] [align-content:start] gap-x-3.5 gap-y-[5px] [counter-increment:cx] before:[grid-row:span_2] before:text-[26px] before:leading-none before:text-[#b899f5] before:content-[counter(cx)]">
            <strong className="text-[15px] font-semibold">{title}</strong><span className="text-[13px] leading-[1.6] text-[#9a93ad]">{text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
