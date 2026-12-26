import EditorialLink from './editorial-link';

export default function Manifesto() {
  return (
    <section className="relative isolate mb-[clamp(30px,4vw,65px)] flex flex-col items-center overflow-hidden rounded-[26px] border border-[#dcd2ed] px-7 pt-[clamp(43px,5vw,76px)] pb-[clamp(38px,4vw,60px)] text-center text-(--brand-purple-ink) [background:radial-gradient(ellipse_at_15%_20%,#b899f52b,transparent_52%),radial-gradient(ellipse_at_90%_90%,#3acac814,transparent_55%),#f0eaf9] before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:content-[''] before:bg-[linear-gradient(#7543d609_1px,transparent_1px),linear-gradient(90deg,#7543d609_1px,transparent_1px)] before:bg-[size:70px_70px] before:[mask-image:radial-gradient(ellipse,transparent_20%,#000_95%)] after:pointer-events-none after:absolute after:top-[-420px] after:left-[calc(50%-320px)] after:-z-1 after:h-[640px] after:w-[640px] after:rounded-[50%] after:border after:border-[#9c7fc425] after:content-[''] after:[box-shadow:0_0_0_55px_#9c7fc408,0_0_0_110px_#9c7fc405] max-md:mb-[35px] max-md:rounded-[19px] max-md:px-[18px] max-md:pt-[35px] max-md:pb-[35px]" aria-labelledby="fx-manifesto-heading">
      <div className="mb-[22px] grid h-[60px] w-[60px] place-items-center rounded-2xl border border-[#c5b0df66] bg-[#ffffff85] [box-shadow:0_7px_20px_#7543d608] max-md:mb-[19px] max-md:h-[52px] max-md:w-[52px] max-md:rounded-[14px]">
        <img className="block h-11 w-11 object-contain max-md:h-[38px] max-md:w-[38px]" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="60" height="60" loading="lazy" />
      </div>
      <span className="text-[8px] leading-normal tracking-[1.8px] text-[#87719f] max-md:text-[6px] max-md:tracking-[1.2px]">THE THINKING BEHIND THE TECHNOLOGY</span>
      <h2 id="fx-manifesto-heading" className="relative z-1 mt-[22px] font-[Arial,Helvetica,sans-serif] text-[clamp(35px,4.4vw,70px)] leading-[1.04] font-medium tracking-[-.055em] text-(--brand-ink) max-md:mt-5 max-md:text-[clamp(33px,7.9vw,53px)]">Big ideas.<br /><span className="text-(--brand-purple-ink)">Thoughtfully connected.</span></h2>
      <p className="relative z-1 mx-auto mt-6 max-w-[510px] text-[13px] leading-[1.85] text-balance text-(--brand-muted) max-md:mt-5 max-md:text-[12px] max-md:leading-[1.8]">Your brokerage is more than a collection of tools. It&#39;s how every detail works together. We bring a considered approach to the technology behind your next chapter.</p>
      <EditorialLink className="relative z-1 mt-[27px] gap-6 border-[#d1c1e3] bg-[#ffffffa6] pl-[22px] text-[11px] text-(--brand-ink) hover:border-[#b899f5] hover:bg-[#fbf9ff] max-md:mt-[23px] max-md:gap-[18px] max-md:pl-[17px] max-md:text-[10px]" href="/company/about-us">Discover the Aynzenix approach</EditorialLink>
    </section>
  );
}
