import EditorialLink, { lightTone } from './editorial-link';
import { eyebrow } from './eyebrow';

const tabs = [
  { key: 'trader', label: 'Trading Desk', view: 'YOUR STOREFRONT', title: 'Trade your way', description: 'Give clients one clear place to watch currency pairs, act on their ideas and see your brand every time they return.', link: 'Open the platform', href: '/products/aynx-trader', noteTitle: 'MADE FOR BUSY DAYS', note: 'Start at home. Check in while out.', image: 'forex-broker-workspace.svg' },
  { key: 'core', label: 'Back Office', view: 'BEHIND THE COUNTER', title: 'Stay in charge', description: 'Help your team look after client accounts, handle requests and keep daily tasks from slipping through the gaps.', link: 'See how it runs', href: '/products/aynx-core', noteTitle: 'LESS CHASING', note: 'Clear records. Calmer conversations.', image: 'platform-accounts.svg' },
  { key: 'connect', label: 'Integrations', view: 'THE MISSING LINKS', title: 'Fit it together', description: 'Connect the payment, data and business services your brokerage depends on, so each team has what it needs.', link: 'Plan your links', href: '/products/aynx-connect', noteTitle: 'ROOM TO CHANGE', note: 'Keep useful tools. Add new ones.', image: 'platform-design.svg' },
];
const thumb = 'group relative grid min-w-0 flex-col cursor-pointer grid-cols-[62px_minmax(0,1fr)] items-center gap-2.5 rounded-[11px] border border-(--brand-border) bg-[#ffffff85] p-[9px] text-left text-[#8d829b] [transition:border-color_.2s,background-color_.2s] hover:border-[#b69dd0] aria-selected:border-[#9974cc] aria-selected:bg-[#eee6f7] aria-selected:text-(--brand-purple-ink) aria-selected:[box-shadow:inset_0_-2px_0_#9974cc33] aria-selected:[outline:0] aria-selected:hover:border-[#b69dd0] motion-reduce:[transition:none] md:max-[68.8125rem]:grid-cols-[1fr] md:max-[68.8125rem]:gap-[7px] max-md:grid-cols-[1fr] max-md:flex-1 max-md:gap-[7px] max-md:p-1.5';

export default function Explorer() {
  return (
    <section className="grid grid-cols-[minmax(245px,.7fr)_minmax(0,1.8fr)] grid-rows-[auto_auto_auto] [align-items:start] gap-x-[45px] gap-y-[25px] bg-(--brand-paper) px-[clamp(18px,3vw,55px)] pt-[35px] pb-[clamp(65px,7vw,110px)] text-(--brand-ink) md:max-[68.8125rem]:grid-cols-[minmax(215px,.8fr)_minmax(0,1.6fr)] md:max-[68.8125rem]:gap-[25px] max-md:grid-cols-[1fr] max-md:gap-[22px] max-md:px-2 max-md:pt-[25px] max-md:pb-[50px]" aria-labelledby="fx-explorer-heading">
      <header className="col-[1/-1] mb-[15px] flex items-end justify-between gap-[35px] max-md:col-[1] max-md:mb-0 max-md:flex-col max-md:items-start max-md:gap-[17px]">
        <div>
          <p className={`${eyebrow} text-(--brand-purple-ink)`}>SEE IT BEFORE YOU DECIDE</p>
          <h2 id="fx-explorer-heading" className="mt-4 text-[clamp(33px,3.3vw,53px)] leading-[1.07] font-medium tracking-[-1.9px] max-md:text-[clamp(32px,7.7vw,47px)] max-md:tracking-[-1.5px]">Look inside your future brokerage.</h2>
        </div>
        <p className="max-w-[310px] text-[clamp(16px,1.15vw,20px)] leading-[1.9] text-(--brand-muted) max-md:m-0 max-md:leading-[1.7]">Switch between the client, operations and integration views.</p>
      </header>
      <div className="col-[1] row-[2/4] flex flex-col items-start self-stretch pt-7 max-md:row-[4] max-md:pt-[7px]">
        <span id="fx-explorer-view" className="text-[14px] font-semibold text-(--brand-purple-ink)">{tabs[0].view}</span>
        <h3 className="mt-[22px] text-[clamp(25px,2.4vw,37px)] leading-[1.12] font-medium tracking-[-1.2px] max-md:mt-3.5 max-md:text-[29px]" id="fx-explorer-product-title">{tabs[0].title}</h3>
        <p className="mt-5 min-h-[115px] max-w-[315px] text-[clamp(16px,1.15vw,20px)] leading-[1.85] text-(--brand-muted) max-md:mt-[15px] max-md:min-h-0 max-md:max-w-[500px]" id="fx-explorer-description">{tabs[0].description}</p>
        <EditorialLink className={`${lightTone} mt-5 gap-5 pl-[17px] text-[15px]`} id="fx-explorer-link" href={tabs[0].href}>{tabs[0].link}</EditorialLink>
        <div className="mt-auto w-full pt-[30px] pb-[15px] max-md:pt-6">
          <span id="fx-explorer-note-title" className="block border-t border-t-(--brand-border) pt-[23px] text-[14px] font-semibold text-[#6d5a7f]">{tabs[0].noteTitle}</span>
          <p id="fx-explorer-note" className="mt-3 text-[clamp(16px,1.15vw,20px)] leading-[1.8] text-(--brand-muted)">{tabs[0].note}</p>
        </div>
      </div>
      <div className="group col-[2] row-[2] w-full min-w-0 max-md:col-[1]" id="fx-explorer-panel" role="tabpanel" aria-labelledby="fx-explorer-tab-trader" aria-busy="false">
        <div className="relative flex aspect-[1.7] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-transparent px-7 pt-[50px] pb-[30px] md:max-[68.8125rem]:px-[18px] md:max-[68.8125rem]:pt-[45px] md:max-[68.8125rem]:pb-7 max-md:aspect-[1.55] max-md:rounded-[14px] max-md:px-3 max-md:pt-[43px] max-md:pb-[25px]">
          <img className="relative block h-auto w-full rounded-lg border border-[#a895bd66] [box-shadow:0_12px_24px_#28183929] [transition:opacity_.2s] group-aria-busy:opacity-55 motion-reduce:[transition:none]" id="fx-explorer-preview" src="/images/forex-broker-workspace.svg" alt="Trading Desk: illustrative demo workspace." width="1280" height="660" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="fx-explorer-thumbnails col-[2] row-[3] grid grid-cols-[repeat(3,minmax(0,1fr))] justify-center gap-[13px] md:max-[68.8125rem]:gap-2 max-md:col-[1] max-md:justify-start max-md:gap-2" role="tablist" aria-label="Choose a platform preview" aria-orientation="vertical">
        {tabs.map((tab, i) => (
          <button key={tab.key} className={thumb} id={`fx-explorer-tab-${tab.key}`} type="button" role="tab" aria-selected={i === 0} aria-controls="fx-explorer-panel" tabIndex={i ? -1 : 0} data-preview={tab.image} data-title={tab.title} data-view={tab.view} data-description={tab.description} data-link={tab.link} data-href={tab.href} data-note-title={tab.noteTitle} data-note={tab.note} data-label={tab.label}>
            <img className="block h-10 w-[62px] rounded-[5px] object-cover opacity-80 group-aria-selected:opacity-100 md:max-[68.8125rem]:h-11 md:max-[68.8125rem]:w-full max-md:h-[39px] max-md:w-full" src={`/images/${tab.image}`} alt="" width="1280" height="660" loading="lazy" />
            <span className="text-left text-[15px] leading-[1.4] max-md:text-center">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" id="fx-explorer-status" aria-live="polite" aria-atomic="true" />
    </section>
  );
}
