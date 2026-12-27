import { body, dark, inner, screen, slide, swipe, title } from './shared';

const cards = [
  ['vortex-institutional', 'Modern institutional business buildings', 'Built for brokerages', 'Investor accounts, money managers and allocation controls together in your brokerage ecosystem.', '/contact', 'Discuss your setup'],
  ['core/signup', 'Money manager working on a laptop', 'Made for money managers', 'Manage strategies from a master account with proportional allocation across participating investors.', '#pamm-workflow', 'Explore the workflow'],
  ['vortex-city', 'City street representing a connected investor network', 'Clarity for every investor', 'A clear view of allocations, account activity and strategy performance.', '#pamm-benefits', 'See the benefits'],
];

const values = [
  ['Precise allocation', 'Configurable distribution methods.'],
  ['Connected operations', 'Your broker tools, brought together.'],
  ['Flexible architecture', 'Shaped around your needs.'],
  ['Global perspective', 'One experience across your network.'],
];

export default function Features() {
  return (
    <section className={`${screen} ${dark}`} id="pamm-features" aria-labelledby="pamm-built-heading">
      <div className={inner}>
        <h2 id="pamm-built-heading" className={title}>Purpose-built for all three sides of PAMM.</h2>
        <div className={`${swipe} mt-[clamp(12px,3svh,32px)] flex-1 gap-4 md:grid md:grid-cols-3`}>
          {cards.map(([image, alt, name, text, href, link]) => (
            <article key={image} className={`${slide} relative flex min-h-[270px] min-w-0 flex-col justify-end overflow-hidden rounded-[22px] border border-(--pm-line)`}>
              <img className="absolute inset-0 h-full w-full object-cover" src={`/images/${image}.jpg`} alt={alt} width="600" height="400" loading="lazy" />
              <div className="relative bg-[linear-gradient(transparent,#0b0c14e6_32%,#0b0c14)] p-[clamp(16px,1.8vw,28px)] pt-20">
                <h3 className="text-[clamp(18px,1.8vw,28px)] leading-[1.2]">{name}</h3>
                <p className={`${body} mt-2`}>{text}</p>
                <a className="mt-3 inline-block text-[13px] text-(--brand-violet) underline underline-offset-4" href={href}>{link}</a>
              </div>
            </article>
          ))}
        </div>
        <dl className="mt-[clamp(12px,3svh,32px)] grid grid-cols-4 gap-x-4 gap-y-3 max-md:grid-cols-2">
          {values.map(([name, text]) => (
            <div key={name} className="border-t-2 border-(--brand-primary) pt-3">
              <dt className="text-[clamp(14px,1.2vw,18px)]">{name}</dt>
              <dd className={`${body} mt-1 text-[12px]!`}>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
