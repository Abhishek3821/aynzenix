const card = 'relative isolate overflow-hidden rounded-[30px] border [box-shadow:inset_0_2px_1px_#ffffff2b] max-lg:rounded-[24px]';
const sideCard = `${card} border-[#b899f526] bg-(--brand-surface)`;

export default function Project() {
  return (
    <section id="contact" aria-labelledby="project-heading" className="relative z-2 grid min-h-svh place-items-center bg-(--brand-background) px-[clamp(22px,4vw,72px)] py-[clamp(28px,5svh,56px)] text-[#f5f4f7] max-lg:px-[26px] max-lg:py-[34px] max-md:min-h-0 max-md:px-[18px] max-md:pt-[30px] max-md:pb-[46px] max-[23.1875rem]:px-3.5">
      <div className="grid h-[min(78svh,690px)] min-h-[540px] w-full max-w-[1480px] grid-cols-[1.32fr_1fr] gap-[19px] max-lg:min-h-[520px] max-lg:grid-cols-[1.12fr_1fr] max-lg:gap-3.5 max-md:h-auto max-md:min-h-0 max-md:max-w-[560px] max-md:grid-cols-[1fr]">
        <article data-reveal="left" data-tilt className={`${card} flex flex-col items-center border-[#ffffff22] px-[34px] pt-[clamp(30px,4svh,46px)] [background:radial-gradient(ellipse_at_27%_0,#7543d61f,transparent_66%),var(--brand-surface)] max-lg:px-6 max-lg:pt-[30px] max-md:min-h-[445px]`}>
          <h2 id="project-heading" className="text-center text-[clamp(30px,3.2vw,54px)] leading-[1.1] font-medium tracking-[-.04em] text-balance text-[#f1eff4]">Bring Us Your <span className="text-(--brand-violet)">Blueprint</span></h2>
          <p className="mt-4 max-w-[34em] text-center text-[clamp(15px,1.15vw,19px)] leading-[1.55] text-pretty text-[#bbb7c0]">Whether it is a full exchange or one stubborn gap, tell Aynzenix Technology Limited what you need.</p>
          <a className="mt-[23px] inline-flex items-center gap-[13px] rounded-[30px] border border-[#b899f538] bg-(--brand-raised) px-[19px] py-[13px] text-[14px] font-semibold text-[#e9e6ed] [box-shadow:inset_0_1px_1px_#ffffff1f,0_4px_8px_#0005] [transition:border-color_.2s,box-shadow_.2s] motion-reduce:[transition:none] [&:hover]:border-(--brand-violet) [&:hover]:[box-shadow:0_4px_18px_#7543d620]" href="/contact">Contact Us <span aria-hidden="true">↗</span></a>
          <div className="relative isolate mt-[34px] min-h-[200px] w-full flex-1 overflow-hidden rounded-t-[27px] bg-[#3b2961] after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(140deg,#7543d638,#3acac81a)] max-md:mt-7 max-md:min-h-[230px] max-md:rounded-t-[22px]">
            <img data-pan className="absolute inset-0 h-full w-full object-cover object-[center_44%] mix-blend-luminosity select-none [-webkit-user-drag:none] [filter:grayscale(1)_contrast(1.12)_brightness(.8)]" src="/images/project-team.jpg" alt="A team collaborating around a laptop in a shared workspace." width="1200" height="720" loading="lazy" decoding="async" draggable={false} />
          </div>
        </article>
        <div className="grid min-h-0 min-w-0 grid-rows-[1fr_1fr] gap-[19px] max-lg:gap-3.5 max-md:grid-rows-[235px_225px]">
          <article data-reveal="right" data-tilt className={`${sideCard} flex flex-col justify-end px-[30px] pt-[31px] pb-[30px] max-lg:px-[23px] max-lg:py-[26px]`}>
            <p className="text-[clamp(18px,1.75vw,28px)] leading-[1.35] tracking-[-.02em] text-pretty text-[#dcd6e4]">We can act as your turnkey brokerage technology partner, including all in one brokerage software for new brokers.</p>
          </article>
          <div data-reveal="right" data-tilt className={`${sideCard} grid place-items-center p-7 [background:radial-gradient(ellipse_at_50%_35%,#5543703b,transparent_80%),#14111c]`}>
            <img className="absolute inset-0 m-auto h-[80%] w-[80%] object-contain" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix Technology Limited" width="1024" height="1024" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
