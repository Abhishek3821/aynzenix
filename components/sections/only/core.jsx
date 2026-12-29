import { Badge } from '../../aynx-core/record';
import { h2, lead, section, wrap } from '../../aynx-core/ui';

const fields = [['Customer name', 'Client profile'], ['Contact details', 'Communication fields'], ['Document flag', 'Verification status'], ['Login reference', 'Trading account'], ['Referral code', 'Partner link']];

/** What a broker keeps today on the left, its place in AynX Core on the right. */
export function Mapping() {
  return (
    <section aria-labelledby="core-map" className={`${section} bg-(--brand-surface) text-(--brand-text)`}>
      <div className={wrap}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="core-map" className={`${h2} max-w-[13em]`}>Move to New Brokerage Operations Software With Care.</h2><p className={`${lead} text-(--brand-muted-dark)`}>We review your existing fields with you, agree where each one belongs and test a sample before the wider import.</p></div>
        <div className="mt-[clamp(26px,3.4vw,54px)] grid grid-cols-[1fr_clamp(28px,9vw,140px)_1fr] gap-y-2.5">
          <p className="pb-2 text-[15px] text-(--brand-muted-dark)">Your current record</p><span /><p className="pb-2 text-[15px] text-(--brand-muted-dark)">Where it goes</p>
          {fields.map(([from, to]) => <div key={from} className="contents"><p className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 rounded-l-[14px] bg-[#e9f3df] px-[clamp(12px,1.8vw,26px)] py-[clamp(13px,1.4vw,22px)] text-[#1d2a17]"><span className="text-[clamp(16px,1.6vw,23px)] font-bold">{from}</span></p><svg className="h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C50 0 50 12 100 12V28C50 28 50 40 0 40Z" fill="#b899f5" /></svg><p className="flex min-w-0 items-center rounded-[14px] bg-(--brand-primary) px-[clamp(12px,1.8vw,26px)] text-[clamp(15px,1.6vw,23px)] font-bold">{to}</p></div>)}
        </div>
      </div>
    </section>
  );
}

const digest = [['paper', 'plain', 'Waiting for review', 'New and resubmitted documents, ready for a decision.'], ['coin', 'wait', 'Funding to action', 'Requests that need finance before they can move.'], ['person', 'good', 'Fresh applications', 'Prospects who should hear from your team.'], ['eye', 'main', 'Accounts to watch', 'Exceptions that deserve a closer look.']];

/** What waits for each team in the morning, one line per queue. */
export function Digest() {
  return (
    <section aria-labelledby="core-digest" className={`${section} bg-white`}>
      <div className={wrap}>
        <h2 id="core-digest" className={h2}>Start the day knowing what needs you.</h2>
        <ul className="mt-[clamp(24px,4vw,56px)]">{digest.map(([icon, tone, title, line]) => <li key={title} className="grid grid-cols-[clamp(64px,9vw,130px)_1fr_1.1fr] items-center gap-x-[clamp(14px,3vw,48px)] border-t border-(--brand-border) py-[clamp(12px,1.4vw,22px)] max-md:grid-cols-[64px_1fr]"><Badge name={icon} tone={tone} className="size-[clamp(56px,6vw,88px)] max-md:row-span-2" /><h3 className="text-[clamp(21px,2.5vw,36px)] leading-[1.1] font-bold tracking-[-.03em]">{title}</h3><p className="text-[clamp(16px,1.3vw,19px)] leading-[1.5] text-(--brand-muted) max-md:col-start-2 max-md:mt-1.5">{line}</p></li>)}</ul>
        <p className="mt-6 text-[17px] text-(--brand-muted)">This brokerage operations dashboard is designed to show each team the work that belongs to it.</p>
      </div>
    </section>
  );
}

const notes = [['Support', 'Client asked how to update their address. Instructions sent.', 'bg-[#fff1b8] -rotate-2'], ['Compliance', 'New proof received and accepted.', 'bg-[#d5f5e3] rotate-1 lg:mt-[90px]'], ['Account manager', 'Follow-up arranged to help with the first deposit.', 'bg-white -rotate-1 lg:mt-[30px]']];

/** Three hand-over notes left on one client. */
export function Handover() {
  return (
    <section aria-labelledby="core-notes" className={`${section} overflow-hidden bg-(--brand-cyan)`}>
      <div className={wrap}>
        <h2 id="core-notes" className={`${h2} max-w-[14em] text-[#07302f]`}>Brokerage account management software with memory.</h2>
        <ol className="mt-[clamp(32px,4vw,64px)] grid grid-cols-3 items-start gap-[clamp(16px,2.4vw,40px)] max-lg:grid-cols-1">{notes.map(([who, note, look]) => <li key={who} className={`flex min-h-[clamp(180px,17vw,280px)] flex-col-reverse justify-between gap-6 p-[clamp(20px,2.4vw,36px)] text-[#1d2a2a] shadow-[0_18px_30px_#07302f33] ${look}`}><p className="text-[clamp(20px,2vw,29px)] leading-[1.28] tracking-[-.02em]">{note}</p><p className="text-[17px] font-bold">{who}:</p></li>)}</ol>
        <p className="mt-[clamp(28px,4vw,56px)] max-w-[40em] text-[17px] leading-[1.6] text-[#07302f]">An example trail. Notes stay with the client, ready for whoever picks up next.</p>
      </div>
    </section>
  );
}
