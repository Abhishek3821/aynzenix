const qualityTags = [
  { spanClass: 'bg-[#f4edffef]', text: 'Trading', text2: 'Experience first.' },
  { spanClass: 'bg-[#d9c5f2f2]', text: 'Operations', text2: 'Connected by design.' },
  { spanClass: 'bg-[#f4edffef]', text: 'Technology', text2: 'Built around you.' },
];

const qualityTagsSpanClass = 'block min-w-[150px] max-md:min-w-0 md:max-[68.8125rem]:min-w-[125px] rounded-[15px] max-md:rounded-[11px] text-[#685478] text-[9px] max-md:text-[7px] leading-[1.8] max-md:leading-[1.6] px-[17px] max-md:px-[9px] md:max-[68.8125rem]:px-[14px] py-[17px] max-md:py-[12px] md:max-[68.8125rem]:py-[14px]';

export default function Landscape() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between text-[#f4ecfc] bg-[#121019] md:h-[100svh] md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[42px] gap-0 max-md:gap-[90px] overflow-hidden after:content-[''] after:absolute after:bg-[linear-gradient(90deg,#171025aa,#17102520_70%),linear-gradient(0deg,#110d20cc,transparent_65%)] after:inset-0" aria-labelledby="ce-quality-title">
      <img className="absolute z-0 block w-full h-full object-cover object-[center_43%] max-md:object-[56%_center] inset-0" src="/images/project-team.jpg" alt="A team collaborating on a digital workspace." loading="lazy" decoding="async" />
      <div className="relative z-1 flex justify-between max-md:flex-col gap-[40px] max-md:gap-[22px]">
        <span className="block text-[7px] max-md:text-[6px] leading-[1.7] tracking-[1.5px] max-md:tracking-[1.1px] text-[#ddd1ed] max-w-[200px]">BUILT AROUND YOUR AMBITION</span>
        <h2 className="text-[clamp(32px,3vw,55px)] max-md:text-[34px] min-[68.8125rem]:[@media(max-height:800px)]:text-[clamp(30px,3vw,45px)] leading-[1.12] tracking-[-.045em] font-normal max-w-[580px]" id="ce-quality-title">Great exchanges start<br />with a shared vision.</h2>
      </div>
      <div className="relative z-1 flex justify-between items-end max-md:items-stretch max-md:flex-col gap-[40px] max-md:gap-[22px]">
        <p className="text-[15px] max-md:text-[13px] leading-[1.5]">Your people. Your platform.<br />Every connection, considered.</p>
        <div className="flex max-md:grid flex-wrap max-md:grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] max-md:gap-[7px]">
          {qualityTags.map((item) => (
            <span key={item.text} className={`${qualityTagsSpanClass} ${item.spanClass}`}>{item.text}<br /><strong className="text-[#32243d] text-[11px] max-md:text-[8px] font-medium">{item.text2}</strong></span>
          ))}
        </div>
      </div>
    </section>
  );
}
