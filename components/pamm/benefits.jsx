import { kicker, text, title, wrap } from './shared';

const benefits = [
  ['ALLOCATION', 'Configure proportional distribution around your account structure and investor participation.', '✳'],
  ['ANALYTICS', 'Review strategy performance, account activity and investor participation in one place.', '◎'],
  ['OPERATIONS', 'Connect reporting and account workflows to your wider brokerage infrastructure.', '▤'],
];

export default function Benefits() {
  return (
    <section className={`${wrap} grid scroll-mt-[125px] grid-cols-[1fr_1fr] items-center gap-[clamp(28px,4vw,64px)] max-[50.0625rem]:grid-cols-[1fr] max-[50.0625rem]:gap-6 min-[43.8125rem]:max-[50.0625rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[43.8125rem]:max-[50.0625rem]:gap-[22px]`} id="pamm-benefits" aria-labelledby="pamm-benefits-heading">
      <div className="min-w-0">
        <span className={kicker}>The tools behind the experience</span>
        <h2 id="pamm-benefits-heading" className={`${title} mb-[22px] scroll-mt-[125px] text-[#ba93f4] min-[43.8125rem]:max-[50.0625rem]:text-[30px]`}>More control.<br />A clearer picture.</h2>
        {benefits.map(([name, body, mark]) => (
          <article key={name} className="mt-2.5 flex items-center justify-between gap-[18px] rounded-[6px] border border-[#392547] px-5 py-4 min-[43.8125rem]:max-[50.0625rem]:p-3.5">
            <div>
              <h3 className="mb-[7px] text-[13px] tracking-[.7px]">{name}</h3>
              <p className="max-w-[480px] text-[12px] leading-normal text-[#aaa7b7]">{body}</p>
            </div>
            <span className="text-[30px] text-[#ba93f4]" aria-hidden="true">{mark}</span>
          </article>
        ))}
      </div>
      <div className="min-w-0">
        <img className="mt-[18px] mb-7 block aspect-[1280/660] h-auto max-h-[290px] w-full rounded-[18px] border-5 border-[#393046] object-contain shadow-[0_15px_70px_#6725bd38] [transform:perspective(1000px)_rotateY(-6deg)_rotateZ(-3deg)] max-[50.0625rem]:mt-0 max-[50.0625rem]:mb-5 max-[50.0625rem]:max-h-none max-[43.8125rem]:[transform:none]" src="/images/platform-chart.svg" alt="Illustrative trading dashboard showing market charts and performance information" width="800" height="600" loading="lazy" />
        <article className="rounded-[5px] bg-[#7136ba] p-[23px]">
          <h3 className="mb-[9px] text-[13px]">THE BIGGER PICTURE</h3>
          <p className={`${text} text-[13px] text-[#dfc7fc]!`}>A connected workspace for managers, investors and the teams behind your brokerage.</p>
        </article>
      </div>
    </section>
  );
}
