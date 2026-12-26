const horizonLinks = [
  { href: '/products/aynx-trader', imgClass: '', src: '/images/vortex-markets.jpg', alt: 'Digital market chart.', text: '01 / TRADING', title: 'A clearer view.', title2: 'A better workspace.', body: 'Explore AynX Trader' },
  { href: '/products/aynx-core', imgClass: 'object-[57%_center]', src: '/images/platform-accounts.svg', alt: 'Illustrative account management workspace.', text: '02 / OPERATIONS', title: 'Your business.', title2: 'Working together.', body: 'Discover AynX Core' },
  { href: '/products/aynx-connect', imgClass: '', src: '/images/hero-connect-art.svg', alt: 'An original connected technology illustration.', text: '03 / CONNECTIONS', title: 'Every connection.', title2: 'One ecosystem.', body: 'Meet AynX Connect' },
];

const itemsImgClass = 'block w-full h-full object-cover [flex-shrink:0] rounded-none [transition:transform_.5s] motion-reduce:[transition:none] motion-reduce:group-[:hover]/a:[transform:none] motion-safe:group-[:hover]/a:[transform:scale(1.055)]';

export default function Horizon() {
  return (
    <section className="relative flex flex-col justify-between min-h-[100svh] text-[#2d2437] bg-[#f7f5fa] md:h-[100svh] md:[align-content:center] px-[clamp(22px,4vw,76px)] max-md:px-[20px] md:max-[68.8125rem]:px-[28px] py-[clamp(32px,5.5svh,70px)] max-md:py-[42px] gap-0 max-md:gap-[45px] overflow-hidden after:content-[''] after:absolute after:bg-[linear-gradient(180deg,#f7f5fac9_0%,#f7f5fa24_28%,transparent_55%,#f7f5fa26_100%)] after:inset-0" aria-labelledby="ce-horizon-title">
      <img className="absolute z-0 block w-full h-full object-cover object-[center_50%] max-md:object-[50%_center] opacity-100 [filter:none] inset-0" src="/images/vortex-city.jpg" alt="A city financial district illuminated at dusk." loading="lazy" decoding="async" />
      <div className="relative z-1 flex justify-between items-start max-md:flex-col gap-[30px] max-md:gap-[22px]">
        <h2 className="text-[clamp(34px,3.7vw,65px)] max-md:text-[36px] min-[68.8125rem]:[@media(max-height:800px)]:text-[clamp(30px,3vw,45px)] leading-[1.12] tracking-[-.045em] font-normal rounded-[15px] bg-[#f7f5fae8] [backdrop-filter:blur(10px)] px-[21px] max-md:px-[16px] py-[16px] max-md:py-[13px]" id="ce-horizon-title">Where ambition<br />meets possibility.</h2>
        <a className="inline-flex justify-between items-center rounded-[7px] text-[10px] bg-[#34243f] text-[#f5edf9] no-underline px-[18px] py-[13px] gap-[24px] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px]" href="/contact">Let's talk <span aria-hidden="true">↗</span></a>
      </div>
      <div className="relative z-1 grid grid-cols-[repeat(3,minmax(0,1fr))] max-md:grid-cols-[1fr] items-stretch gap-[18px] max-[68.8125rem]:gap-[12px]">
        {horizonLinks.map((item) => (
          <a key={item.href} className="group/a no-underline grid items-center gap-y-[17px] max-md:gap-y-[13px] md:max-[68.8125rem]:gap-y-[14px] min-[100rem]:gap-y-[20px] gap-x-[17px] max-md:gap-x-[13px] md:max-[68.8125rem]:gap-x-[8px] min-[100rem]:gap-x-[20px] rounded-[20px] max-md:rounded-[16px] bg-[linear-gradient(135deg,#fffefaf2,#f1e8f8ed)] [backdrop-filter:blur(20px)] text-[#37273f] [box-shadow:0_12px_35px_#17102426,inset_0_1px_0_#fff] relative grid-cols-[minmax(90px,.72fr)_1fr_29px] max-md:grid-cols-[90px_1fr_29px] md:max-[68.8125rem]:grid-cols-[1fr_29px] min-[100rem]:grid-cols-[minmax(115px,.75fr)_1fr_34px] min-w-0 min-h-[160px] max-md:min-h-[123px] min-[100rem]:min-h-[185px] [transition:transform_.25s,box-shadow_.25s,border-color_.25s] motion-reduce:[transition:none] p-[13px] max-md:p-[10px] md:max-[68.8125rem]:p-[12px] min-[100rem]:p-[16px] border border-[#ffffffa6] focus-visible:[outline:2px_solid_#a881d7] focus-visible:[outline-offset:5px] [&:hover]:[box-shadow:0_19px_38px_#1710243b] motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-5px)] [&:hover]:border-[#d7b6ee]" href={item.href}>
            <figure className="self-stretch min-w-0 h-[136px] max-md:h-[103px] md:max-[68.8125rem]:h-[105px] min-[100rem]:h-[155px] rounded-[12px] max-md:rounded-[10px] bg-[#24172f] md:max-[68.8125rem]:col-[1/-1] overflow-hidden">
              <img className={`${itemsImgClass} ${item.imgClass}`} src={item.src} alt={item.alt} loading="lazy" decoding="async" />
            </figure>
            <div className="min-w-0">
              <span className="block text-[6px] max-md:text-[5px] min-[100rem]:text-[7px] font-medium leading-[1.5] tracking-[1px] max-md:tracking-[.8px] text-[#9a7aaf] mb-[13px] max-[68.8125rem]:mb-[8px]">{item.text}</span>
              <h3 className="font-medium leading-[1.2] max-md:leading-[1.15] tracking-[-.035em] text-[clamp(14px,1.15vw,21px)] max-md:text-[16px] md:max-[68.8125rem]:text-[17px]">{item.title}<br />{item.title2}</h3>
              <p className="mt-[12px] max-[68.8125rem]:mt-[8px] text-[8px] min-[100rem]:text-[10px] leading-[1.5] text-[#8e759e]">{item.body}</p>
            </div>
            <span className="grid place-items-center w-[29px] min-[100rem]:w-[34px] h-[29px] min-[100rem]:h-[34px] rounded-[50%] bg-[#e4d5ef] text-[#73518b] text-[16px] mb-[3px] [align-self:end] max-md:self-center [transition:background_.25s,color_.25s] motion-reduce:[transition:none] group-[:hover]/a:bg-[#765090] group-[:hover]/a:text-[#fff]" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
