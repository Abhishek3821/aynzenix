import { button, h2, lead, section, wrap } from './ui';

const products = [['AynX Trader', 'aynx-trader'], ['AynX Connect', 'aynx-connect'], ['AynX Copy', 'aynx-copy'], ['PAMM', 'pamm'], ['MAM', 'mam']];

const questions = [
  ['Does it work with a trading platform?', 'AynX Core is designed to sit beside AynX Trader and the other Aynzenix products. Ask our team about the platform you use today.'],
  ['Can each team have different permissions?', 'Yes. Roles control what each person can view, approve and change.'],
  ['Can we move our existing client data?', 'Tell us where your records live now, and we will walk through the options with you.'],
  ['How do we see it working?', 'Request a demo. We will go through it using the steps your team follows today.'],
];

const blank = [['Client', 'Your brokerage'], ['Looked after by', 'The Aynzenix team'], ['Next step', 'A demo, using your own process']];

export default function Closing() {
  return (
    <>
      <section aria-labelledby="core-faq-heading" className={section}>
        <div className={`${wrap} grid grid-cols-[.85fr_1.25fr] items-start gap-[clamp(32px,5vw,84px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
          <div>
            <h2 id="core-faq-heading" className={h2}>Questions brokers ask</h2>
            <p className={`${lead} text-(--brand-muted)`}>Something else on your mind? <a className="font-semibold text-(--brand-primary) underline underline-offset-4" href="/contact">Ask our team</a>.</p>
            <p className="mt-10 text-[15px] font-bold">Works alongside</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-[14px]">
              {products.map(([name, slug]) => <li key={slug}><a className="inline-flex min-h-11 items-center rounded-full border border-(--brand-border) bg-white px-4 font-semibold hover:border-(--brand-primary) hover:text-(--brand-primary)" href={`/products/${slug}`}>{name}</a></li>)}
            </ul>
          </div>
          <div className="border-b border-[#cfc6e0]">
            {questions.map(([question, answer], i) => (
              <details key={question} name="core-faq" open={i === 0} className="group border-t border-[#cfc6e0]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[clamp(18px,1.9vw,27px)] text-[clamp(18px,1.6vw,23px)] leading-snug font-bold tracking-[-.02em] [&::-webkit-details-marker]:hidden">{question}<svg className="size-6 shrink-0 text-(--brand-primary) [transition:rotate_.2s] group-open:rotate-45 motion-reduce:[transition:none]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg></summary>
                <p className="max-w-[38em] pb-7 text-[16px] leading-[1.7] text-(--brand-muted)">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="core-cta-heading" className="bg-(--brand-primary-hover) text-white">
        <div className={`${wrap} ${section} grid grid-cols-[1.25fr_.85fr] items-center gap-[clamp(36px,5vw,84px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
          <div>
            <h2 id="core-cta-heading" className={h2}>The next record could be yours</h2>
            <p className={`${lead} text-[#efe8ff]`}>Tell us how you work today. We will show you the parts of AynX Core that matter to you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${button} bg-white text-[#2c1d55] hover:bg-[#ece4fc]`} href="/contact">Request a demo</a>
              <a className={`${button} border border-[#ffffff80] hover:bg-[#ffffff1f]`} href="/documentation">Read the documentation</a>
            </div>
          </div>
          <dl className="rounded-[24px] bg-white p-[clamp(22px,2.6vw,38px)] text-(--brand-ink) max-md:rounded-[18px]">
            {blank.map(([label, value]) => (
              <div key={label} className="border-t border-(--brand-border) py-5 first:border-t-0 first:pt-0 last:pb-0"><dt className="text-[14px] text-(--brand-muted)">{label}</dt><dd className="mt-1 text-[clamp(18px,1.6vw,23px)] leading-snug font-bold tracking-[-.02em]">{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
