import siteMap from '../../site-map.cjs';

const { groups } = siteMap;

const introductions = {
  turnkey: [['Your vision.', 'Ready to launch.'], 'Explore technology solutions for your next brokerage or exchange.'],
  products: [['A Unified Suite,', 'Wider Potential'], 'Meet the components behind an integrated dealing operation.', 'Speak with us'],
  platforms: [['Choose Where', 'Business Happens'], 'Select terminals suited to your company and clientele.', 'Get in touch'],
  services: [['Expertise for', 'your next move.'], 'Explore platform support, integrations, and technology services.'],
  company: [['The people.', 'The possibilities.'], 'Get to know Aynzenix, our ideas, and the ways we can grow together.'],
};

// src/navigation.js toggles is-scrolled, has-open-menu, is-hidden and hidden, and finds
// elements by the site-header, nav-dropdown, mega-menu and mobile-menu-group class names.
const headerClass = [
  'site-header fixed top-[14px] right-6 left-6 z-50 rounded-[26px] border border-[#e2e5f02e] text-white',
  'bg-[linear-gradient(115deg,#252e30bd,#344255b8_65%,#556078b3)] backdrop-blur-[24px] backdrop-saturate-125',
  'shadow-[0_8px_35px_#0709141a,inset_0_1px_0_#ffffff12]',
  '[transform:translateY(0)] [transition:transform_.3s_cubic-bezier(.22,.61,.36,1),background-color_.25s,box-shadow_.25s] motion-reduce:[transition:none]',
  '[&.is-scrolled]:shadow-[0_10px_35px_#07091433]',
  '[&.is-scrolled:not(.has-open-menu)]:bg-[linear-gradient(115deg,#222831dd,#3c465bdd)]',
  '[&.has-open-menu]:border-[#ffffff10] [&.has-open-menu]:bg-[linear-gradient(115deg,#20252ef2,#3b4459f2)]',
  '[&.is-hidden]:pointer-events-none [&.is-hidden]:[transform:translateY(calc(-100%_-_30px))]',
  'lg:max-xl:right-[18px] lg:max-xl:left-[18px]',
  'max-lg:top-2.5 max-lg:right-[14px] max-lg:left-[14px] max-lg:rounded-[21px]',
  'max-[37.5625rem]:right-2.5 max-[37.5625rem]:left-2.5',
].join(' ');

const chevron = "after:size-1.5 after:border-r after:border-b after:border-current after:content-[''] after:[transform:translateY(-2px)_rotate(45deg)] group-open:after:[transform:translateY(1px)_rotate(225deg)]";

const summaryBase = `${chevron} inline-flex cursor-pointer list-none items-center gap-2 rounded-[15px] px-[19px] py-[17px] text-[12px] font-semibold select-none transition-colors hover:bg-[#cfddf21c] hover:text-white group-open:bg-[#cfddf21c] group-open:text-white lg:max-xl:px-[13px] lg:max-xl:text-[11px] [&::-webkit-details-marker]:hidden`;

function MegaMenu({ group, current }) {
  const [title, text, action = 'Let’s talk'] = introductions[group.slug];
  const hasCurrent = group.items.some(item => current === `/${group.slug}/${item.slug}`);

  return (
    <details className="nav-dropdown mega-menu group static">
      <summary className={`${summaryBase} ${hasCurrent ? 'bg-[#cfddf21c] text-white' : 'text-[#edf0f6]'}`}>{group.label}</summary>
      <div aria-label={`${group.label} options`} className="absolute top-[92px] right-0 left-0 mx-auto max-h-[calc(100dvh-126px)] w-[calc(100%-48px)] max-w-[1120px] overflow-y-auto overscroll-contain rounded-[20px] border border-[#b899f51f] bg-[#151621f7] px-7 pt-7 shadow-[0_30px_90px_#0006,inset_0_1px_0_#ffffff05] lg:max-xl:max-w-[1000px]">
        <div className="grid grid-cols-[.8fr_2fr] gap-[25px] lg:max-xl:grid-cols-[.7fr_2fr] lg:max-xl:gap-[18px]">
          <div className="flex flex-col items-start border-r border-[#ffffff0d] pt-[17px] pr-6 pb-[25px] pl-[9px]">
            <span className="text-[8px] font-medium tracking-[1.8px] text-(--brand-violet)">EXPLORE {group.label}</span>
            <h2 className="mt-[21px] text-[29px] leading-[1.12] font-medium tracking-[-1.2px] text-[#f2eef8]">{title[0]}<br />{title[1]}</h2>
            <p className="mt-[15px] max-w-[210px] text-[12px] leading-[1.7] text-(--brand-muted-dark)">{text}</p>
            <a className="mt-7 inline-flex items-center gap-[38px] text-[11px] text-(--brand-violet)" href="/contact">{action}</a>
          </div>
          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] content-start gap-x-3 gap-y-[7px] pb-[21px] lg:max-xl:gap-1.5">
            {group.items.map(item => {
              const href = `/${group.slug}/${item.slug}`;
              return (
                <a key={href} href={href} aria-current={current === href ? 'page' : undefined} className="mega-card flex min-h-[87px] min-w-0 items-start gap-3 rounded-[11px] border border-transparent px-3 py-[15px] text-[#e8e5ed] transition-colors duration-200 hover:border-[#b49bd71c] hover:bg-[#b792e80b] aria-[current=page]:border-[#b49bd71c] aria-[current=page]:bg-[#b792e80b] motion-reduce:transition-none">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] leading-normal font-medium tracking-[-.1px]">{item.label}</h3>
                    <p className="mt-[5px] text-[11px] leading-normal text-(--brand-muted-dark)">{item.description}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </details>
  );
}

const mobileRow = 'rounded-lg px-3 py-3 text-[14px] leading-5 text-neutral-300 hover:bg-white/5 hover:text-white';

function MobileGroup({ group, current }) {
  return (
    <details className="nav-dropdown mobile-menu-group group">
      <summary className={`${chevron} ${mobileRow} flex cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden`}>{group.label}</summary>
      <div className="flex flex-col gap-[7px] pt-[5px] pb-[14px]">
        {group.items.map(item => {
          const href = `/${group.slug}/${item.slug}`;
          return (
            <a key={href} href={href} aria-current={current === href ? 'page' : undefined} className="flex justify-between gap-[15px] rounded-[9px] bg-(--brand-raised) px-[15px] py-[13px] text-[13px] text-[#f2f3f7] aria-[current=page]:outline-1 aria-[current=page]:outline-[#b79ae8] aria-[current=page]:outline-solid">
              <span>{item.label}<small className="mt-[5px] block text-[11px] leading-normal text-(--brand-muted-dark)">{item.description}</small></span>
            </a>
          );
        })}
      </div>
    </details>
  );
}

/** `current` is the route being shown, used to highlight it in the menus. */
export default function Header({ current }) {
  return (
    <>
      <header className={headerClass}>
        <div className="mx-auto flex h-20 items-center justify-between gap-4 px-[clamp(22px,2.5vw,46px)] lg:max-xl:px-[22px] max-lg:h-[68px] max-lg:px-[19px] max-[37.5625rem]:h-[62px] max-[37.5625rem]:px-4">
          <a href="/" className="flex shrink-0 items-center" aria-label="Aynzenix home">
            <img src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix Technology Limited" width="56" height="56" className="size-[62px] object-contain max-lg:size-[54px] max-[37.5625rem]:size-[50px]" />
          </a>

          <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-[clamp(5px,1.1vw,21px)] lg:flex lg:max-xl:gap-0.5">
            {groups.map(group => <MegaMenu key={group.slug} group={group} current={current} />)}
            <a href="/contact" aria-current={current === '/contact' ? 'page' : undefined} className="ml-[7px] inline-flex min-h-[50px] items-center gap-5 rounded-[15px] border border-[#dce3f359] bg-[#d2dceb16] px-6 py-[14px] text-[12px] font-semibold text-white transition-colors hover:border-[#ecf0f7a3] hover:bg-[#d2dceb2b] lg:max-xl:px-[18px] lg:max-xl:text-[11px]">CONTACT US</a>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button id="menu-toggle" className="flex size-10 items-center justify-center rounded-full border border-[#ffffff17] bg-[#ffffff12] transition-colors hover:bg-[#ffffff15] lg:hidden" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-navigation">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>

        <nav id="mobile-navigation" aria-label="Mobile navigation" className="hidden max-h-[calc(100dvh-116px)] overflow-y-auto overscroll-contain rounded-b-[25px] border-t border-[#b899f51f] bg-[#171e2bf5] px-[18px] pt-3 pb-6 max-lg:max-h-[calc(100dvh-100px)] max-lg:rounded-b-[20px] max-[37.5625rem]:max-h-[calc(100dvh-91px)] lg:hidden">
          {groups.map(group => <MobileGroup key={group.slug} group={group} current={current} />)}
          <a className={`${mobileRow} block`} href="/documentation" aria-current={current === '/documentation' ? 'page' : undefined}>PRODUCTS DOCUMENTATION</a>
          <a className={`${mobileRow} block`} href="/contact" aria-current={current === '/contact' ? 'page' : undefined}>CONTACT US</a>
        </nav>
      </header>
      <div className="navigation-backdrop fixed inset-x-0 top-[108px] bottom-0 z-[45] bg-[#060c1a99] max-lg:top-[86px] max-[37.5625rem]:top-20" hidden aria-hidden="true" />
    </>
  );
}
