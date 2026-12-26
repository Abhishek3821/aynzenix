import { heading, text, wrap } from './shared';

const cards = [
  ['vortex-institutional', 'Modern institutional business environment', 'Built for ', 'brokerages', 'Bring investor accounts, money managers and allocation controls together in your brokerage ecosystem.', '/contact', 'Discuss your setup ↗'],
  ['vortex-terminal', 'Trading terminal for money manager workflows', 'Made for ', 'money managers', 'Manage strategies from a master account with proportional allocation across participating investors.', '#pamm-workflow', 'Explore the workflow ↗'],
  ['vortex-city', 'City skyline representing a connected investor ecosystem', 'Clarity for ', 'every investor', 'Give investors a clear view of their allocations, account activity and strategy performance.', '#pamm-benefits', 'Discover the benefits ↗'],
];

const values = [
  ['◎', 'Precise ', 'allocation', 'Configurable distribution methods.'],
  ['▥', 'Connected ', 'operations', 'Bring your broker tools together.'],
  ['◇', 'Flexible ', 'architecture', 'Shape the system around your needs.'],
  ['⊕', 'Global ', 'perspective', 'One experience across your network.'],
];

export default function Features() {
  return (
    <section className="scroll-mt-[125px] [background:radial-gradient(ellipse_at_50%_100%,#203c7755,transparent_60%),#0c1428]" id="pamm-features" aria-labelledby="pamm-built-heading">
      <div className={wrap}>
        <div className="grid grid-cols-[repeat(3,1fr)] gap-[clamp(14px,1.5vw,24px)] max-[33.8125rem]:grid-cols-[1fr] max-[33.8125rem]:gap-3.5">
          {cards.map(([image, alt, first, second, body, href, link]) => (
            <article key={image} className="flex min-w-0 flex-col overflow-hidden border border-[#354766] bg-[linear-gradient(145deg,#1c3153,#101c36)]">
              <img className="block h-[clamp(130px,20vh,190px)] w-full object-cover max-[33.8125rem]:h-[170px]" src={`/images/${image}.jpg`} alt={alt} width="600" height="400" loading="lazy" />
              <div className="flex flex-1 flex-col px-6 py-5 max-[50.0625rem]:p-4 max-[33.8125rem]:p-[18px]">
                <h3 className="mb-2.5 text-[22px] leading-[1.2] font-normal max-[50.0625rem]:text-[19px] max-[33.8125rem]:text-[22px]">{first}<br className="max-[33.8125rem]:hidden" />{second}</h3>
                <p className={`${text} mb-4 min-h-0 text-[13px]`}>{body}</p>
                <a className="mt-auto text-[12px] text-[#e0e8fa] underline-offset-6" href={href}>{link}</a>
              </div>
            </article>
          ))}
        </div>
        <h2 id="pamm-built-heading" className={`${heading} mt-7 mb-6 scroll-mt-[125px] font-[Georgia,serif] text-[clamp(26px,2.5vw,36px)]`}>Purpose-built technology. A connected investment experience.</h2>
        <div className="grid grid-cols-[repeat(4,1fr)] gap-[26px] max-[50.0625rem]:grid-cols-[repeat(2,1fr)] max-[33.8125rem]:grid-cols-[repeat(2,minmax(0,1fr))] max-[33.8125rem]:gap-x-3.5 max-[33.8125rem]:gap-y-[22px]">
          {values.map(([mark, first, second, body]) => (
            <div key={second} className="flex gap-3.5 max-[33.8125rem]:gap-2">
              <span className="text-[27px] text-[#acbeec]" aria-hidden="true">{mark}</span>
              <div>
                <h3 className="mb-[9px] text-[17px] font-normal max-[33.8125rem]:text-[15px]">{first}<br className="max-[33.8125rem]:hidden" />{second}</h3>
                <p className={`${text} text-[12px]`}>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
