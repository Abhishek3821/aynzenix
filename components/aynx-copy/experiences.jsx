import { arrow, contact, img, light, padded } from './shared';

const cards = [
  ['experience-seo', 'Amber glass magnifying lens and a rising teal trajectory.', 'Growthys SEO Engine', 'Growthys SEO adapts best-in-class search strategies for your business, ensuring sustainable rankings and successful organic growth tailored to your market and goals.'],
  ['experience-crm', 'A translucent lavender cloud connected to data nodes.', 'Growthys Cloud & CRM', 'A set of services, solutions, and platforms that act as a force multiplier for your CRM & management software and cloud-powered business transformation.'],
  ['experience-ai', 'Violet glass ribbon passing through workflow rings.', 'Growthys Marketing AI', 'Growthys Marketing AI empowers marketers with the superpower of automation to create memorable customer experiences, increase efficiency, and drive growth.'],
];

export default function Experiences() {
  return (
    <section className={`${padded} ${light} flex flex-col justify-center`} aria-labelledby="ac-experience-heading">
      <header className="mb-8 text-center">
        <h2 id="ac-experience-heading" className="text-[30px] leading-[1.15] font-normal tracking-[-.04em] text-[#24212a] max-md:text-[25px]">Crafting <span className="inline-block min-w-[110px] bg-[linear-gradient(100deg,#7b4cc2,#a69cda)] px-[5px] pb-[3px] text-white max-md:min-w-20">Digital</span> Experiences</h2>
        <p className="mt-[18px] text-[12px] leading-[1.85] text-[#51456c] max-md:text-[11px]">Whether you're building your brand from scratch, transforming your IT solutions company in India strategy, or amplifying<br className="max-md:hidden" /> your marketing efforts, data remains the biggest enabler of growth.</p>
        <a className={`${contact} mt-5 gap-[30px] rounded-[7px]! bg-[linear-gradient(#4a4a4a,#070707)] px-[17px] py-[11px] text-[11px] text-white shadow-[0_7px_20px_#4b327c1f]`} href="/contact">I’m Curious {arrow}</a>
      </header>
      <div className="grid grid-cols-[1fr_1.2fr_1fr] [align-items:end] gap-4 md:max-[68.8125rem]:grid-cols-[repeat(3,minmax(0,1fr))] md:max-[68.8125rem]:gap-3 max-md:grid-cols-[1fr] max-md:gap-[26px]">
        {cards.map(([image, alt, title, text], i) => (
          <article key={image} className="min-w-0">
            <figure className={`overflow-hidden rounded-[20px] max-md:h-[320px] ${i === 1 ? 'h-[385px] min-[100rem]:h-[460px] md:max-[68.8125rem]:h-[330px]' : 'h-[320px] min-[100rem]:h-[390px] md:max-[68.8125rem]:h-[270px]'}`}><img className={img} src={`/images/copy-reference/${image}.webp`} alt={alt} loading="lazy" decoding="async" /></figure>
            <div className="relative mx-[13px] -mt-[22px] min-h-[175px] rounded-[11px] border border-[#e9e2f1] bg-white px-[17px] py-5 text-[#28204e] shadow-[0_10px_26px_#5b378a13] min-[100rem]:min-h-[205px] md:max-[68.8125rem]:mx-1.5 md:max-[68.8125rem]:min-h-[240px] md:max-[68.8125rem]:px-[13px] md:max-[68.8125rem]:py-[18px] max-md:mx-3 max-md:min-h-0 max-md:p-[21px]">
              <h3 className="text-[18px] font-medium tracking-[-.035em] min-[100rem]:text-[22px] md:max-[68.8125rem]:text-[16px] max-md:text-[21px]">{title}</h3>
              <p className="mt-3 text-[11px] leading-[1.85] text-[#605273] min-[100rem]:text-[12px] md:max-[68.8125rem]:text-[10px] max-md:text-[12px]">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
