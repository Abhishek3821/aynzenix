const card = 'relative isolate overflow-hidden rounded-[30px] border [box-shadow:inset_0_2px_1px_#ffffff2b] max-lg:rounded-[24px]';
const sideCard = `${card} border-[#b899f526] bg-(--brand-surface)`;

export default function Project() {
  return (
    <section id="contact" aria-label="Build your next trading experience" className="relative z-2 grid min-h-svh place-items-center bg-(--brand-background) px-[clamp(22px,4vw,72px)] py-[clamp(28px,5svh,56px)] text-[#f5f4f7] max-lg:px-[26px] max-lg:py-[34px] max-md:min-h-0 max-md:px-[18px] max-md:pt-[30px] max-md:pb-[46px] max-[23.1875rem]:px-3.5">
      <div className="grid h-[min(78svh,690px)] min-h-[540px] w-full max-w-[1480px] grid-cols-[1.32fr_1fr] gap-[19px] max-lg:min-h-[520px] max-lg:grid-cols-[1.12fr_1fr] max-lg:gap-3.5 max-md:h-auto max-md:min-h-0 max-md:max-w-[560px] max-md:grid-cols-[1fr]">
        <article data-reveal="left" data-tilt className={`${card} flex flex-col items-center border-[#ffffff22] px-[34px] pt-[clamp(30px,4svh,46px)] [background:radial-gradient(ellipse_at_27%_0,#7543d61f,transparent_66%),var(--brand-surface)] max-lg:px-6 max-lg:pt-[30px] max-md:min-h-[445px]`}>
          <p className="flex items-center gap-2 rounded-[30px] border border-[#ffffff08] bg-[#ffffff03] px-[11px] py-[7px] text-[10px] leading-[1.3] text-[#afacb5] max-[23.1875rem]:text-[9px]"><span className="size-[5px] rounded-[50%] bg-(--brand-cyan) [box-shadow:0_0_10px_#3acac855]" aria-hidden="true" /> Your next chapter starts here</p>
          <h2 className="mt-[18px] text-center text-[clamp(23px,2.2vw,34px)] leading-[1.25] font-medium tracking-[-.8px] text-[#f1eff4] max-md:text-[28px] max-[23.1875rem]:text-[25px]">Built for <span className="text-(--brand-violet)">bold ideas.</span></h2>
          <a className="mt-[23px] inline-flex items-center gap-[13px] rounded-[30px] border border-[#b899f538] bg-(--brand-raised) px-[19px] py-[13px] text-[10px] font-semibold text-[#e9e6ed] [box-shadow:inset_0_1px_1px_#ffffff1f,0_4px_8px_#0005] [transition:border-color_.2s,box-shadow_.2s] motion-reduce:[transition:none] [&:hover]:border-(--brand-violet) [&:hover]:[box-shadow:0_4px_18px_#7543d620]" href="#broker-platform">Explore the platform <span aria-hidden="true">↗</span></a>
          <div className="relative isolate mt-[34px] min-h-[200px] w-full flex-1 overflow-hidden rounded-t-[27px] bg-[#3b2961] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(140deg,#7543d638,#3acac81a)] max-md:mt-7 max-md:min-h-[230px] max-md:rounded-t-[22px]">
            <img data-pan className="absolute inset-0 h-full w-full object-cover object-[center_44%] mix-blend-luminosity select-none [-webkit-user-drag:none] [filter:grayscale(1)_contrast(1.12)_brightness(.8)]" src="/images/project-team.jpg" alt="A team collaborating around a laptop in a shared workspace." width="1200" height="720" loading="lazy" decoding="async" draggable={false} />
          </div>
        </article>
        <div className="grid min-h-0 min-w-0 grid-rows-[1fr_1fr] gap-[19px] max-lg:gap-3.5 max-md:grid-rows-[235px_225px]">
          <article data-reveal="right" data-tilt className={`${sideCard} flex flex-col justify-between px-[30px] pt-[31px] pb-[27px] max-lg:px-[23px] max-lg:py-[26px] max-md:p-[26px]`}>
            <p className="text-[clamp(11px,1.05vw,15px)] leading-[1.65] text-[#bbb7c0] max-md:text-[12px]">One connected trading experience.<br />Six ways to explore what matters.</p>
            <div className="mt-7 flex items-end justify-between gap-5 max-lg:gap-3">
              <div>
                <div className="flex gap-[3px]" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="grid size-[19px] place-items-center bg-[#626067] text-[15px] leading-none text-[#fff] max-lg:size-[15px] max-lg:text-[12px] max-md:size-[18px] max-md:text-[14px]">★</span>)}
                </div>
                <p className="mt-[9px] text-[8px] text-[#716e79]">Every detail, considered.</p>
              </div>
              <div className="flex flex-col items-end">
                <strong className="text-[clamp(78px,8.4vw,132px)] leading-[.84] font-light tracking-[-7px] max-lg:text-[85px] max-md:text-[103px]">06</strong>
                <span className="mt-[15px] pr-[3px] text-[7px] tracking-[1.7px] text-[#6f6b77]">FEATURE VIEWS</span>
              </div>
            </div>
          </article>
          <article data-reveal="right" data-tilt className={`${sideCard} grid grid-cols-[.8fr_1.45fr] items-center gap-6 p-7 max-lg:grid-cols-[.7fr_1.3fr] max-lg:gap-4 max-lg:p-[22px] max-md:grid-cols-[115px_1fr] max-md:gap-[23px] max-md:p-6 max-[23.1875rem]:grid-cols-[95px_1fr] max-[23.1875rem]:gap-4 max-[23.1875rem]:p-5`}>
            <div className="grid h-full min-h-[150px] place-items-center overflow-hidden rounded-[20px] border border-[#b49ad226] [background:radial-gradient(ellipse_at_50%_35%,#5543703b,transparent_80%),#14111c] max-lg:min-h-[130px] max-lg:rounded-[15px] max-md:min-h-0">
              <img className="block h-auto w-full max-w-[170px] object-contain p-2.5 max-[23.1875rem]:p-1.5" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix Technology Limited" width="1024" height="1024" loading="lazy" decoding="async" />
            </div>
            <div>
              <span className="block h-[29px] [font-family:Georgia,serif] text-[56px] leading-[.6] font-bold text-[#f4f1f8]" aria-hidden="true">“</span>
              <blockquote className="text-[clamp(12px,1.08vw,16px)] leading-[1.6] tracking-[-.2px] text-[#ccc7d2] max-lg:text-[12px] max-md:text-[13px] max-[23.1875rem]:text-[12px]">Good trading technology should feel clear, connected, and effortless.</blockquote>
              <p className="mt-[25px] flex flex-wrap items-center gap-x-2 gap-y-[3px] text-[8px] leading-[1.5] text-[#827d8b] max-lg:mt-[17px]"><strong className="text-[9px] font-semibold text-[#d4cfdc]">Aynzenix</strong><span aria-hidden="true">|</span> Our approach</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
