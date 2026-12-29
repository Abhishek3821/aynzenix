import { Badge, Bar } from './record';
import { h2, lead, section, wrap } from './ui';

const steps = [
  ['Register', 'A new enquiry arrives and is given an owner.'],
  ['Confirm', 'Documents are reviewed and the decision is noted.'],
  ['Deposit', 'Incoming funds are matched to the correct account.'],
  ['Start trading', 'The account is activated and your team can follow up.'],
];

// What each step adds to the record. Every card repeats the lines before it, so the record grows.
const lines = ['person', 'paper', 'coin', 'chart'];

export default function Journey() {
  return (
    <section aria-labelledby="core-journey-heading" className={`${section} bg-(--brand-background) text-(--brand-text)`}>
      <div className={wrap}>
        <h2 id="core-journey-heading" className={h2}>A Forex CRM That Follows Every Step.</h2>
        <p className={`${lead} text-(--brand-muted-dark)`}>Each stage adds to the same profile, so clients are not asked to repeat themselves.</p>
        <ol className="mt-[clamp(36px,5vw,72px)] grid grid-cols-4 gap-[clamp(14px,1.8vw,26px)] max-lg:grid-cols-2 max-lg:gap-y-12 max-md:grid-cols-[minmax(0,1fr)]">
          {steps.map(([title, text], step) => (
            <li key={title} className="flex flex-col lg:justify-end">
              <div aria-hidden="true" className="rounded-[18px] bg-white p-[clamp(12px,1.4vw,20px)] text-(--brand-ink)">
                <span className="flex items-center gap-3"><Badge name="person" tone="main" className="size-9" /><Bar className="w-1/2" /></span>
                <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2">
                  {lines.slice(0, step + 1).map((icon, line) => (
                    <li key={icon} className={`flex min-h-[50px] items-center gap-3 rounded-xl px-3 ${line === step ? 'bg-(--brand-primary)' : 'bg-(--brand-paper)'}`}>
                      <Badge name={icon} className="size-8" /><Bar className={line === step ? 'w-1/2 bg-white/70!' : 'w-2/5'} />{line < step && <Badge name="check" tone="good" className="ml-auto size-7" />}
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-6 text-[clamp(22px,2vw,28px)] leading-tight font-bold tracking-[-.03em]">{step + 1}. {title}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-pretty text-(--brand-muted-dark) lg:min-h-[4.8em]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
