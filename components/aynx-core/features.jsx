import { h2, lead, section, wrap } from './ui';

const features = [
  ['Client profiles', 'Contact details, documents, accounts and history open together.', 'working', 'Two colleagues working at laptops.'],
  ['Verification', 'Review documents beside the profile and record each decision.', 'notes', 'Two people going through paperwork together.'],
  ['Deposits and withdrawals', 'Follow each request from submission to approval.', 'card', 'A person holding a bank card next to a laptop.'],
  ['Introducing brokers', 'See partner networks and how commission flows.', 'handshake', 'A handshake between two partners.'],
  ['Trading accounts', 'Open, group and review accounts without leaving the client.', 'security', 'A person checking a phone beside a laptop.'],
  ['Reports', 'Turn daily activity into a view you can act on.', 'analytics', 'Charts on a laptop screen.'],
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="core-features-heading" className={`${section} scroll-mt-28`}>
      <div className={wrap}>
        <h2 id="core-features-heading" className={`${h2} max-w-[720px]`}>Everything your desk touches each day</h2>
        <p className={`${lead} text-(--brand-muted)`}>Six tools that share one client record. No exporting from one system to paste into another.</p>
        <div className="mt-12 grid grid-cols-3 gap-x-6 gap-y-12 max-lg:grid-cols-2 max-md:grid-cols-[minmax(0,1fr)] max-md:gap-y-9">
          {features.map(([title, text, file, alt]) => (
            <article key={title} className="group">
              <div className="overflow-hidden rounded-[24px] max-md:rounded-[18px]">
                <img className="block aspect-4/3 w-full object-cover [transition:scale_.5s] group-hover:scale-105 motion-reduce:[transition:none]" src={`/images/core/${file}.jpg`} alt={alt} width="1200" height="900" loading="lazy" decoding="async" />
              </div>
              <h3 className="mt-5 text-[22px] leading-tight font-bold tracking-[-.02em]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-(--brand-muted)">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
