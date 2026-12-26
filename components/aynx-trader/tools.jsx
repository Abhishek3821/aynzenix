import { focus, h2, section, text } from './styles';

const tools = [
  { id: 'chart', name: 'Charting', summary: 'Read price action across timeframes.', alt: 'Charting workspace with candlesticks and indicators.', caption: 'Multi-timeframe charts with drawing tools, indicators and one-click trading from the chart.' },
  { id: 'overview', name: 'Workspace', summary: 'Arrange panels the way you trade.', alt: 'Platform overview with watchlist, chart and positions.', caption: 'Watchlist, chart, positions and history arranged in a layout each trader can save.' },
  { id: 'alerts', name: 'Alerts', summary: 'Know when a level is reached.', alt: 'Price alerts panel.', caption: 'Price and indicator alerts that follow traders from desktop to phone.' },
  { id: 'accounts', name: 'Accounts', summary: 'Manage funds without leaving the platform.', alt: 'Account management screen.', caption: 'Accounts, deposits and statements in the same place as the trading screen.' },
  { id: 'mobile', name: 'Mobile', summary: 'The same platform, in a pocket.', alt: 'Mobile trading screens.', caption: 'The full ticket, charts and alerts on iOS and Android.' },
];

const list = [
  'at-tools-list flex flex-col border-t border-[#e3ddec]',
  'max-[56.3125rem]:mx-[calc(-1*clamp(20px,4.5vw,56px))] max-[56.3125rem]:flex-row max-[56.3125rem]:gap-[8px] max-[56.3125rem]:overflow-x-auto',
  'max-[56.3125rem]:border-t-0 max-[56.3125rem]:px-[clamp(20px,4.5vw,56px)] max-[56.3125rem]:py-[2px]',
  'max-[56.3125rem]:[scrollbar-width:none] max-[56.3125rem]:[scroll-snap-type:x_proximity] max-[56.3125rem]:[&::-webkit-scrollbar]:hidden',
  'max-md:mx-[-20px] max-md:px-[20px] max-[25.0625rem]:mx-[-16px] max-[25.0625rem]:px-[16px]',
].join(' ');

const tab = [
  'group/tab relative grid cursor-pointer gap-[4px] border-b border-[#e3ddec] py-[20px] pr-[4px] pl-[22px] text-left text-(--brand-muted) [transition:color_.2s]',
  "before:absolute before:top-[22px] before:bottom-[22px] before:left-0 before:w-[3px] before:rounded-[3px] before:bg-(--brand-primary) before:content-['']",
  'before:[transform:scaleY(0)] before:[transition:transform_.3s] aria-selected:before:[transform:scaleY(1)]',
  'max-[56.3125rem]:flex-none max-[56.3125rem]:rounded-[999px] max-[56.3125rem]:border max-[56.3125rem]:px-[18px] max-[56.3125rem]:py-[10px] max-[56.3125rem]:[scroll-snap-align:start]',
  'max-[56.3125rem]:before:hidden max-[56.3125rem]:aria-selected:border-[#1d1a2b] max-[56.3125rem]:aria-selected:bg-[#1d1a2b]',
  focus,
].join(' ');

const name = [
  'text-[21px] font-semibold tracking-[-.02em] text-[#1d1a2b] opacity-55 [transition:opacity_.2s]',
  'group-[[aria-selected=false]:hover]/tab:opacity-85 group-aria-selected/tab:opacity-100',
  'max-[56.3125rem]:text-[15px] max-[56.3125rem]:opacity-75 max-[56.3125rem]:group-aria-selected/tab:text-white',
].join(' ');

// src/aynx-trader.js swaps the image and caption from the tab's data attributes.
export default function Tools() {
  const [first] = tools;
  return (
    <section className={`${section} bg-(--brand-paper) text-[#1d1a2b]`} aria-labelledby="at-tools-heading">
      <header className="flex [align-items:end] justify-between gap-[30px] max-[56.3125rem]:block">
        <h2 id="at-tools-heading" className={`${h2} max-w-[13ch]`}>The tools your traders open every day.</h2>
        <p className={`${text} text-(--brand-muted) max-[56.3125rem]:mt-[12px]`}>Choose one to see it in the platform.</p>
      </header>
      <div className="mt-[clamp(40px,7vh,72px)] grid grid-cols-[minmax(230px,.34fr)_1fr] [align-items:start] gap-[clamp(24px,4vw,64px)] max-[56.3125rem]:grid-cols-[1fr] max-[56.3125rem]:gap-[24px]">
        <div className={list} role="tablist" aria-label="Platform tools" aria-orientation="vertical">
          {tools.map((tool, i) => (
            <button key={tool.id} className={tab} role="tab" id={`at-tab-${tool.id}`} aria-controls="at-panel" aria-selected={i === 0} tabIndex={i === 0 ? undefined : -1} data-src={`/images/showcase-${tool.id}.svg`} data-alt={tool.alt} data-caption={tool.caption}>
              <strong className={name}>{tool.name}</strong><span className="text-[14px] max-[56.3125rem]:hidden">{tool.summary}</span>
            </button>
          ))}
        </div>
        <figure className="overflow-hidden rounded-[22px] bg-[#0f1019] [box-shadow:0_50px_90px_-50px_#2a1b4dcc] max-md:rounded-[16px]" id="at-panel" role="tabpanel" aria-labelledby={`at-tab-${first.id}`}>
          <div className="flex items-center gap-[7px] border-b border-[#ffffff12] px-[18px] py-[13px] max-md:px-[14px] max-md:py-[10px]" aria-hidden="true">
            {[0, 1, 2].map(dot => <i key={dot} className="h-[10px] w-[10px] rounded-[50%] bg-[#ffffff26]" />)}
            <span className="ml-[14px] rounded-[6px] bg-[#ffffff0d] px-[14px] py-[4px] text-[12px] text-[#8d86a0] max-md:text-[11px]">trader.yourbrand.com</span>
          </div>
          <img className="aspect-[1280/660] w-full object-cover [transition:opacity_.25s] motion-reduce:[transition:none] [&.is-swapping]:opacity-0" id="at-tools-img" src={`/images/showcase-${first.id}.svg`} alt={first.alt} width="1280" height="660" loading="lazy" decoding="async" />
          <figcaption className="border-t border-[#ffffff12] px-[20px] pt-[16px] pb-[18px] text-[14px] leading-[1.55] text-[#b4aec4] max-md:px-[16px] max-md:py-[14px] max-md:text-[13px]" id="at-tools-caption">{first.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
