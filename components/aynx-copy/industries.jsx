import { arrow, contact, dark, img, label, section } from './shared';

const industries = [
  ['Agencies & Brokers', 'Broker portals, lead routing, and commission tracking.'],
  ['Developers & Builders', 'Project showcases and unit inventory tools.'],
  ['Listing Portals', 'Big listing engines with smart search filters.'],
  ['Rental & Leasing', 'Digital leases, payments, and maintenance requests.'],
  ['Luxury Real Estate Brands'],
];

export default function Industries() {
  return (
    <section className={`${section} ${dark} grid grid-cols-[.9fr_1.1fr] items-stretch gap-[35px] p-5 md:max-[68.8125rem]:grid-cols-[1fr_1fr] md:max-[68.8125rem]:gap-[22px] max-md:grid-cols-[1fr] max-md:gap-7`} aria-labelledby="ac-industry-heading">
      <div>
        <span className={`${label} text-[#bea569]`}>INDUSTRIES WE SERVE</span>
        <h2 id="ac-industry-heading" className="mt-6 text-[clamp(32px,3.2vw,57px)] leading-[1.15] font-normal tracking-[-.045em] max-md:mt-5 max-md:text-[32px]">Built for Every Corner<br />of Real Estate</h2>
        <div className="mt-[30px] grid grid-cols-[1fr_1fr] gap-[17px] max-[68.8125rem]:gap-3 max-md:mt-6">
          {industries.map(([title, text], i) => (
            <article key={title} className={`flex min-h-[172px] flex-col items-start rounded-[25px] border p-[23px] last:col-span-full last:min-h-[135px] min-[100rem]:not-last:min-h-[200px] md:max-[68.8125rem]:p-[17px] max-md:rounded-[20px] max-md:px-[15px] max-md:py-[18px] max-md:not-last:min-h-[190px] max-md:last:min-h-[130px] ${i === 0 ? 'border-[#568ba4] bg-[#2a4b60]' : 'border-[#2d3e4c] bg-[#17232f]'}`}>
              <h3 className="text-[17px] font-semibold tracking-[-.035em] text-[#edf0f3] md:max-[68.8125rem]:text-[14px] max-md:text-[15px]">{title}</h3>
              {text && <p className="mt-[30px] mb-[17px] text-[11px] leading-[1.8] text-[#b4cbd7] min-[100rem]:text-[12px] max-[68.8125rem]:mt-5 max-[68.8125rem]:text-[10px]">{text}</p>}
              <a className={`${contact} mt-auto gap-4 bg-[#d6e8f0] px-[13px] py-[9px] text-[9px] text-[#345466] max-md:gap-3 max-md:px-[11px] max-md:py-2 max-md:text-[8px]`} href="/contact">Contact Us {arrow}</a>
            </article>
          ))}
        </div>
      </div>
      <figure className="relative min-h-[660px] overflow-hidden rounded-[25px] max-md:min-h-[440px]">
        <img className={`${img} absolute inset-0 object-center`} src="/images/copy-reference/industries.webp" alt="A real estate professional reviewing a tablet in a contemporary office." loading="lazy" decoding="async" />
        <figcaption className="absolute bottom-[26px] left-[26px] text-[21px] text-white [text-shadow:0_1px_5px_#0009]">Agencies &amp; Brokers</figcaption>
      </figure>
    </section>
  );
}
