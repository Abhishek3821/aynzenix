import { body, dark, inner, screen, slide, swipe, title } from './shared';

const cards = [
  ['vortex-institutional', 'Modern institutional business buildings', 'For your brokerage', 'PAMM account management for forex brokers, with programmes, permissions and managers under one roof.', '/contact', 'Plan your programme'],
  ['core/signup', 'Money manager working on a laptop', 'For money managers', 'Focus on the strategy. Trade the master account and let allocation run in the background.', '#pamm-workflow', 'Follow a trade'],
  ['vortex-city', 'City street representing a connected investor network', 'For investors', 'A PAMM investor portal for brokers to show clients their share, history and fees.', '#pamm-benefits', 'Explore investor views'],
];

const values = [
  ['Fair distribution', 'Each result matched to a share.'],
  ['Fewer manual tasks', 'Less reconciling for your team.'],
  ['Adaptable setup', 'Rules that suit your model.'],
  ['Room to grow', 'Add managers as demand builds.'],
];

export default function Features() {
  return (
    <section className={`${screen} ${dark}`} id="pamm-features" aria-labelledby="pamm-built-heading">
      <div className={inner}>
        <h2 id="pamm-built-heading" className={title}>PAMM account software for every side.</h2>
        <div className={`${swipe} mt-[clamp(12px,3svh,32px)] flex-1 gap-4 md:grid md:grid-cols-3`}>
          {cards.map(([image, alt, name, text, href, link]) => (
            <article key={image} className={`${slide} relative flex min-h-[270px] min-w-0 flex-col justify-end overflow-hidden rounded-[22px] border border-(--pm-line)`}>
              <img className="absolute inset-0 h-full w-full object-cover" src={`/images/${image}.jpg`} alt={alt} width="600" height="400" loading="lazy" />
              <div className="relative bg-[linear-gradient(transparent,#0b0c14e6_32%,#0b0c14)] p-[clamp(16px,1.8vw,28px)] pt-20">
                <h3 className="text-[clamp(18px,1.8vw,28px)] leading-[1.2]">{name}</h3>
                <p className={`${body} mt-2`}>{text}</p>
                <a className="mt-3 inline-block text-[15px] text-(--brand-violet) underline underline-offset-4" href={href}>{link}</a>
              </div>
            </article>
          ))}
        </div>
        <dl className="mt-[clamp(12px,3svh,32px)] grid grid-cols-4 gap-x-4 gap-y-3 max-md:grid-cols-2">
          {values.map(([name, text]) => (
            <div key={name} className="border-t-2 border-(--brand-primary) pt-3">
              <dt className="text-[clamp(16px,1.2vw,19px)] font-semibold">{name}</dt>
              <dd className={`${body} mt-1 text-[15px]! leading-[1.45]!`}>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
