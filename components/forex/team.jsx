import EditorialLink, { lightTone } from './editorial-link';
import { eyebrow } from './eyebrow';

const item = 'm-0 min-h-0 min-w-0 overflow-hidden rounded-[17px] max-md:col-auto max-md:row-auto max-md:rounded-[13px]';
const note = `${item} flex flex-col justify-between gap-[15px] px-[17px] py-[19px] md:max-[68.8125rem]:px-3 md:max-[68.8125rem]:py-4 max-md:px-[17px] max-md:py-5 max-[23.1875rem]:px-[13px] max-[23.1875rem]:py-4`;
const noteTitle = 'text-[clamp(15px,1.25vw,21px)] leading-[1.12] font-medium tracking-[-.5px] md:max-[68.8125rem]:text-[16px] max-md:text-[20px] max-[23.1875rem]:text-[18px]';
const noteText = 'text-[clamp(9px,.7vw,11px)] leading-[1.6] text-(--brand-muted) md:max-[68.8125rem]:text-[9px] max-md:text-[11px] max-[23.1875rem]:text-[10px]';

function Portrait({ className, src, alt, caption }) {
  return (
    <figure className={`${item} relative bg-(--brand-purple-soft) ${className}`}>
      <img className="block h-full w-full object-cover object-[center_25%] [filter:saturate(.65)]" src={src} alt={alt} width="650" height="1000" loading="lazy" decoding="async" />
      <figcaption className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-1.5 rounded-[20px] bg-[#fbf9fff0] px-2.5 py-[9px] text-[8px] text-(--brand-ink) md:max-[68.8125rem]:right-1.5 md:max-[68.8125rem]:left-1.5 md:max-[68.8125rem]:p-[7px] md:max-[68.8125rem]:text-[6px] max-md:text-[7px] max-[23.1875rem]:p-[7px] max-[23.1875rem]:text-[6px]">{caption}<span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[50%] bg-(--brand-primary) text-[10px] text-[white] max-[23.1875rem]:h-[15px] max-[23.1875rem]:w-[15px]" aria-hidden="true">↗</span></figcaption>
    </figure>
  );
}

export default function Team() {
  return (
    <section className="grid grid-cols-[.9fr_1.25fr] gap-[clamp(35px,7vw,120px)] border-t border-t-(--brand-border) bg-(--brand-paper) px-[clamp(18px,3vw,55px)] py-[clamp(45px,6vw,90px)] text-(--brand-ink) md:max-[68.8125rem]:grid-cols-[.8fr_1.3fr] md:max-[68.8125rem]:gap-[30px] max-md:grid-cols-[1fr] max-md:gap-[29px] max-md:px-2 max-md:pt-[38px] max-md:pb-12" aria-labelledby="fx-team-heading">
      <div className="flex flex-col items-start justify-between gap-[45px] pt-2.5 pb-[5px] max-md:gap-[25px] max-md:p-0">
        <div>
          <p className={`${eyebrow} text-(--brand-purple-ink)`}>PEOPLE. TECHNOLOGY. POSSIBILITY.</p>
          <h2 id="fx-team-heading" className="mt-[23px] text-[clamp(38px,4.3vw,70px)] leading-[1.02] font-medium tracking-[-2.7px] md:max-[68.8125rem]:text-[42px] max-md:mt-4 max-md:text-[clamp(38px,9vw,58px)] max-md:tracking-[-1.9px]">Build your<br />next chapter.<br /><span className="text-(--brand-purple-ink)">Together.</span></h2>
        </div>
        <div>
          <p className="max-w-[345px] text-[13px] leading-[1.8] text-(--brand-muted) max-md:max-w-[470px] max-md:text-[12px]">Your ambition deserves a connected approach. Bring the right trading technology, ideas, and expertise into your brokerage journey.</p>
          <EditorialLink className={`${lightTone} mt-[23px] gap-6 pl-[22px] text-[10px]`} href="/contact">Discuss your brokerage</EditorialLink>
          <span className="mt-4 block text-[8px] text-(--brand-muted)">A shared vision. The Aynzenix approach.</span>
        </div>
      </div>
      <div className="grid h-[clamp(490px,62svh,650px)] min-w-0 grid-cols-[1fr_1fr_1fr] grid-rows-[repeat(3,1fr)] gap-3.5 md:max-[68.8125rem]:h-[520px] md:max-[68.8125rem]:gap-2.5 max-md:h-auto max-md:grid-cols-[repeat(2,1fr)] max-md:grid-rows-[repeat(3,200px)] max-md:gap-3 max-[23.1875rem]:grid-rows-[repeat(3,210px)] max-[23.1875rem]:gap-[9px]">
        <Portrait className="col-[1] row-[1/3]" src="/images/style-yellow.jpg" alt="A thoughtful professional portrait in warm studio light." caption="Fresh perspectives." />
        <article className={`${note} col-[1] row-[3] bg-[#e8def8]`}><h3 className={noteTitle}>A connected<br />ecosystem.</h3><p className={noteText}>Platforms, operations, and integrations. Considered together, from the start.</p></article>
        <article className={`${note} col-[2] row-[1] bg-(--brand-cyan-soft)`}><h3 className={noteTitle}>Made to<br />adapt.</h3><p className={noteText}>Shape your setup around your vision, with room for your next chapter.</p></article>
        <Portrait className="col-[2] row-[2/4]" src="/images/style-blue.jpg" alt="A professional portrait in a tailored suit." caption="Ideas into action." />
        <Portrait className="col-[3] row-[1]" src="/images/style-green.jpg" alt="A creative portrait with purple and blue lighting." caption="A broader outlook." />
        <article className={`${note} relative col-[3] row-[2/4] bg-[#ded5f1]`}><span className="text-[30px] font-semibold tracking-[-2px] text-[#7543d629]" aria-hidden="true">AYNX</span><h3 className={noteTitle}>Good technology.<br />A considered<br />partnership.</h3><p className={noteText}>Built around the way your business moves forward.</p></article>
      </div>
    </section>
  );
}
