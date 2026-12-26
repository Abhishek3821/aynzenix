// `[.broker-section.is-scroll-driven_&]:` styles apply once broker-tabs.js has taken over the section.
const tab = [
  'group relative w-full min-h-[58px] cursor-pointer rounded-[14px] border border-(--brand-border) bg-[#ffffffa6] px-5 py-[17px] text-left text-(--brand-ink)',
  '[transition:color_.2s,background-color_.2s,border-color_.2s,box-shadow_.2s] motion-reduce:[transition:none]',
  "after:absolute after:top-[18px] after:right-4 after:text-[16px] after:text-[#bab2c7] after:content-['↗']",
  '[&[aria-selected=false]:hover]:border-[#d6c9e8] [&[aria-selected=false]:hover]:bg-[#f3eff9]',
  'aria-selected:border-2 aria-selected:border-[#4f396c] aria-selected:px-[19px] aria-selected:py-4 aria-selected:text-(--brand-text) aria-selected:[background:linear-gradient(120deg,#252035,#342848)] aria-selected:[box-shadow:0_9px_22px_#33254512] aria-selected:after:text-[#ccaff1]',
  'focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#9879cf] focus-visible:outline-solid',
  'min-[100rem]:min-h-[66px] min-[100rem]:py-[21px] min-[100rem]:aria-selected:py-5',
  'max-lg:min-h-[50px] max-lg:rounded-[10px] max-lg:p-3.5 max-lg:aria-selected:p-[13px]',
  'max-md:min-h-16 max-md:px-3 max-md:py-[13px] max-md:after:top-[15px] max-md:after:right-2.5 max-md:after:text-[13px] max-md:aria-selected:px-[11px] max-md:aria-selected:py-3',
  '[.broker-section.is-scroll-driven_&]:min-h-[clamp(32px,6.4svh,58px)] [.broker-section.is-scroll-driven_&]:py-[clamp(6px,1.7svh,17px)] [.broker-section.is-scroll-driven_&]:aria-selected:py-[clamp(5px,calc(1.7svh_-_1px),16px)]',
  'max-md:portrait:[.broker-section.is-scroll-driven_&]:min-h-[58px] max-md:portrait:[.broker-section.is-scroll-driven_&]:p-3 max-md:portrait:[.broker-section.is-scroll-driven_&]:aria-selected:p-[11px]',
  'max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:min-h-11 max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:p-[9px] max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:aria-selected:p-2',
  'max-md:landscape:[.broker-section.is-scroll-driven_&]:min-h-[30px] max-md:landscape:[.broker-section.is-scroll-driven_&]:px-[11px] max-md:landscape:[.broker-section.is-scroll-driven_&]:py-1.5 max-md:landscape:[.broker-section.is-scroll-driven_&]:aria-selected:px-2.5 max-md:landscape:[.broker-section.is-scroll-driven_&]:aria-selected:py-[5px]',
  // Desktop: the feature list lines up with the top and bottom edge of the preview frame.
  'lg:[.broker-section.is-scroll-driven_&]:[flex:1_1_0] lg:[.broker-section.is-scroll-driven_&]:aria-selected:grow-[1.5]',
  'lg:[.broker-section.is-scroll-driven_.broker-tabs_&]:min-h-0 lg:[.broker-section.is-scroll-driven_.broker-tabs_&]:py-0.5 lg:[.broker-section.is-scroll-driven_.broker-tabs_&]:aria-selected:py-0.5',
  'lg:max-[75rem]:[.broker-section.is-scroll-driven_.broker-tabs_&]:aria-selected:grow-[2.2]',
  'lg:[.broker-section.is-scroll-driven_.broker-tabs_&]:after:top-1/2 lg:[.broker-section.is-scroll-driven_.broker-tabs_&]:after:[translate:0_-50%]',
].join(' ');

const tabTitle = 'flex items-center gap-3 pr-[17px] text-[clamp(13px,1.1vw,16px)] leading-[1.3] font-semibold max-lg:gap-2 max-lg:text-[13px] max-md:gap-[7px] max-md:text-[12px] max-md:landscape:[.broker-section.is-scroll-driven_&]:text-[11px]';
const indicator = 'grid size-[26px] shrink-0 place-items-center rounded-lg border border-[#e4deec] bg-[#f4f1f8] text-[9px] font-medium tabular-nums text-[#a194b0] group-aria-selected:border-[#b89cde35] group-aria-selected:bg-[#b89cde15] group-aria-selected:text-[#d4b7fa] max-md:size-[22px] max-md:rounded-md max-md:text-[8px]';
const description = [
  'mt-[7px] hidden max-w-[310px] pl-[38px] text-[clamp(11px,.9vw,13px)] leading-[1.55] font-normal',
  'group-aria-selected:block group-aria-selected:pl-[38px] group-aria-selected:text-[#bfb5cb]',
  'max-lg:text-[10px] max-md:mt-1.5 max-md:pl-3 max-md:group-aria-selected:pl-4 max-md:[.broker-section.is-scroll-driven_&]:pl-[29px]',
  'max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:hidden',
  'max-md:landscape:[.broker-section.is-scroll-driven_&]:mt-1 max-md:landscape:[.broker-section.is-scroll-driven_&]:text-[9px]',
].join(' ');

const preview = 'pointer-events-none absolute inset-0 block h-full w-full object-contain opacity-0 select-none [-webkit-user-drag:none] [transform:translateY(var(--preview-shift,0px))] [transition:opacity_.28s_ease,transform_.34s_ease] motion-reduce:[transition:none] [&.is-active]:opacity-100 [&.is-active]:[transform:translateY(0)]';

const features = [
  ['overview', 'Aynzenix Platform', 'Deliver a premium trading experience.'],
  ['design', 'Intuitive Design', 'A clear workspace that puts your markets first.'],
  ['accounts', 'Flexible Accounts', 'Keep your trading accounts organized in one place.'],
  ['chart', 'Chart Trading', 'Bring analysis and order planning into one view.'],
  ['alerts', 'Smart Alerts', 'Keep the market moves that matter in focus.'],
  ['mobile', 'Mobile Access', 'Your trading workspace, wherever you go.'],
];

/** Scroll-driven feature tabs; broker-tabs.js selects tabs and swaps the preview image. */
export default function Broker() {
  return (
    <section id="broker-platform" aria-labelledby="broker-heading" className="broker-section relative z-2 px-[clamp(22px,3vw,58px)] pt-[60px] pb-16 text-[#1b1b1d] [background:linear-gradient(180deg,var(--brand-paper),var(--brand-white)_35%,var(--brand-paper))] min-[100rem]:py-20 max-lg:px-7 max-lg:pt-12 max-lg:pb-[54px] max-md:px-5 max-md:pt-[42px] max-md:pb-[46px]">
      <div className="broker-scroll-track relative">
        <div className="[.broker-section.is-scroll-driven_&]:sticky [.broker-section.is-scroll-driven_&]:top-(--broker-pin-top,16px) [.broker-section.is-scroll-driven_&]:flex [.broker-section.is-scroll-driven_&]:h-(--broker-group-height,auto) [.broker-section.is-scroll-driven_&]:flex-col [.broker-section.is-scroll-driven_&]:gap-(--broker-heading-gap,36px)">
          <div className="broker-heading mx-auto max-w-[1250px] text-center [.broker-section.is-scroll-driven_&]:w-full [.broker-section.is-scroll-driven_&]:shrink-0">
            <p className="mb-4 flex items-center justify-center gap-[9px] text-[9px] font-semibold tracking-[1.9px] text-(--brand-purple-ink) max-md:mb-3 max-md:text-[8px] max-md:tracking-[1.5px]"><span className="size-1.5 rounded-[50%] bg-[#9871d5] [box-shadow:0_0_0_4px_#9871d510]" aria-hidden="true" /> THE AYNZENIX WORKSPACE</p>
            <h2 id="broker-heading" className="text-[clamp(30px,3.1vw,48px)] leading-[1.1] font-[650] tracking-[-1.8px] text-balance text-(--brand-ink) max-md:text-[clamp(27px,6.4vw,35px)] max-md:leading-[1.15] max-md:tracking-[-.9px] max-md:portrait:[@media(max-height:620px)]:text-[23px] [@media(max-height:500px)]:landscape:text-[clamp(22px,3vw,28px)] [@media(max-height:500px)]:landscape:leading-[1.12] [@media(max-height:500px)]:landscape:tracking-[-.65px]">Designed for Brokers.<br className="hidden max-md:block" />{' '}<span className="text-(--brand-purple-ink)">Built for Traders.</span></h2>
            <p className="mx-auto mt-4 max-w-[650px] text-[clamp(13px,1vw,15px)] leading-[1.7] font-normal text-balance text-(--brand-muted) max-md:portrait:mt-3.5 max-md:portrait:max-w-[520px] max-md:portrait:text-[12px] max-md:portrait:leading-[1.65] max-md:portrait:[@media(max-height:620px)]:mt-2.5 max-md:portrait:[@media(max-height:620px)]:line-clamp-2 max-md:portrait:[@media(max-height:620px)]:text-[11px] max-md:portrait:[@media(max-height:620px)]:leading-normal [@media(max-height:500px)]:landscape:mt-2 [@media(max-height:500px)]:landscape:max-w-[750px] [@media(max-height:500px)]:landscape:text-[11px] [@media(max-height:500px)]:landscape:leading-normal">One workspace. Every perspective. Explore the features that bring your markets, accounts, and trading tools together.</p>
          </div>
          <div className="mx-auto mt-[65px] grid max-w-[1540px] grid-cols-[minmax(250px,.85fr)_minmax(0,2fr)] items-stretch gap-[clamp(24px,3.2vw,50px)] min-[100rem]:mt-[76px] max-lg:mt-[43px] max-lg:grid-cols-[minmax(215px,.8fr)_minmax(0,1.6fr)] max-lg:gap-6 max-md:mt-[31px] max-md:grid-cols-[1fr] max-md:gap-6 [.broker-section.is-scroll-driven_&]:relative [.broker-section.is-scroll-driven_&]:top-auto [.broker-section.is-scroll-driven_&]:my-0 [.broker-section.is-scroll-driven_&]:h-(--broker-frame-height,620px) [.broker-section.is-scroll-driven_&]:min-h-0 [.broker-section.is-scroll-driven_&]:w-full [.broker-section.is-scroll-driven_&]:flex-1 [.broker-section.is-scroll-driven_&]:items-center lg:[.broker-section.is-scroll-driven_&]:content-center lg:[.broker-section.is-scroll-driven_&]:items-stretch max-md:portrait:[.broker-section.is-scroll-driven_&]:grid-rows-[auto_minmax(0,1fr)] max-md:portrait:[.broker-section.is-scroll-driven_&]:gap-4 max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:gap-3 max-md:landscape:[.broker-section.is-scroll-driven_&]:grid-cols-[minmax(180px,.8fr)_minmax(0,1.7fr)] max-md:landscape:[.broker-section.is-scroll-driven_&]:gap-5">
            <div className="broker-tabs flex flex-col justify-start gap-3 max-md:grid max-md:grid-cols-2 max-md:gap-[9px] [.broker-section.is-scroll-driven_&]:w-full [.broker-section.is-scroll-driven_&]:gap-[clamp(4px,1.1svh,12px)] [.broker-section.is-scroll-driven_&]:self-center lg:[.broker-section.is-scroll-driven_&]:self-stretch lg:[.broker-section.is-scroll-driven_&]:pt-[35px] lg:[.broker-section.is-scroll-driven_&]:contain-size lg:max-[75rem]:[.broker-section.is-scroll-driven_&]:gap-1.5 max-md:portrait:[.broker-section.is-scroll-driven_&]:h-min max-md:portrait:[.broker-section.is-scroll-driven_&]:gap-[9px] max-md:portrait:[.broker-section.is-scroll-driven_&]:[align-self:start] max-md:portrait:[@media(max-height:620px)]:[.broker-section.is-scroll-driven_&]:gap-[7px] max-md:landscape:[.broker-section.is-scroll-driven_&]:flex max-md:landscape:[.broker-section.is-scroll-driven_&]:flex-col max-md:landscape:[.broker-section.is-scroll-driven_&]:gap-[5px]" role="tablist" aria-label="Trading platform features" aria-orientation="vertical">
              {features.map(([key, title, text], index) => (
                <button key={key} className={tab} id={`broker-tab-${key}`} type="button" role="tab" aria-selected={index === 0} aria-controls="broker-preview-panel" tabIndex={index === 0 ? 0 : -1} data-preview={`platform-${key}.svg`} data-title={title} data-description={text}>
                  <span className={tabTitle}><span className={indicator} aria-hidden="true">{`0${index + 1}`}</span>{title}</span>
                  <span className={description}>{text}</span>
                </button>
              ))}
            </div>
            <div className="min-w-0 self-center rounded-[13px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#9879cf] focus-visible:outline-solid max-lg:sticky max-lg:top-6 max-lg:[align-self:start] max-md:relative max-md:inset-auto [.broker-section.is-scroll-driven_&]:relative [.broker-section.is-scroll-driven_&]:inset-auto [.broker-section.is-scroll-driven_&]:self-center max-md:portrait:[.broker-section.is-scroll-driven_&]:flex max-md:portrait:[.broker-section.is-scroll-driven_&]:h-full max-md:portrait:[.broker-section.is-scroll-driven_&]:flex-col max-md:portrait:[.broker-section.is-scroll-driven_&]:items-stretch max-md:portrait:[.broker-section.is-scroll-driven_&]:justify-center" id="broker-preview-panel" role="tabpanel" aria-labelledby="broker-tab-overview" tabIndex={0} aria-busy="false">
              <div className="flex min-h-[35px] items-center justify-between gap-4 px-[3px] pb-[11px] text-[10px] text-[#72677f] max-md:min-h-[30px] max-md:pb-[9px] max-md:text-[9px]" aria-hidden="true">
                <span className="inline-flex items-center gap-[7px]"><span className="size-[5px] rounded-[50%] bg-[#9c7cc8]" /> <span id="broker-feature-label">Aynzenix Platform</span></span>
                <span className="flex items-center gap-[17px] text-[7px] tracking-[1px] text-[#aaa2b3] max-md:gap-0 max-md:text-[0px]">DEMO WORKSPACE <span id="broker-feature-step" className="text-[9px] tracking-[1.5px] tabular-nums text-[#8c739f]">01 / 06</span></span>
              </div>
              <div className="relative aspect-[1280/660] w-full overflow-hidden rounded-[14px] border border-[#bfb5ce] bg-[#142030] [box-shadow:0_24px_60px_#3b265b13,0_0_0_5px_#ece7f33d] max-md:rounded-[10px] max-md:[box-shadow:0_12px_30px_#19253817] [.broker-section.is-scroll-driven_&]:max-h-[calc(var(--broker-frame-height,620px)_-_35px)] max-md:portrait:[.broker-section.is-scroll-driven_&]:max-h-[calc(100%_-_30px)] max-md:portrait:[.broker-section.is-scroll-driven_&]:shrink-0">
                <img className={`is-active ${preview}`} id="broker-preview-a" src="/images/platform-overview.svg" alt="Aynzenix platform preview with a watchlist and candlestick chart. Illustrative demo workspace." width="1280" height="660" decoding="async" draggable={false} />
                <img className={preview} id="broker-preview-b" alt="" width="1280" height="660" decoding="async" draggable={false} aria-hidden="true" />
              </div>
              <p className="sr-only" id="broker-preview-status" aria-live="polite" aria-atomic="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
