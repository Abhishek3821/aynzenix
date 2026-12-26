import { button, eyebrow, hero, light, overlay, page } from './styles';

const bars = [
  ['40%', 'Workspace A', '88%', 'bg-[#ac94d0]'],
  ['35%', 'Workspace B', '70%', 'bg-[#70bbb9]'],
  ['25%', 'Workspace C', '45%', 'bg-(--brand-primary)'],
];

export default function MamHero() {
  return (
    <main className={page}>
      <section aria-labelledby="mam-heading" className={`${hero} ${overlay} h-(--hc-h) bg-(--brand-surface) text-white after:z-0 after:[background:linear-gradient(90deg,#171323dd,#17132388_40%,#17132308),linear-gradient(transparent_35%,#151020b3)] max-md:h-[850px] max-md:after:[background:linear-gradient(#171323a1,#17132355_48%,#171323a1)]`}>
        <img className="absolute inset-0 h-full w-full object-cover object-center saturate-[.55] max-md:object-[60%_center]" src="/images/project-team.jpg" alt="A team working together around a trading technology workspace." width="1200" height="720" fetchPriority="high" />
        <div className="absolute bottom-[14%] left-[45px] z-1 w-[53%] max-w-[760px] md:max-[68.8125rem]:left-[30px] md:max-[68.8125rem]:w-[51%] max-md:top-12 max-md:right-6 max-md:bottom-auto max-md:left-6 max-md:w-auto">
          <span className={`${eyebrow} text-[#d2bdf0]`}>MAM / MULTI-ACCOUNT MANAGEMENT</span>
          <h1 id="mam-heading" className="mt-[22px] text-[clamp(43px,5vw,86px)] leading-[1.03] font-medium tracking-[-.055em] md:max-[68.8125rem]:text-[51px] max-md:mt-5 max-md:text-[clamp(44px,10vw,66px)]">Built for your<br /><span className="text-[#dbd0ec]">bigger picture.</span></h1>
          <p className="mt-[25px] max-w-[450px] text-[13px] leading-[1.8] text-[#c5bdce] md:max-[68.8125rem]:text-[12px] max-md:mt-[21px] max-md:text-[12px]">Bring multiple accounts into a more considered view. A connected approach to the way your brokerage manages its next move.</p>
          <a className={`${button} ${light} mt-[29px] max-md:mt-[23px]`} href="/contact">Explore MAM with Aynzenix <span aria-hidden="true">↗</span></a>
        </div>
        <figure className="absolute right-[30px] bottom-[30px] z-1 w-[clamp(250px,26vw,390px)] rounded-[20px] border border-white bg-[#fbfafff0] p-6 text-(--brand-ink) md:max-[68.8125rem]:right-[23px] md:max-[68.8125rem]:bottom-[23px] md:max-[68.8125rem]:w-[245px] md:max-[68.8125rem]:p-[19px] max-md:right-5 max-md:bottom-5 max-md:left-5 max-md:w-auto max-md:p-[22px]">
          <figcaption className="flex items-center justify-between gap-[15px] text-[15px] font-medium">Account overview <span className="rounded-[10px] bg-(--brand-purple-soft) px-[7px] py-[5px] text-[6px] text-(--brand-purple-ink)">DEMO</span></figcaption>
          <p className="mt-2.5 text-[8px] text-(--brand-muted)">A connected management perspective.</p>
          <div className="mt-[35px] mb-8 flex h-[125px] items-end justify-around gap-5 border-b border-b-(--brand-border)" aria-label="Illustrative allocation: workspace A 40 percent, workspace B 35 percent, workspace C 25 percent.">
            {bars.map(([share, label, height, color]) => (
              <span key={label} className="relative block h-(--bar-height) flex-1" style={{ '--bar-height': height }}>
                <strong className="absolute -top-[22px] right-0 left-0 text-center text-[9px] font-medium">{share}</strong>
                <i className={`absolute inset-0 block rounded-t-[5px] ${color}`} />
                <small className="absolute -right-2 -bottom-5 -left-2 text-center text-[7px] text-(--brand-muted)">{label}</small>
              </span>
            ))}
          </div>
          <span className="block text-[5px] leading-[1.6] tracking-[.5px] text-(--brand-muted)">ILLUSTRATIVE ALLOCATION. NOT PERFORMANCE DATA.</span>
        </figure>
      </section>
    </main>
  );
}
