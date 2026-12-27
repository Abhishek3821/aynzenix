const violet = '[--editorial-tint:#9470ce]';
const cyan = '[--editorial-tint:#69bfca]';
const notchRight = '[clip-path:polygon(0_0,49%_0,59%_6%,100%_6%,100%_100%,0_100%)]';
const notchLeft = '[clip-path:polygon(0_6%,38%_6%,48%_0,100%_0,100%_100%,0_100%)]';
const short = 'flex-[0_0_28%]';

const columns = [
  {
    depth: 70,
    place: 'max-md:col-[1] max-md:row-[1]',
    images: [
      { src: 'style-orange', alt: 'Creative streetwear portrait in a sunlit architectural setting.', frame: `${violet} ${notchRight} flex-1` },
      { src: 'style-detail', alt: 'A relaxed portrait with a confident individual style.', frame: `${cyan} ${short}`, focus: 'object-[center_24%]' },
    ],
  },
  {
    depth: 180,
    place: 'pt-[75px] max-lg:pt-[60px] max-md:col-[2] max-md:row-[1] max-md:pt-9',
    images: [{ src: 'style-green', alt: 'Expressive portrait with violet and blue studio lighting.', frame: `${violet} ${notchLeft} flex-1` }],
  },
  {
    depth: 110,
    place: 'items-stretch pt-[65px] max-lg:pt-[45px] max-md:col-[3] max-md:row-[1] max-md:pt-5',
    images: [{ src: 'style-yellow', alt: 'A thoughtful portrait in warm natural light.', frame: `${violet} flex-1` }],
  },
  {
    depth: 210,
    place: 'pt-[75px] max-lg:pt-[60px] max-md:col-[1] max-md:row-[2] max-md:pt-0',
    images: [{ src: 'style-blue', alt: 'A professional portrait in a tailored suit.', frame: `${cyan} ${notchRight} flex-1` }],
  },
  {
    depth: 90,
    place: 'max-md:col-[2/4] max-md:row-[2] max-md:flex-row',
    images: [
      { src: 'style-portrait', alt: 'An individual portrait in soft natural light.', frame: `${cyan} ${notchLeft} flex-1` },
      { src: 'style-blue', alt: 'A detail of a tailored professional look.', frame: `${violet} ${short} max-md:flex-1`, focus: 'object-[50%_63%]' },
    ],
  },
];

export default function EditorialSection() {
  return (
    <section id="perspectives" aria-labelledby="editorial-heading" className="relative z-2 overflow-hidden bg-(--brand-paper) px-[clamp(20px,2.7vw,52px)] pt-[46px] pb-[42px] text-(--brand-ink) max-md:px-[18px] max-md:pt-[37px] max-md:pb-8">
      <div data-reveal="rise" className="mx-auto mb-[29px] max-w-[1200px] text-center max-md:mb-6">
        <p className="text-[8px] font-medium tracking-[1.8px] text-(--brand-muted) max-md:text-[6px] max-md:tracking-[1.2px]">INDIVIDUAL PERSPECTIVES. SHARED POSSIBILITIES.</p>
        <h2 id="editorial-heading" className="mt-3.5 text-[clamp(30px,3.7vw,58px)] leading-[1.12] font-semibold tracking-[-2px] text-balance max-md:text-[32px] max-md:tracking-[-1.2px]">A world of <span className="text-(--brand-purple-ink)">bold perspectives.</span></h2>
      </div>
      <div className="mx-auto grid h-[clamp(460px,61svh,700px)] w-full max-w-[1800px] grid-cols-5 gap-[clamp(14px,1.65vw,27px)] max-lg:h-[480px] max-lg:gap-3.5 max-md:h-auto max-md:max-w-[650px] max-md:grid-cols-3 max-md:grid-rows-[330px_240px] max-md:gap-[13px]">
        {columns.map(column => (
          <div key={column.images[0].src} data-depth={column.depth} className={`flex min-h-0 min-w-0 flex-col gap-[clamp(14px,1.65vw,27px)] max-lg:gap-3.5 max-md:gap-3 ${column.place}`}>
            {column.images.map(image => (
              <figure key={image.alt} className={`group relative isolate min-h-0 overflow-hidden rounded-[30px] bg-(--editorial-tint) after:pointer-events-none after:absolute after:inset-0 after:bg-(--editorial-tint) after:opacity-[.18] after:mix-blend-color after:content-[''] max-lg:rounded-[22px] max-md:rounded-[19px] ${image.frame}`}>
                <img className={`block h-full w-full object-cover [filter:saturate(.65)] [transition:transform_.6s_cubic-bezier(.2,.65,.3,1)] group-hover:[transform:scale(1.045)] motion-reduce:[transition:none] motion-reduce:group-hover:[transform:none] ${image.focus || 'object-[center_35%]'}`} src={`/images/${image.src}.jpg`} alt={image.alt} width="650" height="1000" loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
