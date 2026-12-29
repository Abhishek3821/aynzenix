import { inner, lead, light, screen, title } from '../pamm/shared';

const points = [
  ['Send one instruction', 'Reach every account in the selected group.'],
  ['Arrange your groups', 'Sort investors by strategy, risk style or mandate.'],
  ['Respond with control', 'Adjust allocation or suspend participation when circumstances change.'],
];

export default function Manager() {
  return (
    <section className={`${screen} ${light}`} id="mam-manager" aria-labelledby="mam-manager-heading">
      {/* The photo fills half the screen, edge to edge. */}
      <img className="absolute inset-y-0 right-0 h-full w-1/2 object-cover object-[70%_50%] max-lg:static max-lg:order-last max-lg:-mx-[clamp(16px,3.5vw,56px)] max-lg:mt-6 max-lg:-mb-[clamp(16px,3.5svh,32px)] max-lg:h-auto max-lg:min-h-[180px] max-lg:w-auto max-lg:max-w-none max-lg:flex-1 max-lg:basis-0" src="/images/core/working.jpg" alt="Two people working side by side at their computers" width="1200" height="800" loading="lazy" />
      <div className={`${inner} max-lg:flex-none lg:pr-[54%]`}>
        <h2 id="mam-manager-heading" className={title}>Forex MAM Software for Efficient Trade Management</h2>
        <p className={`${lead} mt-4 leading-[1.55]!`}>Trade allocation software for money managers should make a busy session easier to follow. This is multi account trading software for fund managers who want less repeated order entry.</p>
        <ul className="mt-[clamp(14px,4svh,44px)] flex flex-1 flex-col justify-evenly gap-[clamp(12px,2.4svh,24px)]">
          {points.map(([name, text]) => (
            <li key={name}>
              <h3 className="font-[Georgia,serif] text-[clamp(22px,min(2.3vw,4.8svh),42px)] leading-[1.15] text-(--brand-primary)">{name}</h3>
              <p className="mt-1 text-[clamp(16px,1.25vw,20px)] leading-[1.55] text-(--brand-muted)">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
