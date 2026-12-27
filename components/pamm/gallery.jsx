import { dark, inner, lead, primary, screen, slide, swipe, title } from './shared';

const items = [
  ['vortex-institutional.jpg', 'Institutional brokerage architecture', 'Broker infrastructure'],
  ['core/meeting.jpg', 'Two colleagues celebrating at a meeting table', 'Account management'],
  ['core/present.jpg', 'A team listening to a presentation', 'Performance in perspective'],
  ['core/office.jpg', 'A team working in an open office', 'Manager workspace'],
  ['vortex-city.jpg', 'Connected global financial district', 'A connected ecosystem'],
];

export default function Gallery() {
  return (
    <section className={`${screen} ${dark} [background-image:radial-gradient(ellipse_at_50%_0%,#7543d652,transparent_55%)]`} aria-labelledby="pamm-gallery-heading">
      <div className={`${inner} items-center text-center`}>
        <h2 id="pamm-gallery-heading" className={`${title} text-[clamp(36px,min(7vw,11svh),104px)]!`}>Build your edge.</h2>
        <p className={`${lead} mt-2`}>Individual tools, one connected ecosystem, built around your brokerage.</p>
        {/* Panels widen on hover to show more of each picture. */}
        <ul className={`${swipe} mt-[clamp(14px,3.5svh,40px)] flex-1 self-stretch gap-3 text-left md:flex`}>
          {items.map(([image, alt, caption]) => (
            <li key={image} className={`${slide} relative min-h-[250px] min-w-0 overflow-hidden rounded-[22px] border border-(--pm-line) bg-(--pm-panel) transition-[flex-grow] duration-500 motion-reduce:transition-none md:flex-1 md:hover:flex-[2.2]`}>
              <img className="absolute inset-0 h-full w-full object-cover" src={`/images/${image}`} alt={alt} width="600" height="600" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,#0b0c14f2)] px-4 pt-14 pb-4 text-[14px]">{caption}</span>
            </li>
          ))}
        </ul>
        <a className={`${primary} mt-[clamp(14px,3.5svh,36px)]`} href="/contact">Build your PAMM experience</a>
      </div>
    </section>
  );
}
