import { title, wrap } from './shared';

const modules = [
  ['Connect your ecosystem ', '[ 01 ] ↗', [
    ['Bring your accounts together', 'Connect master accounts and participating investor accounts within your brokerage workflow.'],
    ['Define your operating model', 'Discuss platform connectivity, account permissions and reporting needs with our team.'],
  ]],
  ['Configure your allocations ', '[ 02 ] ↗', [['Rules shaped around your setup', 'Define participation, allocation methods and fee structures to suit your brokerage model.']]],
  ['Monitor and manage ', '[ 03 ] ↗', [['Keep the full picture in view', 'Review strategy activity and investor reporting, then refine your workflows as your network grows.']]],
];

export default function Workflow() {
  return (
    <section className={`${wrap} scroll-mt-[125px]`} id="pamm-workflow" aria-labelledby="pamm-workflow-heading">
      <h2 id="pamm-workflow-heading" className={`${title} mb-[22px] scroll-mt-[125px] text-[#ba93f4]`}>Inside your PAMM ecosystem.</h2>
      <div className="grid grid-cols-[1.1fr_1fr] items-center gap-[clamp(28px,4vw,64px)] max-[50.0625rem]:grid-cols-[1fr] max-[50.0625rem]:gap-6 min-[43.8125rem]:max-[50.0625rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 bg-[radial-gradient(ellipse,#6e29c34d,transparent_65%)] py-[15px]"><img className="aspect-[1280/660] h-auto max-h-[340px] w-full rounded-[14px] border-4 border-[#403251] object-contain shadow-[0_25px_70px_#0008] [transform:perspective(1000px)_rotateY(6deg)_rotateZ(3deg)] max-[50.0625rem]:max-h-none max-[43.8125rem]:[transform:none]" src="/images/platform-overview.svg" alt="Illustrative multi-account dashboard with portfolio analytics" width="800" height="600" loading="lazy" /></div>
        <div className="min-w-0">
          {modules.map(([name, number, lessons], i) => (
            <details key={number} className="group border-t border-[#35293f] py-[15px]" open={i === 0}>
              <summary className="flex cursor-pointer list-none justify-between gap-5 text-[16px] group-open:mb-5 focus-visible:outline-2 focus-visible:outline-offset-5 focus-visible:outline-[#c1f943] [&::-webkit-details-marker]:hidden">{name}<span className="text-[13px] whitespace-nowrap text-[#a87adf]">{number}</span></summary>
              {lessons.map(([heading, body]) => (
                <article key={heading} className="mt-3 rounded-[6px] border border-[#392547] px-[18px] py-3.5">
                  <h3 className="mb-[9px] text-[13px]">{heading}</h3>
                  <p className="text-[12px] leading-[1.7] text-[#aaa7b7]">{body}</p>
                </article>
              ))}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
