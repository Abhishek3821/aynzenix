import { h2, lead, panel, section, wrap } from './ui';

const steps = [
  ['Apply', 'The client registers and sends their details.', 'signup', 900, 675, 'Two people filling in a form on a laptop.', 'Day 1'],
  ['Verify', 'Your team checks documents and approves the profile.', 'documents', 1200, 900, 'Hands sorting documents next to a calculator.', 'Day 1'],
  ['Fund', 'A deposit arrives and is matched to the account.', 'working', 1200, 900, 'Two colleagues working at laptops.', 'Day 2'],
  ['Trade', 'The account goes live and shows in your workspace.', 'meeting', 1200, 900, 'Two colleagues celebrating with a high five.', 'Day 2'],
];

export default function Journey() {
  return (
    <section aria-labelledby="core-journey-heading" className={`${section} bg-white`}>
      <div className={wrap}>
        <h2 id="core-journey-heading" className={h2}>From <span className="whitespace-nowrap">sign-up</span> to first trade</h2>
        <p className={`${lead} text-(--brand-muted)`}>One path your team can follow for every client. Timing shown is an example.</p>
        <ol className="mt-12 grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:grid-cols-[minmax(0,1fr)]">
          {steps.map(([title, text, image, width, height, alt, day], i) => (
            <li key={title} className={`${panel} border-(--brand-border) bg-white group overflow-hidden`}>
              <div className="relative overflow-hidden">
                <img className="block aspect-4/3 w-full object-cover [transition:scale_.5s] group-hover:scale-105 motion-reduce:[transition:none]" src={`/images/core/${image}.jpg`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold">{day}</span>
              </div>
              <div className="p-5">
                <h3 className="flex items-center gap-3 text-[19px] font-bold"><span className="grid size-8 place-items-center rounded-full bg-(--brand-purple-soft) text-[13px] text-(--brand-purple-ink)">{i + 1}</span>{title}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-(--brand-muted)">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
