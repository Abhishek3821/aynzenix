import { arrow, contact, img, label, light, padded } from './shared';

// Both paragraphs in the buyer column share this.
const intro = 'mt-[23px] max-w-[520px] text-[15px] leading-[1.7] text-[#77717d] min-[100rem]:text-[17px] max-[68.8125rem]:text-[13px] max-md:mt-5';
const rule = 'h-px flex-1 bg-[#b19b66] max-md:min-w-[15px]';

const steps = [
  ['DISCOVER', 'Property portals and search tools that help buyers find the right place fast.', <path key="i" d="M8 39V16h11V7h13v13h8v19M19 39V7M32 39V20M12 21h3m-3 6h3m8-14h5m-5 7h5m-5 7h5m-5 7h5m8-9h2m-2 7h2" />],
  ['CONNECT', 'Never forget to follow up again. Your CRM does it for you.', <g key="i"><circle cx="18" cy="15" r="6" /><circle cx="33" cy="15" r="6" /><path d="M9 39V30a9 9 0 0 1 18 0v9H9Zm20-18a9 9 0 0 1 13 9v9H31V29" /></g>],
  ['CLOSE', 'Let buyers tour from home, then wrap up the deal online.', <path key="i" d="m5 22 19-16 19 16M10 18v22h28V18M19 40V29h11v11" />],
];

export default function Journey() {
  return (
    <section className={`${padded} ${light} flex flex-col justify-center`} aria-labelledby="ac-journey-heading">
      <h2 id="ac-journey-heading" className="mb-[45px] flex items-center gap-[26px] text-center text-[clamp(28px,3.55vw,64px)] leading-[1.15] font-normal tracking-[-.045em] whitespace-nowrap text-[#8c763d] md:max-[68.8125rem]:gap-[15px] md:max-[68.8125rem]:text-[31px] max-md:mb-[30px] max-md:gap-3 max-md:text-[clamp(22px,5.5vw,32px)] max-md:whitespace-normal"><span className={rule} />THREE STEPS. ONE CLEAR PATH.<span className={rule} /></h2>
      <div className="grid grid-cols-[.85fr_1.15fr] gap-[clamp(45px,10vw,180px)] md:max-[68.8125rem]:grid-cols-[1fr_1fr] md:max-[68.8125rem]:gap-10 max-md:grid-cols-[1fr] max-md:gap-9">
        <div>
          <span className={`${label} text-[#947a3e]`}>THE BUYER JOURNEY</span>
          <p className={intro}>Think of a buyer’s path from first search to final signature. We help you support them at every step.</p>
          <figure className="mt-7 h-[clamp(195px,30svh,320px)] overflow-hidden rounded-[20px] max-md:mt-[23px] max-md:aspect-[1.8] max-md:h-auto max-md:rounded-[17px]"><img className={img} src="/images/copy-reference/buyer.webp" alt="A property professional managing discovery, appointments, and digital signing." loading="lazy" decoding="async" /></figure>
          <p className={intro}>Your market, your pace, your next deal. Bring your idea and we’ll help you build it.</p>
          <a className={`${contact} mt-[26px] gap-[30px] border border-[#b6abbf] bg-[#ffffff60] px-5 py-[13px] text-[11px] text-[#514951] [&:hover]:bg-[#e9e3ef] max-md:mt-[22px]`} href="/contact">Plan Your Project {arrow}</a>
        </div>
        <ol className="list-none border-l border-[#c7c0cd] pl-7 md:max-[68.8125rem]:pl-5 max-md:ml-[7px] max-md:pl-[21px]">
          {steps.map(([title, text, icon], i) => (
            <li key={title} className="relative pb-[27px] before:absolute before:top-0.5 before:left-[-35px] before:h-[13px] before:w-[13px] before:rounded-[50%] before:bg-[#a18b54] before:shadow-[0_0_0_5px_#f7f6f9] before:content-[''] last:pb-0 min-[100rem]:not-last:pb-8 md:max-[68.8125rem]:before:left-[-27px] max-md:not-last:pb-6 max-md:before:left-[-28px]">
              <span className="mb-4 block text-[12px] tracking-[1px] text-[#8c818f] max-md:mb-[13px] max-md:text-[10px]">STEP 0{i + 1}</span>
              <article className="flex min-h-[125px] items-center gap-[22px] rounded-[18px] border border-[#dfd9e5] bg-white p-[26px] shadow-[0_7px_20px_#38254105] min-[100rem]:min-h-[145px] min-[100rem]:p-[30px] md:max-[68.8125rem]:gap-[15px] md:max-[68.8125rem]:p-[19px] max-md:min-h-[130px] max-md:gap-[15px] max-md:px-4 max-md:py-[21px]">
                <div className="grid h-[68px] w-[62px] shrink-0 place-items-center rounded-xl bg-[#f1ece2] text-[#9b8040] md:max-[68.8125rem]:h-[52px] md:max-[68.8125rem]:w-[45px] max-md:h-[55px] max-md:w-[47px]"><svg className="h-[46px] w-[46px] md:max-[68.8125rem]:w-[35px] max-md:w-9" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{icon}</svg></div>
                <div>
                  <h3 className="text-[27px] font-normal tracking-[-.035em] text-[#36323a] min-[100rem]:text-[32px] md:max-[68.8125rem]:text-[23px] max-md:text-[25px]">{title}</h3>
                  <p className="mt-[18px] text-[11px] leading-[1.7] text-[#817987] min-[100rem]:text-[12px] md:max-[68.8125rem]:mt-3 md:max-[68.8125rem]:text-[10px] max-md:mt-[13px] max-md:text-[10px]">{text}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
