import WorkspaceArt from './workspace-art';

// The order matters: each choice builds on the one before.
const steps = [
  ['Set the model', <path key="a" d="M16.500 16.500 21 21M18 10.500a7.500 7.500 0 1 1-15 0 7.500 7.500 0 0 1 15 0z" />],
  ['Pick providers', <path key="b" d="m12 3 8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9" />],
  ['Agree the scope', <path key="c" d="M5 21V4M5 5h13l-3 4 3 4H5" />],
];

export default function Build() {
  return (
    <section className="flex min-h-[100svh] flex-col gap-[clamp(18px,3.4svh,40px)] bg-[#f7f5fa] px-[clamp(24px,4.6vw,88px)] pt-[clamp(112px,16svh,150px)] pb-[clamp(24px,4.5svh,56px)] text-[#231a2e] md:h-[100svh] md:min-h-[640px] max-md:px-4 max-md:pt-[96px]" aria-labelledby="ce-build-heading">
      <header className="flex shrink-0 items-end justify-between gap-x-[5vw] gap-y-3 max-lg:flex-col max-lg:items-start">
        <h2 id="ce-build-heading" className="shrink-0 text-[clamp(30px,min(3.5vw,7.4svh),68px)] max-lg:shrink max-lg:text-[clamp(44px,6.1vw,58px)] max-md:text-[clamp(27px,8.2vw,44px)] leading-[1.04] font-[700] tracking-[-.045em]">White label cryptocurrency <span className="block text-balance text-[#7543d6]">exchange software.</span></h2>
        <p className="max-w-[27em] text-[clamp(16px,1.2vw,20px)] leading-[1.5] text-[#544a61]">Your name on the front. A clear plan for the systems and people behind it.</p>
      </header>
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-[clamp(12px,1.1vw,20px)] max-lg:grid-cols-1 max-lg:grid-rows-[minmax(0,1fr)_auto] max-md:grid-rows-none max-md:content-start">
        <article className="flex min-h-0 flex-col overflow-hidden rounded-[28px] bg-[linear-gradient(115deg,#252e30,#344255_65%,#556078)] pt-[clamp(18px,1.7vw,30px)] pl-[clamp(18px,1.9vw,34px)] text-white max-md:rounded-[22px]">
          <div className="mb-[clamp(12px,2svh,22px)] flex shrink-0 items-center justify-between gap-5 pr-[clamp(18px,1.9vw,34px)] max-md:flex-col max-md:items-start max-md:gap-3">
            <div>
              <p className="mb-2 flex flex-wrap gap-x-5 text-[14px] font-semibold text-[#cdb6ff]"><span>AYNX TRADER / YOUR BRAND</span><span>01 / WHAT TRADERS USE</span></p>
              <h3 className="text-[clamp(22px,1.95vw,36px)] leading-[1.1] font-semibold tracking-[-.035em]">One screen. Every next move.</h3>
              <p className="mt-2 text-[clamp(15px,1.1vw,18px)] leading-[1.45] text-[#dfe4ee]">Help users follow prices, study charts and manage orders without jumping between tools.</p>
              <ul className="mt-3 flex list-none flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium text-white">{['Live watchlists', 'Chart tools', 'Order history'].map(item => <li key={item} className="flex items-center gap-2"><i className="size-2 rounded-full bg-[#63e6c8]" aria-hidden="true" />{item}</li>)}</ul>
            </div>
            <a href="/products/aynx-trader" className="inline-flex min-h-[46px] shrink-0 items-center rounded-[14px] bg-white px-5 text-[16px] font-semibold text-[#231a2e] [transition:background-color_.2s] hover:bg-[#e6dcfb] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:3px] motion-reduce:[transition:none]">View the platform</a>
          </div>
          <div className="min-h-0 flex-1 pr-[clamp(18px,1.9vw,34px)] pb-[clamp(12px,1.8svh,24px)] max-md:aspect-[760/320] max-md:flex-none"><WorkspaceArt /></div>
        </article>
        <article className="relative isolate flex min-h-0 flex-col justify-between gap-[clamp(8px,1.6svh,24px)] overflow-hidden rounded-[28px] bg-[#7543d6] p-[clamp(18px,1.9vw,34px)] text-white max-md:rounded-[22px]">
          <div className="absolute inset-0 -z-1 [background:radial-gradient(circle_at_100%_0%,#a67cf2,transparent_52%),radial-gradient(circle_at_0%_110%,#4a22a0,transparent_60%)]" aria-hidden="true" />
          <p className="relative text-[14px] leading-[1.35] font-semibold text-[#efe6ff]"><span className="block">YOUR ROADMAP / YOUR PRIORITIES</span><span className="block">02 / WHAT YOU DECIDE</span></p>
          <h3 className="text-[clamp(26px,min(2.5vw,5svh),46px)] leading-[1.04] font-semibold tracking-[-.04em] lg:[@media(max-height:800px)]:[&>br]:hidden">Your model.<br /> Your scope.</h3>
          <p className="relative text-[16px] leading-[1.45] text-[#f1eafd] lg:[@media(max-height:680px)]:text-[15px] lg:[@media(max-height:680px)]:leading-[1.35]">Centralized crypto exchange development begins with choices on custody, markets, fees and verification.</p>
          <ol className="grid md:max-lg:grid-cols-3 gap-[clamp(8px,1.6svh,30px)]">
            {steps.map(([name, icon], index) => (
              <li key={name} className="relative flex items-center gap-4">
                {index < 2 && <span className="md:max-lg:hidden absolute top-full left-[clamp(17px,2.6svh,23px)] h-[clamp(8px,1.6svh,30px)] w-0.5 bg-white/60" aria-hidden="true" />}
                <span className="grid size-[clamp(30px,5.4svh,48px)] lg:[@media(max-height:680px)]:size-[28px] shrink-0 place-items-center rounded-full bg-white text-[#6232c2]"><svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg></span>
                <span className="text-[clamp(17px,1.3vw,22px)] leading-[1.2] font-semibold tracking-[-.015em]">{name}</span>
              </li>
            ))}
          </ol>
          <a href="/contact" className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[14px] bg-[#1c1230] px-5 text-[16px] font-semibold [transition:background-color_.2s] hover:bg-[#33225a] focus-visible:[outline:2px_solid_#fff] focus-visible:[outline-offset:3px] motion-reduce:[transition:none]">Talk to our team</a>
        </article>
      </div>
    </section>
  );
}
