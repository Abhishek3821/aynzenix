const backImage = 'pointer-events-none absolute top-1/2 h-[86%] w-[61%] rounded-[15px] border border-[#ffffff24] object-cover object-center opacity-[.37] select-none [-webkit-user-drag:none] [filter:blur(4px)_brightness(.8)] max-md:h-[84%] max-md:w-[65%] max-md:rounded-[9px] max-md:[filter:blur(2.5px)_brightness(.7)]';
const frontImage = 'pointer-events-none absolute inset-0 block h-full w-full object-contain opacity-0 select-none [-webkit-user-drag:none] [transform:translateX(var(--gallery-shift,0px))_scale(1.012)] [transition:opacity_.4s_ease,transform_.45s_ease] motion-reduce:[transition:none] [&.is-active]:opacity-100 [&.is-active]:[transform:translateX(0)_scale(1)]';
const arrow = 'absolute top-1/2 z-3 grid size-[46px] cursor-pointer place-items-center rounded-[50%] border border-[#ffffff40] bg-[#11121ad9] text-[#f5f4fa] [box-shadow:0_5px_20px_#0004] [transform:translateY(-50%)] [transition:background-color_.2s,border-color_.2s] motion-reduce:[transition:none] [&:hover]:border-[#c3aae688] [&:hover]:bg-[#3d3154] max-md:size-[34px] max-md:bg-[#15131eee]';

const arrows = [
  { id: 'gallery-previous', label: 'Previous image', side: 'left-[3.5%] max-md:left-0', path: 'm14 5-7 7 7 7' },
  { id: 'gallery-next', label: 'Next image', side: 'right-[3.5%] max-md:right-0', path: 'm10 5 7 7-7 7' },
];

/** Carousel driven by platform-gallery.js. */
export default function PlatformGallery() {
  return (
    <section id="platform-gallery" aria-labelledby="platform-gallery-heading" aria-roledescription="carousel" className="relative z-2 flex h-svh min-h-0 flex-col overflow-hidden bg-(--brand-background) px-[clamp(18px,2.5vw,48px)] pt-[clamp(20px,4svh,46px)] pb-[clamp(18px,3svh,32px)] text-[#ececf1] max-md:px-3.5 [@media(max-height:500px)]:landscape:py-3.5">
      <h2 id="platform-gallery-heading" data-reveal="rise" className="mx-auto mb-[clamp(14px,3svh,32px)] max-w-[1200px] flex-none px-2.5 text-center text-[clamp(26px,min(3.2vw,6svh),50px)] leading-[1.17] font-semibold tracking-[-1.5px] text-balance text-[#f3f1f8] max-md:text-[clamp(25px,min(6.5vw,5.2svh),36px)] max-md:leading-[1.2] max-md:tracking-[-.8px] [@media(max-height:500px)]:landscape:mb-2.5 [@media(max-height:500px)]:landscape:text-[clamp(21px,5.8svh,28px)]">Your Markets.<br className="hidden max-md:block [@media(max-height:500px)]:landscape:hidden" />{' '}<span className="text-[#b99be7]">One Powerful Workspace.</span></h2>
      <div id="platform-gallery-stage" className="relative isolate mx-auto min-h-0 w-full max-w-[1840px] flex-auto touch-pan-y select-none">
        <div className="pointer-events-none absolute bottom-[2%] left-[19%] h-[40%] w-[62%] rounded-[50%] [background:radial-gradient(ellipse,#6942b122,transparent_68%)] [filter:blur(30px)]" aria-hidden="true" />
        <img className={`${backImage} left-0 [transform:translateY(-50%)_perspective(1500px)_rotateY(7deg)_scale(.97)]`} id="gallery-back-previous" src="/images/showcase-mobile.svg" alt="" aria-hidden="true" width="1280" height="660" loading="lazy" decoding="async" draggable={false} />
        <img className={`${backImage} right-0 [transform:translateY(-50%)_perspective(1500px)_rotateY(-7deg)_scale(.97)]`} id="gallery-back-next" src="/images/showcase-design.svg" alt="" aria-hidden="true" width="1280" height="660" loading="lazy" decoding="async" draggable={false} />
        <div className="absolute top-1/2 left-1/2 z-2 aspect-[1280/660] max-h-[94%] w-[min(76%,1280px,calc((100svh_-_160px)*1.9394))] overflow-hidden rounded-[12px] border border-[#e7e9ee80] bg-[#f7f9fc] [box-shadow:0_30px_65px_#0009,0_0_35px_#8f76ba13] [transform:translate(-50%,-50%)] max-md:w-[min(90%,calc((100svh_-_160px)*1.9394))] max-md:rounded-[8px] [@media(max-height:500px)]:landscape:w-[min(76%,calc((100svh_-_100px)*1.9394))]">
          <img className={`is-active ${frontImage}`} id="gallery-front-a" src="/images/showcase-overview.svg" alt="Aynzenix trading platform overview in a light interface. Illustrative demo workspace." width="1280" height="660" loading="lazy" decoding="async" draggable={false} />
          <img className={frontImage} id="gallery-front-b" alt="" aria-hidden="true" width="1280" height="660" decoding="async" draggable={false} />
        </div>
        {arrows.map(item => (
          <button key={item.id} className={`${arrow} ${item.side}`} id={item.id} type="button" aria-label={item.label}>
            <svg className="max-md:size-4" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={item.path} /></svg>
          </button>
        ))}
      </div>
      <p className="sr-only" id="gallery-announcement" aria-live="polite" aria-atomic="true" />
    </section>
  );
}
