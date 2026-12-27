import { h2, section, wrap } from './ui';

const quotes = [
  ['Our morning starts with one screen instead of four spreadsheets.', 'Head of operations', 'workshop', 'A team planning work with notes on a wall.', 'bg-(--brand-purple-soft)'],
  ['I can see a client’s documents and history before I approve anything.', 'Compliance officer', 'documents', 'Hands sorting documents next to a calculator.', 'bg-(--brand-cyan-soft)'],
  ['Partners stop asking where their commission stands. They can see it.', 'Partnership manager', 'present', 'A presentation in a meeting room.', 'bg-[#fdf0d8]'],
];

export default function Voices() {
  return (
    <section aria-labelledby="core-voices-heading" className={`${section} bg-white`}>
      <div className={wrap}>
        <h2 id="core-voices-heading" className={h2}>What a better day sounds like</h2>
        <div className="mt-10 grid grid-cols-3 gap-4 max-lg:grid-cols-[minmax(0,1fr)]">
          {quotes.map(([quote, role, image, alt, tone]) => (
            <figure key={role} className={`flex flex-col overflow-hidden rounded-[24px] max-md:rounded-[20px] ${tone}`}>
              <img className="block aspect-video w-full object-cover" src={`/images/core/${image}.jpg`} alt={alt} width="1200" height="900" loading="lazy" decoding="async" />
              <blockquote className="p-7 pb-5 text-[clamp(19px,1.8vw,23px)] leading-[1.45] font-medium tracking-[-.015em]">“{quote}”</blockquote>
              <figcaption className="mt-auto px-7 pb-7 text-[14px] font-semibold">{role}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-(--brand-muted)">Sample quotes for layout. They are not from real customers.</p>
      </div>
    </section>
  );
}
