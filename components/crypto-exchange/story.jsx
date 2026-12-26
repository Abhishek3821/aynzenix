const storyAssets = [
  { spanClass: 'bg-[#cfb5ee] text-[#231b2c] text-[14px]', text: '₿' },
  { spanClass: 'ml-[-6px] bg-[#87cbc8] text-[#231b2c] text-[14px]', text: '◆' },
  { spanClass: 'ml-[-6px] bg-[#9e7cc4] text-[#fff] text-[8px]', text: 'AX' },
];

const storyPillars = [
  { text: '01', body: 'Trading', body2: 'experience' },
  { text: '02', body: 'Connected', body2: 'operations' },
  { text: '03', body: 'Your brand.', body2: 'Your vision.' },
];

const storyNav = [
  { href: '/products/aynx-trader', text: 'Trading' },
  { href: '/products/aynx-core', text: 'Operations' },
  { href: '/products/aynx-connect', text: 'Integrations' },
  { href: '/company/about-us', text: 'About us' },
];

const storyCardTopClass = 'flex items-center justify-between gap-[12px]';
const storyCardH2Class = 'mt-[26px] mb-[8px] text-[clamp(18px,1.45vw,27px)] max-md:text-[19px] md:max-lg:text-[18px] leading-[1.1] font-normal tracking-[-.04em]';
const storyCardEmClass = 'font-[Georgia,serif] font-normal';
const storyCardPClass = 'max-w-[260px] text-[9px] md:max-lg:text-[8px] min-[100rem]:text-[10px] leading-[1.6] opacity-75';
const storyNavAClass = 'text-[#443a50] text-[8px] max-lg:text-[7px] no-underline whitespace-nowrap [&:hover]:text-[#8c56bc] focus-visible:[outline:2px_solid_#8655b6] focus-visible:[outline-offset:4px]';
const storyAssetsSpanClass = 'grid place-items-center w-[29px] h-[29px] rounded-[50%] border-[2px] border-[#21192b]';

export default function Story() {
  return (
    <section className="grid grid-cols-[.98fr_1.02fr] max-md:grid-cols-[1fr] md:max-lg:grid-cols-[1fr_1fr] grid-rows-[minmax(330px,1fr)_auto] max-md:grid-rows-[auto] min-[100rem]:grid-rows-[minmax(390px,1fr)_auto] gap-y-[26px] max-md:gap-y-[24px] md:max-lg:gap-y-[22px] min-[100rem]:gap-y-[30px] gap-x-[32px] max-md:gap-x-[24px] md:max-lg:gap-x-[22px] min-[100rem]:gap-x-[45px] pt-[24px] max-md:pt-[25px] md:max-lg:pt-[22px] pb-[30px] max-md:pb-[25px] md:max-lg:pb-[22px] min-h-[calc(100svh_-_110px)] max-md:min-h-0 text-[#201c26] bg-[#f5f4f5] px-[clamp(22px,3vw,58px)] max-md:px-[18px] md:max-lg:px-[22px]" aria-labelledby="exchange-heading">
      <div className="self-center py-[12px] max-md:py-0">
        <p className="mb-[20px] max-md:mb-[18px] text-[7px] max-md:text-[6px] tracking-[1.6px] text-[#8a779b]">AYNZENIX / CRYPTO EXCHANGE</p>
        <h1 className="text-[clamp(34px,3.35vw,65px)] max-md:text-[clamp(32px,7.5vw,54px)] md:max-lg:text-[34px] leading-[1.13] font-normal tracking-[-.05em]" id="exchange-heading">Build And Grow<br /><em className="font-[Georgia,'Times_New_Roman',serif] font-normal tracking-[-.04em]">Your Digital Exchange</em><br />On Your Terms.</h1>
        <p className="mt-[23px] max-md:mt-[20px] max-w-[420px] max-md:max-w-[480px] min-[100rem]:max-w-[480px] text-[12px] max-lg:text-[11px] min-[100rem]:text-[14px] leading-[1.65] text-[#67616e]">Bring your vision to life with connected trading technology. Create a digital asset experience that brings your brand, your traders, and your operations together.</p>
        <div className="flex flex-wrap items-center mt-[25px] max-md:mt-[21px] gap-[10px] max-md:gap-[9px]">
          <a className="rounded-[35px] bg-[#9970d5] text-[#fff] [transition:background_.2s] motion-reduce:[transition:none] inline-flex justify-center items-center min-h-[47px] no-underline text-[11px] max-lg:text-[10px] px-[25px] max-md:px-[20px] md:max-lg:px-[17px] py-[13px] gap-[20px] max-md:gap-[17px] md:max-lg:gap-[9px] [&:hover]:bg-[#7f50be] focus-visible:[outline:2px_solid_#8655b6] focus-visible:[outline-offset:4px]" href="/contact">Let's build it <span aria-hidden="true">↗</span></a>
          <a className="relative text-[#f2e8ff] inline-flex justify-center items-center min-h-[47px] no-underline text-[11px] max-lg:text-[10px] gap-0 focus-visible:[outline:2px_solid_#8655b6] focus-visible:[outline-offset:4px] before:content-[''] before:absolute before:right-[37px] before:w-[22px] before:h-[20px] before:bg-[#21192b] before:z-0" href="#exchange-ecosystem">
            <em className="grid items-center h-[47px] rounded-[35px] bg-[#21192b] font-[Georgia,serif] text-[12px] max-lg:text-[11px] z-1 px-[23px] max-md:px-[18px] md:max-lg:px-[15px]">Explore The Platform</em>
            <span className="grid place-items-center w-[47px] md:max-lg:w-[40px] h-[47px] rounded-[50%] ml-[8px] bg-[#21192b] text-[#caaaf3] text-[22px] z-1" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <figure className="self-stretch relative min-w-0 min-h-[330px] max-md:min-h-0 rounded-[35px] max-md:rounded-[25px] bg-[#a38bbf] max-md:h-auto max-md:aspect-[1.27] overflow-hidden">
        <img className="absolute w-full h-full block object-cover inset-0" src="/images/exchange-sculpture.svg" alt="Original sculptural digital asset artwork with a ribbed violet structure, metallic Bitcoin token, and reflective cyan and purple spheres." width="900" height="700" fetchPriority="high" decoding="async" />
      </figure>
      <div className="grid grid-cols-[1fr_1fr] min-w-0 gap-[16px] max-lg:gap-[12px]">
        <a className="flex flex-col justify-between min-w-0 min-h-[200px] max-md:min-h-[215px] md:max-lg:min-h-[205px] min-[100rem]:min-h-[230px] rounded-[26px] max-md:rounded-[22px] md:max-lg:rounded-[20px] no-underline [transition:transform_.25s] motion-reduce:[transition:none] bg-[#d8cde4] text-[#2d2338] px-[18px] max-md:px-[13px] md:max-lg:px-[15px] min-[100rem]:px-[24px] py-[18px] max-md:py-[16px] md:max-lg:py-[15px] min-[100rem]:py-[24px] overflow-hidden motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-3px)] focus-visible:[outline:2px_solid_#8655b6] focus-visible:[outline-offset:4px]" href="/products/aynx-trader">
          <div className={storyCardTopClass}>
            <span className="inline-block rounded-[20px] text-[6px] max-md:text-[5px] tracking-[.6px] px-[9px] max-md:px-[7px] py-[6px] max-md:py-[5px] border border-[#6b537a66]">THE EXPERIENCE</span>
            <span className="text-[23px] leading-none" aria-hidden="true">↗</span>
          </div>
          <div>
            <h2 className={storyCardH2Class}><em className={storyCardEmClass}>Engaging By Design.</em><br />Connected By Nature.</h2>
            <p className={storyCardPClass}>Charts, markets, and trading tools. Bring every interaction into one clear workspace.</p>
          </div>
        </a>
        <a className="flex flex-col justify-between min-w-0 min-h-[200px] max-md:min-h-[215px] md:max-lg:min-h-[205px] min-[100rem]:min-h-[230px] rounded-[26px] max-md:rounded-[22px] md:max-lg:rounded-[20px] no-underline [transition:transform_.25s] motion-reduce:[transition:none] bg-[#21192b] text-[#f6f0fc] px-[18px] max-md:px-[13px] md:max-lg:px-[15px] min-[100rem]:px-[24px] py-[18px] max-md:py-[16px] md:max-lg:py-[15px] min-[100rem]:py-[24px] overflow-hidden motion-reduce:[&:hover]:[transform:none] motion-safe:[&:hover]:[transform:translateY(-3px)] focus-visible:[outline:2px_solid_#8655b6] focus-visible:[outline-offset:4px]" href="/products/aynx-core">
          <div className={storyCardTopClass}>
            <div className="flex" aria-hidden="true">
              {storyAssets.map((item) => (
                <span key={item.spanClass} className={`${storyAssetsSpanClass} ${item.spanClass}`}>{item.text}</span>
              ))}
            </div>
            <span className="text-[23px] leading-none" aria-hidden="true">↗</span>
          </div>
          <div>
            <h2 className={storyCardH2Class}><em className={storyCardEmClass}>Your Business.</em><br />Your Ecosystem.</h2>
            <p className={storyCardPClass}>Connect the operational tools and integrations behind your next chapter.</p>
          </div>
        </a>
      </div>
      <div className="flex flex-col justify-between pt-[13px] max-md:pt-0 pr-[5px] max-md:pr-[4px] pb-[4px] max-md:pb-0 pl-[22px] max-md:pl-[4px] md:max-lg:pl-[6px] gap-[30px] max-md:gap-[25px]">
        <div className="grid grid-cols-[repeat(3,1fr)] gap-[20px] max-md:gap-[18px]">
          {storyPillars.map((item) => (
            <div key={item.text}>
              <strong className="block font-normal text-[clamp(30px,2.9vw,50px)] max-md:text-[35px] leading-none tracking-[-.07em]">{item.text}</strong>
              <p className="mt-[10px] text-[#938d9a] text-[10px] leading-[1.5]">{item.body}<br />{item.body2}</p>
            </div>
          ))}
        </div>
        <nav className="flex [justify-content:space-around] items-center min-h-[45px] rounded-[35px] px-[17px] max-lg:px-[12px] py-[12px] border border-[#3f3749] gap-[12px] max-lg:gap-[9px]" aria-label="Explore exchange solutions">
          {storyNav.map((item) => (
            <a key={item.href} className={storyNavAClass} href={item.href}>{item.text}</a>
          ))}
          <a className={storyNavAClass} href="/contact">Let's talk <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </section>
  );
}
