import { Initials, Row, Status } from './record';
import { button, wrap } from './ui';

const details = [['Email', 'elena@example.com'], ['Country', 'Portugal'], ['Looked after by', 'Tom Reyes'], ['Introduced by', 'Northline Partners']];

const history = [
  ['Withdrawal requested', 'Elena, in the client portal', '11:42'],
  ['Deposit approved', 'Priya, finance', '10:15'],
  ['Proof of address accepted', 'Marc, compliance', '09:30'],
  ['Account 500218 opened', 'Tom, operations', 'Mon'],
];

const title = 'text-[15px] font-bold';

function ClientRecord() {
  return (
    <figure className="animate-trader-fade-up motion-reduce:animate-none">
      <div className="grid grid-cols-[.8fr_1.25fr_1fr] overflow-hidden rounded-[24px] bg-white text-(--brand-ink) shadow-[0_40px_90px_-20px_#24104f66] max-lg:grid-cols-2 max-md:grid-cols-[minmax(0,1fr)] max-md:rounded-[18px]">
        <div className="bg-[#f6f2fe] p-[clamp(20px,2.4vw,34px)] max-lg:col-span-2 max-md:col-span-1">
          <div className="flex items-center gap-4 lg:block">
            <Initials className="size-16 text-[22px]">EM</Initials>
            <div className="lg:mt-5">
              <p className="text-[clamp(22px,2vw,28px)] leading-tight font-bold tracking-[-.025em]">Elena Marsh</p>
              <p className="mt-1 mb-2.5 text-[14px] text-(--brand-muted)">Client 20418</p>
              <Status>Verified</Status>
            </div>
          </div>
          <dl className="mt-7 grid gap-4 max-lg:grid-cols-4 max-md:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="min-w-0"><dt className="text-[13px] text-(--brand-muted)">{label}</dt><dd className="mt-0.5 text-[14px] font-semibold [overflow-wrap:anywhere]">{value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="p-[clamp(20px,2.4vw,34px)]">
          <h3 className={title}>Trading accounts</h3>
          <ul className="mt-2">
            <Row label="500218" detail="AynX Trader, live">12,480.00 USD</Row>
            <Row label="500219" detail="AynX Trader, demo">10,000.00 USD</Row>
          </ul>
          <h3 className={`${title} mt-7`}>Funding</h3>
          <ul className="mt-2">
            <Row label="Withdrawal, 1,200.00 USD" detail="Card ending 4471"><Status tone="wait">Needs approval</Status></Row>
            <Row label="Deposit, 5,000.00 USD" detail="Bank transfer"><Status>Approved</Status></Row>
          </ul>
        </div>
        <div className="border-l border-(--brand-border) p-[clamp(20px,2.4vw,34px)] max-md:border-t max-md:border-l-0">
          <h3 className={title}>History</h3>
          <ol className="mt-5">
            {history.map(([event, who, time]) => (
              <li key={event} className="relative border-l-2 border-(--brand-purple-soft) pb-6 pl-5 last:border-transparent last:pb-0 before:absolute before:top-1 before:-left-[6px] before:size-2.5 before:rounded-full before:bg-(--brand-primary)">
                <span className="flex justify-between gap-3 text-[14px] leading-snug font-semibold">{event}<span className="shrink-0 text-[13px] font-normal text-(--brand-muted)">{time}</span></span>
                <span className="mt-1 block text-[13px] text-(--brand-muted)">{who}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-4 text-[13px] text-(--brand-muted)">An example client record. The people and figures on this page are made up.</figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="core-heading" className="hero relative isolate pt-[clamp(150px,12vw,196px)] max-md:pt-[124px]">
      <div className="absolute inset-x-0 top-0 bottom-[210px] -z-10 bg-(--brand-primary-hover) max-md:bottom-[420px]" aria-hidden="true" />
      <div className={wrap}>
        <div className="grid grid-cols-[1.55fr_1fr] items-end gap-x-[clamp(28px,5vw,80px)] gap-y-7 text-white max-lg:grid-cols-[minmax(0,1fr)]">
          <h1 id="core-heading" className="text-[clamp(44px,7.2vw,108px)] leading-[.96] font-bold tracking-[-.05em] text-balance">Your whole brokerage, <span className="whitespace-nowrap">in one record.</span></h1>
          <div className="lg:pb-2">
            <p className="max-w-[32em] text-[clamp(16px,1.3vw,19px)] leading-[1.6] text-pretty text-[#efe8ff]">AynX Core is the CRM and back office for brokers. Clients, accounts, funding and partners stay together, so every team works from the same page.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className={`${button} bg-white text-[#2c1d55] hover:bg-[#ece4fc]`} href="/contact">Request a demo</a>
              <a className={`${button} border border-[#ffffff80] hover:bg-[#ffffff1f]`} href="#features">See the tools</a>
            </div>
          </div>
        </div>
        <div className="mt-[clamp(40px,5vw,76px)]"><ClientRecord /></div>
      </div>
    </section>
  );
}
