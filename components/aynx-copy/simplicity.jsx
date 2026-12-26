import { arrow, contact, img, light, padded } from './shared';

const text = 'mt-[18px] text-[15px] leading-[1.7] text-[#6d757d] min-[100rem]:text-[17px] max-md:text-[14px]';

export default function Simplicity() {
  return (
    <section className={`${padded} ${light} grid grid-cols-[1fr_1fr_1fr] items-stretch gap-7 md:max-[68.8125rem]:grid-cols-[1fr_1fr] md:max-[68.8125rem]:gap-[22px] max-md:grid-cols-[1fr] max-md:gap-[25px]`} aria-labelledby="ac-simplicity-heading">
      <div>
        <h2 id="ac-simplicity-heading" className="text-[41px] leading-[1.15] font-[750] tracking-[-.055em] [font-stretch:condensed] max-md:text-[40px]">SIMPLICITY.</h2>
        <h3 className="mt-[35px] text-[29px] leading-[1.75] font-normal tracking-[-.02em] md:max-[68.8125rem]:text-[27px] max-md:mt-[26px] max-md:leading-[1.55]">Good Design Makes<br />for Better Banking</h3>
        <p className={text}>Complexity is easy. Simplicity is hard.</p>
        <div className="mt-6 flex gap-1.5 border-b border-[#dfcfc4] pb-[22px] text-[#e6a07a] max-md:mt-[22px]" aria-hidden="true">
          {['↗', '◎', '✳'].map(mark => <span key={mark} className="grid h-[23px] w-[23px] place-items-center rounded-[7px] border border-[#e6a07a] text-[18px]">{mark}</span>)}
        </div>
        <p className={text}>We bring clarity to digital banking journeys — account opening, payments, lending, support — so every step feels natural, not forced.</p>
        <a className={`${contact} mt-[29px] gap-[30px] rounded-[5px]! bg-[#e6a07a] px-[23px] py-[17px] text-[13px] text-[#343940]`} href="/contact">Contact Us {arrow}</a>
      </div>
      <figure className="min-h-[590px] md:max-[68.8125rem]:min-h-[530px] max-md:h-[430px] max-md:min-h-0"><img className={img} src="/images/copy-reference/simplicity.png" alt="A team reviewing financial reports and charts together." loading="lazy" decoding="async" /></figure>
      <div className="flex flex-col md:max-[68.8125rem]:col-span-full md:max-[68.8125rem]:grid md:max-[68.8125rem]:grid-cols-[1fr_1fr]">
        <div className="relative bg-[#eceef0] px-[26px] pt-[35px] pb-[25px] max-md:p-[26px]">
          <h3 className="text-[30px] font-semibold tracking-[-.035em]">Feel Rights</h3>
          <p className="mt-4 text-[15px] leading-normal min-[100rem]:text-[17px] max-md:max-w-[220px] max-md:text-[14px]">Sharp by design. Calm by default.</p>
          <span className="mt-[25px] block text-[16px] tracking-[4px]" aria-hidden="true">◉ ◐ ●</span>
          <span className="absolute top-[45px] right-[25px] grid h-12 w-12 place-items-center rounded-[50%] bg-[#e6a07a] text-[26px] text-white max-md:top-8 max-md:right-5 max-md:h-[42px] max-md:w-[42px]" aria-hidden="true">↑</span>
        </div>
        <article className="relative isolate flex-1 bg-[#dce0e3] p-[26px] before:absolute before:inset-0 before:-z-1 before:bg-[#dce0e37a] before:content-[''] max-md:min-h-[370px] max-md:p-[27px]">
          <img className={`${img} absolute inset-0 -z-2 opacity-13`} src="/images/copy-reference/feel.png" alt="A financial advisor reviewing reports." loading="lazy" decoding="async" />
          <div>
            <span className="text-[11px] tracking-[2px]">FEEL RIGHTS</span>
            <h4 className="mt-5 text-[23px] leading-[1.55] font-normal max-md:text-[25px]">Make every interaction<br />feel obvious.</h4>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#63707b] min-[100rem]:text-[17px] max-md:text-[14px]">Remove the guesswork from digital banking — from login to loan approval.<br />Clearer screens. Smarter defaults. Better outcomes.</p>
            <a className={`${contact} mt-[25px] gap-[30px] rounded-[5px]! bg-[#424b54] px-[17px] py-[15px] text-[13px] text-white`} href="/contact">Contact Us {arrow}</a>
          </div>
        </article>
      </div>
    </section>
  );
}
