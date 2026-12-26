// src/navigation.js lifts the photo cards in turn (is-lifted) and finds them by these class names.
const card = [
  'absolute origin-[center_85%] will-change-transform [--card-lift:0px] [--lift:-105px] max-[37.5625rem]:[--lift:-65px]',
  '[transform:translate3d(0,var(--card-lift),0)_rotate(var(--card-angle))]',
  '[transition:transform_.75s_cubic-bezier(.2,.75,.25,1),box-shadow_.5s] motion-reduce:[transition:none]',
  'w-[19%] h-[clamp(225px,21vw,310px)] max-[37.5625rem]:h-[187px]',
  '[&:hover]:z-5 [&:hover]:[--card-lift:var(--lift)] [&:hover]:shadow-[0_18px_40px_#0007]',
  'focus-visible:z-5 focus-visible:[--card-lift:var(--lift)] focus-visible:shadow-[0_18px_40px_#0007]',
].join(' ');

const photoCard = `footer-photo-card ${card} [&.is-lifted]:z-5 [&.is-lifted]:[--card-lift:var(--lift)] [&.is-lifted]:shadow-[0_18px_40px_#0007] flex flex-col bg-(--brand-paper) px-[7px] pt-[7px] text-(--brand-ink) shadow-[0_7px_24px_#0005] max-[37.5625rem]:w-[29%] max-[37.5625rem]:px-1 max-[37.5625rem]:pt-1`;

const photos = [
  { href: '#connected-experience', label: 'Discover our connected trading experience', image: ['financial-workspace.jpg', 'A bright workspace for new ideas.', 1000, 1000], caption: 'Room for possibility.', place: '[--card-angle:5deg] left-[3%] bottom-[-70px] max-[37.5625rem]:left-[-6%] max-[37.5625rem]:bottom-[-28px]' },
  { href: '#academy', label: 'Explore Aynzenix Academy', image: ['learning-workspace.jpg', 'People sharing ideas around a laptop.', 1000, 650], caption: 'Always keep learning.', place: '[--card-angle:-12deg] left-[17%] bottom-[-117px] max-[37.5625rem]:left-[13%] max-[37.5625rem]:bottom-[-67px]' },
  null, // The note card sits here.
  { href: '#broker-platform', label: 'Explore the Aynzenix platform', image: ['platform-chart.svg', 'Aynzenix trading chart and analysis workspace.', 1280, 660], caption: 'A different perspective.', place: '[--card-angle:-6deg] left-[48%] bottom-[-106px] max-[37.5625rem]:left-[49%] max-[37.5625rem]:bottom-[-75px]', position: 'object-[65%_center]' },
  { href: '#perspectives', label: 'Explore our perspectives', image: ['style-green.jpg', 'A creative portrait with colorful studio lighting.', 650, 1000], caption: 'Made for your next move.', place: '[--card-angle:-7deg] left-[63%] bottom-[-27px] max-[37.5625rem]:left-[65%] max-[37.5625rem]:bottom-[-10px]' },
  { href: '#contact', label: 'Connect with Aynzenix', image: ['project-team.jpg', 'A team working on ideas together.', 1200, 720], caption: 'Better, together.', place: '[--card-angle:11deg] left-[79%] bottom-[-47px] max-[37.5625rem]:left-[82%]' },
];

const columns = [
  ['Footer company navigation', 'AYNZENIX', [['/', 'Home'], ['#connected-experience', 'Our approach'], ['#perspectives', 'Perspectives'], ['#contact', 'Contact us', true]]],
  ['Footer platform navigation', 'YOUR WORKSPACE', [['#broker-platform', 'Trading platform'], ['#ai-companion', 'Aynzenix Intelligence'], ['#global-markets', 'Global markets'], ['#platform-gallery', 'Platform showcase']]],
  ['Footer learning navigation', 'KEEP EXPLORING', [['#academy', 'Aynzenix Academy'], ['#academy-topics', 'Learning topics'], ['#recurring-investing', 'Recurring investing'], ['#financial-future', 'Your next chapter']]],
];

/** `home` is put in front of section links, which only exist on the homepage. */
export default function Footer({ home = '' }) {
  const to = href => (href.startsWith('#') ? `${home}${href}` : href);

  return (
    <footer className="photo-footer relative z-2 bg-(--brand-background) pt-[clamp(25px,5vw,80px)] text-[#eeefec] max-[37.5625rem]:pt-[26px]" aria-label="Aynzenix footer">
      <div className="w-full overflow-hidden bg-(--brand-background)">
        <div className="relative isolate h-[clamp(350px,30vw,465px)] overflow-hidden max-[37.5625rem]:h-[430px]">
          <h2 className="absolute top-8 left-8 text-[clamp(26px,3.3vw,52px)] leading-[1.05] font-medium tracking-[-.045em] max-[56.3125rem]:top-[27px] max-[56.3125rem]:left-[25px] max-[56.3125rem]:text-[31px] max-[37.5625rem]:top-[26px] max-[37.5625rem]:left-[23px] max-[37.5625rem]:text-[33px]">Good conversations.<br />Great possibilities.</h2>
          <p className="absolute top-[34px] right-[34px] w-[36%] max-w-[420px] text-[clamp(11px,1.05vw,15px)] leading-[1.6] text-(--brand-muted-dark) max-[56.3125rem]:top-7 max-[56.3125rem]:right-[25px] max-[56.3125rem]:w-[37%] max-[56.3125rem]:text-[11px] max-[37.5625rem]:top-[116px] max-[37.5625rem]:right-6 max-[37.5625rem]:left-6 max-[37.5625rem]:w-auto max-[37.5625rem]:max-w-[360px] max-[37.5625rem]:text-[12px]">More than a platform. A place for fresh perspectives, shared ideas, and your next chapter. Discover a connected world of trading, technology, and learning with Aynzenix.</p>

          <div className="footer-photo-deck absolute inset-0" aria-label="Explore the world of Aynzenix">
            {photos.map(photo => (photo ? (
              <a key={photo.caption} className={`${photoCard} ${photo.place}`} href={to(photo.href)} aria-label={photo.label}>
                <img className={`block min-h-0 w-full flex-1 object-cover ${photo.position || ''}`} src={`/images/${photo.image[0]}`} alt={photo.image[1]} width={photo.image[2]} height={photo.image[3]} loading="lazy" decoding="async" />
                <span className="block flex-[0_0_25px] pt-[7px] text-[clamp(6px,.65vw,10px)] tracking-[.025em] max-[37.5625rem]:basis-[21px] max-[37.5625rem]:text-[6px]">{photo.caption}</span>
              </a>
            ) : (
              <a key="note" className={`footer-note-card ${card} left-[33%] bottom-[-70px] z-2 flex flex-col items-start gap-[14px] bg-(--brand-surface) p-[23px] text-(--brand-muted-dark) shadow-[0_7px_24px_#0004] [--card-angle:3deg] max-[56.3125rem]:gap-2.5 max-[56.3125rem]:p-4 max-[37.5625rem]:bottom-[-41px] max-[37.5625rem]:left-[34%] max-[37.5625rem]:w-[28%] max-[37.5625rem]:gap-2 max-[37.5625rem]:p-3`} href={to('#contact')}>
                <img className="size-[54px] object-contain max-[37.5625rem]:size-9" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="" width="60" height="60" loading="lazy" />
                <span className="text-[clamp(9px,.9vw,13px)] leading-[1.6] max-[37.5625rem]:text-[8px]">One connected world.<br />A world of possibilities.</span>
                <strong className="text-[12px] font-normal text-(--brand-violet) max-[37.5625rem]:text-[10px]">Let&apos;s talk <span aria-hidden="true" className="ml-[15px] max-[37.5625rem]:ml-[5px]">↗</span></strong>
              </a>
            )))}
          </div>
        </div>

        <div className="relative z-6 grid grid-cols-[2fr_repeat(3,1fr)] gap-[35px] border-t border-[#ffffff09] bg-(--brand-background) px-[34px] pt-9 pb-[30px] max-[56.3125rem]:grid-cols-[1.3fr_repeat(3,1fr)] max-[56.3125rem]:gap-6 max-[56.3125rem]:px-[25px] max-[37.5625rem]:grid-cols-[repeat(2,minmax(0,1fr))] max-[37.5625rem]:gap-x-6 max-[37.5625rem]:gap-y-[30px] max-[37.5625rem]:px-[23px] max-[37.5625rem]:py-7">
          <div className="flex flex-col items-start justify-between gap-[34px] max-[37.5625rem]:gap-5">
            <a href="/" aria-label="Aynzenix home"><img className="size-11 object-contain" src="/images/aynzenixLogo2-BY5WS16M.webp" alt="Aynzenix Technology Limited" width="54" height="54" loading="lazy" /></a>
            <p className="text-[clamp(18px,1.8vw,28px)] leading-[1.05] font-medium tracking-[-.6px] max-[37.5625rem]:text-[22px]">Think. Trade.<br />Learn. Connect.<br /><span className="text-(--brand-muted-dark)">Repeat.</span></p>
          </div>
          {columns.map(([label, title, links]) => (
            <nav key={title} className="flex flex-col items-start gap-2.5" aria-label={label}>
              <h3 className="mb-[7px] text-[8px] font-normal tracking-[1.2px] text-[#928aab] max-[56.3125rem]:text-[7px] max-[56.3125rem]:tracking-[.6px] max-[37.5625rem]:text-[8px]">{title}</h3>
              {links.map(([href, text, arrow]) => (
                <a key={href} href={to(href)} className="text-[11px] leading-[1.4] text-(--brand-muted-dark) underline-offset-4 transition-colors duration-200 hover:text-(--brand-violet) hover:underline motion-reduce:transition-none max-[56.3125rem]:text-[10px] max-[37.5625rem]:text-[11px]">
                  {text}{arrow && <> <span aria-hidden="true" className="ml-[5px]">↗</span></>}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="flex items-center justify-between gap-5 px-[34px] py-5 text-[9px] text-[#928aab] max-[56.3125rem]:px-[25px] max-[37.5625rem]:items-start max-[37.5625rem]:gap-[15px] max-[37.5625rem]:px-[23px] max-[37.5625rem]:pt-4 max-[37.5625rem]:pb-[23px] max-[37.5625rem]:text-[8px]">
          <span>© <span id="photo-footer-year" suppressHydrationWarning>{new Date().getFullYear()}</span> Aynzenix. All rights reserved.</span>
          <a className="text-(--brand-muted-dark) max-[37.5625rem]:whitespace-nowrap" href={to('#')}>Back to top <span aria-hidden="true" className="ml-[14px] text-[#c1a3ff]">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
