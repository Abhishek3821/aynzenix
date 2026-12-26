import { focus, focusWhite, h2, section, text } from './styles';

const link = `text-(--brand-primary) underline-offset-3 ${focus}`;

const questions = [
  ['Which markets can traders access?', 'Forex, metals, indices, energies and digital assets, depending on the instruments your liquidity setup provides. Each one uses the same ticket and chart tools.'],
  ['Can the platform carry our brand?', 'Yes. Your logo, colours, domain and app store listings. Traders only ever see your name.'],
  ['Does it run on phones and in a browser?', 'AynX Trader runs on desktop, in any modern browser and as native apps for iOS and Android, all on one login.'],
  ['How does it connect to our back office?', <>It works with <a className={link} href="/products/aynx-core">AynX Core</a> for client and account management, and with <a className={link} href="/products/aynx-connect">AynX Connect</a> for integrations with the tools you already use.</>],
  ['How long does a launch take?', 'It depends on your setup and how much you want to customise. We map the plan with you on the first call, so you know the steps before anything starts.'],
];

const summary = [
  'relative cursor-pointer list-none py-[24px] pr-[44px] text-[20px] font-semibold tracking-[-.02em] [&::-webkit-details-marker]:hidden',
  "after:absolute after:top-1/2 after:right-[6px] after:h-[12px] after:w-[12px] after:border-r-2 after:border-b-2 after:border-(--brand-primary) after:content-['']",
  'after:[transform:translateY(-70%)_rotate(45deg)] after:[transition:transform_.25s] group-open/faq:after:[transform:translateY(-20%)_rotate(225deg)]',
  'max-md:py-[20px] max-md:text-[17px]',
  focus,
].join(' ');

export default function Closing() {
  return (
    <section className={`${section} grid grid-cols-[1.3fr_.7fr] [align-items:start] gap-[clamp(32px,6vw,110px)] bg-(--brand-paper) text-[#1d1a2b] max-[56.3125rem]:grid-cols-[1fr]`} aria-labelledby="at-close-heading">
      <div>
        <h2 id="at-close-heading" className={`${h2} mb-[40px] max-w-[14ch] max-[56.3125rem]:max-w-[18ch]`}>Questions brokers ask us first.</h2>
        {questions.map(([question, answer], i) => (
          <details key={question} className="group/faq border-t border-[#e3ddec] last-of-type:border-b" open={i === 0}>
            <summary className={summary}>{question}</summary>
            <p className={`${text} max-w-[62ch] pb-[24px] text-(--brand-muted)`}>{answer}</p>
          </details>
        ))}
      </div>
      <aside className="sticky top-[140px] grid gap-[14px] rounded-[28px] bg-[linear-gradient(155deg,#2a1a4a_0%,#4b2b8a_55%,#7543d6_100%)] px-[32px] py-[36px] text-white [box-shadow:0_50px_80px_-50px_#4b2b8a] max-[68.8125rem]:static max-md:rounded-[22px] max-md:px-[22px] max-md:py-[28px]">
        <p className="mb-[18px] text-[clamp(24px,2.2vw,32px)] leading-[1.2] font-medium tracking-[-.03em]">See AynX Trader with your own instruments and your own brand.</p>
        <a className={`rounded-[14px] bg-white px-[22px] py-[16px] text-center font-semibold text-[#2a1a4a] [transition:background_.2s] [&:hover]:bg-[#ece4fb] ${focusWhite}`} href="/contact">Book a demo</a>
        <a className={`p-[12px] text-center text-[15px] text-[#e3d8f8] underline underline-offset-4 ${focusWhite}`} href="/documentation">Read the documentation</a>
      </aside>
    </section>
  );
}
