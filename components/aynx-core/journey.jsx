import { Initials, Status } from './record';
import { h2, lead, section, wrap } from './ui';

const steps = [
  ['Apply', 'The client registers and sends their details.'],
  ['Verify', 'Your team checks the documents and approves the profile.'],
  ['Fund', 'A deposit arrives and is matched to the account.'],
  ['Trade', 'The account goes live and shows in your workspace.'],
];

// What each step adds to the record. Every card repeats the lines before it, so the record grows.
const lines = [
  ['Details', 'Received', 'plain'],
  ['Documents', 'Accepted', 'good'],
  ['Deposit', '5,000 USD', 'good'],
  ['Account 500218', 'Live', 'good'],
];

export default function Journey() {
  return (
    <section aria-labelledby="core-journey-heading" className={`${section} bg-(--brand-background) text-(--brand-text)`}>
      <div className={wrap}>
        <h2 id="core-journey-heading" className={h2}>Watch the record fill up</h2>
        <p className={`${lead} text-(--brand-muted-dark)`}>From <span className="whitespace-nowrap">sign-up</span> to first trade, each step adds a line. Nobody has to ask the client twice.</p>
        <ol className="mt-[clamp(36px,5vw,72px)] grid grid-cols-4 gap-[clamp(14px,1.8vw,26px)] max-lg:grid-cols-2 max-lg:gap-y-12 max-md:grid-cols-[minmax(0,1fr)]">
          {steps.map(([title, text], step) => (
            <li key={title} className="flex flex-col lg:justify-end">
              <div className="rounded-[18px] bg-white p-[clamp(12px,1.4vw,20px)] text-(--brand-ink)">
                <p className="flex items-center gap-3 text-[15px] font-bold"><Initials className="size-9 text-[13px]">EM</Initials>Elena Marsh</p>
                <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-2">
                  {lines.slice(0, step + 1).map(([label, value, tone], line) => (
                    <li key={label} className={`flex min-h-[54px] items-center justify-between gap-2 rounded-xl px-3 text-[14px] font-semibold ${line === step ? 'bg-(--brand-primary) text-white' : 'bg-(--brand-paper)'}`}>
                      {label}{line === step ? <span className="shrink-0">{value}</span> : <Status tone={tone}>{value}</Status>}
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-6 text-[clamp(22px,2vw,28px)] leading-tight font-bold tracking-[-.03em]">{step + 1}. {title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-pretty text-(--brand-muted-dark) lg:min-h-[4.8em]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
