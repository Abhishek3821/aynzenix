import { focusWhite } from './styles';

// Image slider. 21:9 landscape images work best (2400px wide or more). Add or remove entries freely; the dots follow.
const slides = [
  { image: 'vortex-city.jpg', width: 720, height: 480, alt: 'A city street at dusk lined with office towers.' },
  { image: 'vortex-markets.jpg', width: 720, height: 480, alt: 'Candlestick chart with moving averages on a dark screen.', loading: 'lazy' },
  { image: 'project-team.jpg', width: 1200, height: 720, alt: 'A team planning around a table.', loading: 'lazy' },
  { image: 'vortex-institutional.jpg', width: 720, height: 480, alt: 'Glass towers in a financial district seen from below.', loading: 'lazy' },
  { image: 'learning-workspace.jpg', width: 1000, height: 650, alt: 'Two colleagues reviewing a platform on a laptop.', loading: 'lazy' },
];

const arrow = side => [
  `at-slide-btn at-slide-${side} absolute top-1/2 z-2 grid h-[56px] w-[56px] cursor-pointer place-items-center rounded-[50%] border border-[#ffffff59] bg-[#0b0c1459] text-white`,
  '[transform:translateY(-50%)] [transition:background_.25s,color_.25s,transform_.25s] motion-reduce:[transition:none]',
  '[&:hover]:bg-white [&:hover]:text-(--brand-background) [&:hover]:[transform:translateY(-50%)_scale(1.06)]',
  'active:[transform:translateY(-50%)_scale(.96)] [&:hover:active]:[transform:translateY(-50%)_scale(.96)]',
  'max-md:h-[42px] max-md:w-[42px]',
  side === 'prev' ? 'left-[22px] max-md:left-[12px]' : 'right-[22px] max-md:right-[12px]',
  focusWhite,
].join(' ');

const chevron = d => <svg className="max-md:h-[18px] max-md:w-[18px]" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

// src/aynx-trader.js moves the track, adds is-dragging and creates the dot buttons (their classes are there).
export default function Showcase() {
  return (
    <section className="bg-(--brand-paper) px-[14px] max-md:px-[10px]" aria-roledescription="carousel" aria-label="AynX Trader in use">
      <div className="group/slider relative aspect-[21/9] touch-pan-y overflow-hidden rounded-[32px] bg-[#161724] max-md:aspect-[4/3] max-md:rounded-[22px]" id="at-slider">
        <div className="at-slides flex h-full [transition:transform_.9s_cubic-bezier(.65,0,.35,1)] will-change-transform motion-reduce:[transition:none] group-[.is-dragging]/slider:[transition:none]">
          {slides.map((slide, i) => (
            <figure key={slide.image} className="h-full flex-[0_0_100%]" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
              <img className="h-full w-full object-cover select-none [-webkit-user-drag:none]" src={`/images/${slide.image}`} alt={slide.alt} width={slide.width} height={slide.height} loading={slide.loading} decoding="async" />
            </figure>
          ))}
        </div>
        <button type="button" className={arrow('prev')} aria-label="Previous image">{chevron('M15 5l-7 7 7 7')}</button>
        <button type="button" className={arrow('next')} aria-label="Next image">{chevron('M9 5l7 7-7 7')}</button>
        <div className="at-slide-dots absolute bottom-[20px] left-1/2 z-2 flex gap-[8px] rounded-[999px] bg-[#0b0c1459] px-[12px] py-[8px] [transform:translateX(-50%)] max-md:bottom-[12px] max-md:px-[10px] max-md:py-[6px]" role="group" aria-label="Choose an image" />
      </div>
    </section>
  );
}
