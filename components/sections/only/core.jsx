import { h2, lead, section, wrap } from '../../aynx-core/ui';

const fields = [['cust_nm', 'Elena Marsh', 'Client name'], ['tel_1', '+351 000 000 000', 'Phone'], ['doc_ok', 'Y', 'Verification status'], ['acct_no', '880214', 'Trading account'], ['ib_ref', 'North Desk', 'Introduced by']];

/** Old column names on the left, AynX Core fields on the right. */
export function Mapping() {
  return (
    <section aria-labelledby="core-map" className={`${section} bg-(--brand-surface) text-(--brand-text)`}>
      <div className={wrap}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start"><h2 id="core-map" className={`${h2} max-w-[11em]`}>Bring your old spreadsheet with you</h2><p className={`${lead} text-(--brand-muted-dark)`}>Before a move, we match each old column to a field in AynX Core. You check the list, then we import a small sample first.</p></div>
        <div className="mt-[clamp(32px,5vw,72px)] grid grid-cols-[1fr_clamp(28px,9vw,140px)_1fr] gap-y-2.5">
          <p className="pb-2 text-[15px] text-(--brand-muted-dark)">Example export</p><span /><p className="pb-2 text-[15px] text-(--brand-muted-dark)">AynX Core</p>
          {fields.map(([from, value, to]) => <div key={from} className="contents"><p className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 rounded-l-[14px] bg-[#e9f3df] px-[clamp(12px,1.8vw,26px)] py-[clamp(13px,1.4vw,22px)] text-[#1d2a17]"><code className="text-[clamp(14px,1.4vw,20px)] font-bold">{from}</code><span className="text-[14px]">{value}</span></p><svg className="h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0C50 0 50 12 100 12V28C50 28 50 40 0 40Z" fill="#b899f5" /></svg><p className="flex min-w-0 items-center rounded-[14px] bg-(--brand-primary) px-[clamp(12px,1.8vw,26px)] text-[clamp(15px,1.6vw,23px)] font-bold">{to}</p></div>)}
        </div>
      </div>
    </section>
  );
}

const digest = [['3', 'documents to review', 'Two are new. One was sent back yesterday and has returned.'], ['1', 'withdrawal to approve', 'It arrived after closing time and is waiting for finance.'], ['5', 'new applications', 'Four came from partners, one from your website.'], ['0', 'accounts over their limit', 'Nothing to do here. That is good news.']];

/** The first five minutes of the day, as four sentences with large numbers. */
export function Digest() {
  return (
    <section aria-labelledby="core-digest" className={`${section} bg-white`}>
      <div className={wrap}>
        <h2 id="core-digest" className={h2}>Good morning. Here is today.</h2>
        <ul className="mt-[clamp(24px,4vw,56px)]">{digest.map(([count, title, line], i) => <li key={title} className="grid grid-cols-[clamp(72px,14vw,200px)_1.1fr_1fr] items-center gap-x-[clamp(14px,3vw,48px)] border-t border-(--brand-border) py-[clamp(12px,1.4vw,22px)] max-md:grid-cols-[64px_1fr]"><span className={`text-[clamp(64px,9.4vw,136px)] leading-[.9] font-bold tracking-[-.06em] ${['text-(--brand-primary)', 'text-[#c2410c]', 'text-(--brand-cyan-ink)', 'text-[#b9b3c9]'][i]}`}>{count}</span><h3 className="text-[clamp(21px,2.5vw,36px)] leading-[1.1] font-bold tracking-[-.03em]">{title}</h3><p className="text-[16px] leading-[1.6] text-(--brand-muted) max-md:col-start-2 max-md:mt-1.5">{line}</p></li>)}</ul>
        <p className="mt-6 text-[15px] text-(--brand-muted)">Example numbers. Each team sees the lines that belong to its own work.</p>
      </div>
    </section>
  );
}

const notes = [['Operations, 17:55', 'Called Elena about the address on her second document. She will send a new one tonight.', 'bg-[#fff1b8] -rotate-2'], ['Compliance, 08:40', 'New document is here and readable. Approved.', 'bg-[#d5f5e3] rotate-1 lg:mt-[90px]'], ['Finance, 09:05', 'First deposit matched to account 880214. Nothing left open.', 'bg-white -rotate-1 lg:mt-[30px]']];

/** Three hand-over notes left on one client. */
export function Handover() {
  return (
    <section aria-labelledby="core-notes" className={`${section} overflow-hidden bg-(--brand-cyan)`}>
      <div className={wrap}>
        <h2 id="core-notes" className={`${h2} max-w-[12em] text-[#07302f]`}>Nobody has to ask “who spoke to them last?”</h2>
        <ol className="mt-[clamp(32px,4vw,64px)] grid grid-cols-3 items-start gap-[clamp(16px,2.4vw,40px)] max-lg:grid-cols-1">{notes.map(([who, note, look]) => <li key={who} className={`flex min-h-[clamp(190px,22vw,330px)] flex-col justify-between gap-6 p-[clamp(20px,2.4vw,36px)] text-[#1d2a2a] shadow-[0_18px_30px_#07302f33] ${look}`}><p className="text-[clamp(20px,2vw,29px)] leading-[1.28] tracking-[-.02em]">{note}</p><p className="text-[15px] font-bold">{who}</p></li>)}</ol>
        <p className="mt-[clamp(28px,4vw,56px)] max-w-[40em] text-[17px] leading-[1.6] text-[#07302f]">Notes stay on the client’s record, so the next shift starts where the last one stopped. The notes above are an example.</p>
      </div>
    </section>
  );
}
