import EditorialLink, { lightTone } from './editorial-link';
import { LinksArt, OfficeArt, TradingArt } from './explorer-art';
import { eyebrow } from './eyebrow';

const views = [
  { key: 'trader', label: 'Trading Desk', view: 'YOUR STOREFRONT', title: 'Trade your way', description: 'Give clients one clear place to watch currency pairs, act on their ideas and see your brand every time they return.', link: 'Open the platform', href: '/products/aynx-trader', noteTitle: 'MADE FOR BUSY DAYS', note: 'Start at home. Check in while out.', Art: TradingArt, tile: 'bg-[#7543d6]', tone: 'text-[#6233bd]', stage: 'bg-[linear-gradient(135deg,#9a6cf0,#5a2fb4)]', icon: 'M5 19V11M12 19V5M19 19v-6' },
  { key: 'core', label: 'Back Office', view: 'BEHIND THE COUNTER', title: 'Stay in charge', description: 'Help your team look after client accounts, handle requests and keep daily tasks from slipping through the gaps.', link: 'See how it runs', href: '/products/aynx-core', noteTitle: 'LESS CHASING', note: 'Clear records. Calmer conversations.', Art: OfficeArt, tile: 'bg-[#0d7f7a]', tone: 'text-[#0b6d69]', stage: 'bg-[linear-gradient(135deg,#2bb3ac,#0d5a66)]', icon: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01' },
  { key: 'connect', label: 'Integrations', view: 'THE MISSING LINKS', title: 'Fit it together', description: 'Connect the payment, data and business services your brokerage depends on, so each team has what it needs.', link: 'Plan your links', href: '/products/aynx-connect', noteTitle: 'ROOM TO CHANGE', note: 'Keep useful tools. Add new ones.', Art: LinksArt, tile: 'bg-[#b83f76]', tone: 'text-[#a3346a]', stage: 'bg-[linear-gradient(135deg,#e07aa8,#8a2f78)]', icon: 'M9 15l6-6M10 7l2-2a4 4 0 0 1 6 6l-2 2M14 17l-2 2a4 4 0 0 1-6-6l2-2' },
];

/** Three views of one brokerage. Opening a row on the left shows its drawing on the right. */
export default function Explorer() {
  return (
    <section className="fx-explorer flex min-h-svh flex-col justify-center gap-[clamp(14px,2.6svh,32px)] bg-(--brand-paper) px-[clamp(18px,3vw,55px)] pt-[clamp(84px,12.5svh,112px)] pb-[clamp(18px,3.5svh,44px)] text-(--brand-ink) max-md:px-2 max-md:pt-10" aria-labelledby="fx-explorer-heading">
      <header className="mx-auto flex w-full max-w-[1560px] items-end justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3">
        <div>
          <p className={`${eyebrow} text-(--brand-purple-ink)`}>SEE IT BEFORE YOU DECIDE</p>
          <h2 id="fx-explorer-heading" className="mt-2 text-[clamp(30px,min(3.3vw,6.6svh),56px)] leading-[1.07] font-medium tracking-[-.04em]">Look inside your future brokerage.</h2>
        </div>
        <p className="max-w-[310px] text-[clamp(16px,1.1vw,19px)] leading-[1.55] text-(--brand-muted)">Switch between the client, operations and integration views.</p>
      </header>
      <div className="mx-auto grid w-full max-w-[1560px] grid-cols-[minmax(0,.62fr)_minmax(0,1fr)] gap-[clamp(16px,2vw,36px)] max-lg:grid-cols-1">
        <div className="flex flex-col gap-2.5 max-lg:order-2">
          {views.map((item, i) => (
            <div key={item.key} data-view={item.key} data-on={i === 0 ? '' : undefined} className="group rounded-[20px] border border-(--brand-border) bg-[#ffffff80] transition-colors duration-300 hover:border-[#b69dd0] data-on:border-[#c9b4ea] data-on:bg-white lg:data-on:grow motion-reduce:transition-none">
              <h3>
                <button type="button" id={`fx-view-${item.key}`} aria-expanded={i === 0} aria-controls={`fx-view-${item.key}-text`} className="flex w-full cursor-pointer items-center gap-3.5 rounded-[20px] p-[clamp(8px,1.5svh,18px)] text-left text-[clamp(17px,1.25vw,21px)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7543d6]">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-[12px] text-white ${item.tile}`}><svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.icon} /></svg></span>
                  {item.label}
                  <svg className="mr-2 ml-auto h-5 w-5 text-(--brand-muted) transition-transform duration-300 group-data-on:rotate-180 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </button>
              </h3>
              <div id={`fx-view-${item.key}-text`} role="region" aria-labelledby={`fx-view-${item.key}`} inert={i !== 0} className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-400 ease-out group-data-on:grid-rows-[1fr] motion-reduce:transition-none">
                <div className="min-h-0 overflow-hidden">
                  <div className="px-[clamp(14px,1.4vw,24px)] pt-1 pb-[clamp(12px,2.2svh,28px)]">
                    <p className={`text-[14px] font-semibold ${item.tone}`}>{item.view}</p>
                    <h4 className="mt-1.5 text-[clamp(24px,min(2.3vw,4.6svh),42px)] leading-[1.12] font-medium tracking-[-.035em]">{item.title}</h4>
                    <p className="mt-2 max-w-[52ch] text-[clamp(16px,1.08vw,20px)] leading-[1.55] text-(--brand-muted)">{item.description}</p>
                    <div className="mt-[clamp(12px,2.2svh,30px)] flex flex-wrap items-center gap-x-6 gap-y-3">
                      <EditorialLink className={`${lightTone} gap-4 pl-[17px] text-[15px]`} href={item.href}>{item.link}</EditorialLink>
                      <div><p className="text-[14px] font-semibold text-[#6d5a7f]">{item.noteTitle}</p><p className="text-[15px] leading-[1.5] text-(--brand-muted)">{item.note}</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative min-h-[clamp(230px,60vw,560px)] overflow-hidden rounded-[clamp(20px,2vw,32px)] lg:min-h-[clamp(400px,62svh,640px)]">
          {views.map(({ key, stage, Art }, i) => (
            <div key={key} data-art={key} data-on={i === 0 ? '' : undefined} className={`invisible absolute inset-0 opacity-0 transition-[opacity,visibility] duration-400 data-on:visible data-on:opacity-100 motion-reduce:transition-none ${stage}`}><Art /></div>
          ))}
        </div>
      </div>
    </section>
  );
}
