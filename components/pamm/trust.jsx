import { heading, wrap } from './shared';

const steps = [
  ['Your brand.', 'Your experience.', 'Build a consistent investor journey with a branded interface and tailored account workflows.'],
  ['Allocation.', 'Without the complexity.', 'Connect master accounts and investor allocations with configurable rules and clearer reporting.'],
  ['Visibility.', 'At every step.', 'Bring account activity and strategy performance into focus for your team and investors.'],
];

const step = 'border min-h-[170px] p-6 max-[33.8125rem]:min-h-0 max-[33.8125rem]:rounded-[8px]! max-[33.8125rem]:p-[22px]';
const plain = `${step} border-[#34363a] bg-[linear-gradient(140deg,#202326,#101214)] first:rounded-l-[9px] last:rounded-r-[9px]`;
const featured = `${step} min-h-[200px]! rounded-[9px] border-[#c0f52c] bg-[#c0f52c] py-[30px] text-[#11190a] max-[33.8125rem]:min-h-0! max-[33.8125rem]:py-[22px]`;

export default function Trust() {
  return (
    <section className={wrap} aria-labelledby="pamm-trust-heading">
      <div className="mb-7 flex items-center justify-between gap-10 max-[50.0625rem]:items-start max-[33.8125rem]:mb-5 max-[33.8125rem]:flex-col max-[33.8125rem]:gap-[22px]">
        <h2 id="pamm-trust-heading" className={`${heading} max-w-[650px] scroll-mt-[125px] text-[clamp(28px,2.8vw,40px)]`}>Your <em className="text-[#c0f52c] not-italic">technology partner</em><br />for managed investing.</h2>
        <p className="max-w-[430px] text-[12px] leading-[1.7] text-[#aaa7b7] max-[33.8125rem]:max-w-none">From your first strategy to a growing manager network, create a PAMM experience that fits the way your brokerage works.</p>
      </div>
      <div className="grid grid-cols-[repeat(3,1fr)] items-center max-[33.8125rem]:grid-cols-[1fr] max-[33.8125rem]:gap-3.5">
        {steps.map(([first, second, body], i) => (
          <article key={first} className={i === 1 ? featured : plain}>
            <span className={`text-[12px] ${i === 1 ? 'text-[#3f4e22]' : 'text-[#c0f52c]'}`}>0{i + 1}.</span>
            <h3 className="mt-[18px] mb-3 text-[19px]">{first}<br />{second}</h3>
            <p className={`text-[12px] leading-[1.7] ${i === 1 ? 'text-[#3f4e22]' : 'text-[#aaa7b7]'}`}>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
