import { button, h2, lead, section, wrap } from './ui';

const questions = [
  ['What is AynX Core?', 'It is the CRM and back office for a brokerage: client records, verification, trading accounts, funding, partners and reports in one workspace.'],
  ['Does it work with a trading platform?', 'AynX Core is designed to sit beside AynX Trader and the other Aynzenix products. Ask our team about the platform you use today.'],
  ['Can each team have different permissions?', 'Yes. Roles control what each person can view, approve and change.'],
  ['Can we move our existing client data?', 'Tell us where your records live now, and we will walk through the options with you.'],
  ['How do we see it working?', 'Request a demo. We will go through it using the steps your team follows today.'],
];

export default function Closing() {
  return (
    <>
      <section aria-labelledby="core-faq-heading" className={section}>
        <div className={`${wrap} grid grid-cols-[.8fr_1.2fr] items-start gap-[clamp(28px,5vw,80px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
          <div>
            <h2 id="core-faq-heading" className={h2}>Questions brokers ask</h2>
            <p className={`${lead} text-(--brand-muted)`}>Still unsure? <a className="font-semibold text-(--brand-primary) underline underline-offset-4" href="/contact">Ask our team</a>.</p>
            <img className="mt-8 block aspect-4/3 w-full rounded-[24px] object-cover max-lg:hidden" src="/images/learning-workspace.jpg" alt="Hands pointing at a laptop screen." width="1000" height="650" loading="lazy" decoding="async" />
          </div>
          <div className="grid gap-3">
            {questions.map(([question, answer], i) => (
              <details key={question} name="core-faq" open={i === 0} className="group rounded-2xl border border-(--brand-border) bg-white px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">{question}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-(--brand-purple-soft) text-[20px] text-(--brand-primary) group-open:rotate-45" aria-hidden="true">+</span></summary>
                <p className="pb-6 text-[14px] leading-[1.75] text-(--brand-muted)">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="core-cta-heading" className={`${wrap} pb-[clamp(48px,6vw,90px)]`}>
        <div className="grid grid-cols-[1.1fr_.9fr] overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#7543d6,#4b2a96)] text-white max-lg:grid-cols-[minmax(0,1fr)] max-md:rounded-[22px]">
          <div className="p-[clamp(28px,5vw,72px)]">
            <h2 id="core-cta-heading" className={h2}>Bring your brokerage together</h2>
            <p className={`${lead} text-[#e8defd]`}>Tell us how you work today. We will show you the parts that matter to you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className={`${button} bg-white text-[#2c1d55] hover:bg-[#f0eafd]`} href="/contact">Request a demo</a>
              <a className={`${button} border border-[#ffffff59] hover:bg-[#ffffff14]`} href="/documentation">Read the documentation</a>
            </div>
          </div>
          <img className="h-full min-h-[260px] w-full object-cover" src="/images/core/office.jpg" alt="" width="1200" height="900" loading="lazy" decoding="async" />
        </div>
      </section>
    </>
  );
}
