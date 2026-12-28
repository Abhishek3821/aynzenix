import { h2, section, wrap } from './ui';

const teams = [
  ['Operations', 'New accounts and funding requests arrive in one queue, with the client’s history a click away. Notes stay with the client when the shift changes.', 'office', 'People working together at a long desk in an open office.'],
  ['Compliance', 'Documents sit beside the profile, so reviewers see the whole picture before they decide. Reminders point out documents that are about to expire.', 'documents', 'Hands sorting documents next to a calculator.'],
  ['Sales and partners', 'See each introducing broker, their clients and who has gone quiet. Every follow-up belongs to a named person.', 'handshake', 'Two people shaking hands across a table.'],
];

export default function Teams() {
  return (
    <section aria-labelledby="core-teams-heading" className={`${section} bg-white`}>
      <div className={wrap}>
        <h2 id="core-teams-heading" className={`${h2} max-w-[12em]`}>One record, seen from three desks</h2>
        <div className="mt-[clamp(32px,4.5vw,64px)]">
          {teams.map(([name, text, image, alt]) => (
            <article key={name} className="grid grid-cols-[1fr_1.1fr_.9fr] items-center gap-[clamp(20px,4vw,64px)] border-t border-(--brand-border) py-[clamp(24px,2.6vw,38px)] max-lg:grid-cols-[1fr_1fr] max-md:grid-cols-[minmax(0,1fr)] max-md:gap-4">
              <h3 className="text-[clamp(26px,2.9vw,42px)] leading-[1.05] font-bold tracking-[-.035em] text-(--brand-purple-ink) max-lg:col-span-2 max-md:col-span-1">{name}</h3>
              <p className="max-w-[34em] text-[clamp(15px,1.2vw,17px)] leading-[1.7] text-pretty text-(--brand-muted)">{text}</p>
              <img className="block aspect-[16/10] w-full rounded-[18px] object-cover" src={`/images/core/${image}.jpg`} alt={alt} width="1200" height="900" loading="lazy" decoding="async" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
