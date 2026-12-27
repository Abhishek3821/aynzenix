import { h2, lead, section, wrap } from './ui';

const points = [
  ['Roles for every team', 'Give operations, compliance and sales their own permissions.'],
  ['A trail of changes', 'See who approved, edited or added something, and when.'],
  ['Decisions with context', 'Notes and documents stay attached to the client they belong to.'],
];

export default function Control() {
  return (
    <section aria-labelledby="core-control-heading" className={`${section} bg-(--brand-background) text-(--brand-text)`}>
      <div className={`${wrap} grid grid-cols-2 items-center gap-[clamp(28px,5vw,72px)] max-lg:grid-cols-[minmax(0,1fr)]`}>
        <div>
          <h2 id="core-control-heading" className={h2}>You decide who can do what</h2>
          <p className={`${lead} text-(--brand-muted-dark)`}>Keep sensitive actions with the people responsible for them.</p>
          <ul className="mt-8">
            {points.map(([title, text]) => (
              <li key={title} className="border-t border-[#ffffff14] py-5">
                <h3 className="text-[18px] font-bold">{title}</h3>
                <p className="mt-1.5 max-w-[460px] text-[14px] leading-[1.7] text-(--brand-muted-dark)">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <img className="block aspect-4/5 w-full rounded-[28px] object-cover max-lg:aspect-4/3 max-md:rounded-[20px]" src="/images/core/tower.jpg" alt="Glass office towers seen from street level." width="1200" height="900" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
