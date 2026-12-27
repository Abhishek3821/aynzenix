import { h2, section, wrap } from './ui';

// Tabs built from radio buttons, so they work without JavaScript.
const teams = [
  { id: 'ops', label: 'Operations', title: 'Keep requests moving', text: 'New accounts and funding requests arrive in one queue, with the client’s history a click away.', points: ['One queue for accounts and funding', 'Notes that travel with the client', 'Clear hand-over between shifts'], image: ['office', 'People working together at a long desk in an open office.'], stat: ['24', 'open requests'], show: 'group-has-[#kx-r-ops:checked]/teams:grid' },
  { id: 'comp', label: 'Compliance', title: 'Know what has been checked', text: 'Documents sit beside the profile, so reviewers see the whole picture before they decide.', points: ['Open verifications at a glance', 'A record of each decision', 'Reminders for expiring documents'], image: ['documents', 'Hands sorting documents next to a calculator.'], stat: ['18', 'checks waiting'], show: 'group-has-[#kx-r-comp:checked]/teams:grid' },
  { id: 'sales', label: 'Sales and partners', title: 'Grow with your partners', text: 'See each introducing broker, their clients and which relationships are active this month.', points: ['Partner trees and commission activity', 'Follow-ups assigned to a person', 'Spot clients who have gone quiet'], image: ['meeting', 'Two colleagues celebrating a result in a meeting.'], stat: ['36', 'active partners'], show: 'group-has-[#kx-r-sales:checked]/teams:grid' },
];

export default function Teams() {
  return (
    <section aria-labelledby="core-teams-heading" className={`${section} group/teams`}>
      <div className={wrap}>
        <h2 id="core-teams-heading" className={`${h2} mx-auto max-w-[680px] text-center`}>Each team sees what it needs</h2>
        <fieldset className="mx-auto mt-8 flex w-fit flex-wrap justify-center gap-1 rounded-[30px] border border-(--brand-border) bg-white p-1.5">
          <legend className="sr-only">Choose a team</legend>
          {teams.map(({ id, label }, i) => (
            <label key={id} className="cursor-pointer rounded-full px-5 py-2.5 text-[14px] font-semibold text-(--brand-muted) has-checked:bg-(--brand-primary) has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-(--brand-primary)">
              <input className="sr-only" type="radio" name="kx-role" id={`kx-r-${id}`} defaultChecked={i === 0} />{label}
            </label>
          ))}
        </fieldset>

        {teams.map(({ id, title, text, points, image: [src, alt], stat: [value, caption], show }) => (
          <div key={id} className={`mt-10 hidden grid-cols-2 items-center gap-[clamp(28px,5vw,72px)] max-lg:grid-cols-[minmax(0,1fr)] ${show}`}>
            <figure className="relative">
              <img className="block aspect-4/3 w-full rounded-[28px] object-cover max-md:rounded-[20px]" src={`/images/core/${src}.jpg`} alt={alt} width="1200" height="900" loading="lazy" decoding="async" />
              <figcaption className="absolute right-4 bottom-4 rounded-2xl bg-white px-5 py-3 shadow-[0_14px_34px_#1a102e33]"><span className="block text-[30px] leading-none font-bold text-(--brand-primary)">{value}</span><span className="text-[12px] text-(--brand-muted)">{caption} (demo)</span></figcaption>
            </figure>
            <div>
              <h3 className="text-[clamp(24px,2.6vw,34px)] leading-tight font-bold tracking-[-.025em]">{title}</h3>
              <p className="mt-4 max-w-[480px] text-[16px] leading-[1.7] text-(--brand-muted)">{text}</p>
              <ul className="mt-6 grid gap-3">
                {points.map(point => (
                  <li key={point} className="flex items-center gap-3 rounded-2xl border border-(--brand-border) bg-white px-4 py-3.5 text-[14px] font-semibold">
                    <svg className="size-5 shrink-0 text-(--brand-primary)" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L19 7" /></svg>{point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
