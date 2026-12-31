import siteMap from '../../site-map.cjs';

const pages = slug => siteMap.groups.find(group => group.slug === slug).items.map(item => ({ ...item, href: `/${slug}/${item.slug}` }));

const shell = 'relative z-2 px-[clamp(22px,4vw,72px)] py-[clamp(52px,9svh,104px)] max-md:px-[18px]';
const label = 'text-[13px] font-semibold tracking-[.12em]';
const heading = 'mt-4 text-[clamp(34px,4vw,68px)] leading-[1.05] font-semibold tracking-[-.045em] text-balance';
const copy = 'text-[clamp(16px,1.15vw,19px)] leading-[1.6] text-pretty';
const action = 'inline-flex min-h-[48px] items-center gap-3 rounded-[30px] bg-(--brand-primary) px-6 text-[15px] font-semibold text-(--brand-white) [transition:background-color_.2s] hover:bg-(--brand-primary-hover) motion-reduce:[transition:none]';
const focus = 'focus-visible:[outline:3px_solid_#9a7ad8] focus-visible:[outline-offset:3px]';

/** The platforms as a list of large links, then the products as cards. Names and lines come from the site map. */
export default function Suite() {
  return (
    <>
      <section id="platforms" aria-labelledby="platforms-heading" className={`${shell} bg-(--brand-background) text-[#f3f1f8]`}>
        <div className="mx-auto grid max-w-[1460px] grid-cols-[.8fr_1.2fr] gap-[clamp(28px,6vw,110px)] max-lg:grid-cols-1">
          <div data-reveal="rise" className="self-start lg:sticky lg:top-[110px]">
            <p className={`${label} text-(--brand-violet)`}>PLATFORMS</p>
            <h2 id="platforms-heading" className={heading}>Choose Where <span className="text-(--brand-violet)">Business Happens</span></h2>
            <p className={`${copy} mt-5 max-w-[30em] text-(--brand-muted-dark)`}>Select terminals suited to your company and clientele.</p>
            <a href="/contact" className={`${action} ${focus} mt-7`}>Get in touch <span aria-hidden="true">↗</span></a>
          </div>
          <ul className="border-t border-[#ffffff24]">
            {pages('platforms').map(item => (
              <li key={item.href} className="border-b border-[#ffffff24]">
                <a href={item.href} className={`${focus} group grid min-h-[clamp(72px,9.6svh,96px)] grid-cols-[1fr_1.15fr_auto] items-center gap-x-6 py-3 [transition:color_.2s] hover:text-(--brand-violet) motion-reduce:[transition:none] max-md:grid-cols-[1fr_auto] max-md:py-4`}>
                  <h3 className="text-[clamp(24px,2.3vw,40px)] leading-[1.1] font-medium tracking-[-.04em]">{item.label}</h3>
                  <p className="text-[clamp(15px,1.1vw,18px)] leading-[1.5] text-(--brand-muted-dark) max-md:col-[1] max-md:row-[2] max-md:mt-1.5">{item.description}</p>
                  <span className="text-[22px] max-md:col-[2] max-md:row-[1/3]" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="products" aria-labelledby="products-heading" className={`${shell} bg-[#ece4fc] text-(--brand-ink)`}>
        <div className="mx-auto max-w-[1460px]">
          <div data-reveal="rise" className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start">
            <div>
              <p className={`${label} text-(--brand-purple-ink)`}>PRODUCTS</p>
              <h2 id="products-heading" className={heading}>A Unified Suite, <span className="text-(--brand-primary) lg:block">Wider Potential</span></h2>
            </div>
            <div className="max-w-[27em]">
              <p className={`${copy} text-[#4d4661]`}>Meet the components behind an integrated dealing operation.</p>
              <a href="/contact" className={`${action} ${focus} mt-5`}>Speak with us <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <ul className="mt-[clamp(26px,5svh,52px)] grid grid-cols-3 gap-[clamp(12px,1.2vw,20px)] max-lg:grid-cols-2 max-md:grid-cols-1">
            {pages('products').map(item => (
              <li key={item.href} data-reveal="rise" className="flex">
                <a href={item.href} className={`${focus} flex min-h-[clamp(170px,23svh,230px)] w-full flex-col justify-between gap-6 rounded-[24px] bg-white p-[clamp(20px,2vw,32px)] [transition:background-color_.25s,color_.25s] hover:bg-(--brand-primary) hover:text-white motion-reduce:[transition:none] max-md:min-h-[136px]`}>
                  <h3 className="flex items-start justify-between gap-4 text-[clamp(24px,2vw,34px)] leading-[1.1] font-semibold tracking-[-.04em]">{item.label}<span className="text-[20px]" aria-hidden="true">↗</span></h3>
                  <p className="text-[clamp(16px,1.15vw,19px)] leading-[1.45]">{item.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
