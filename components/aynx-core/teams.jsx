// Tabs built from radio buttons, so they work without JavaScript.
const teams = [
  { id: 'ops', label: 'Operations', title: 'Keep requests moving', points: ['See new accounts and funding requests together', 'Find a client and their history quickly', 'Hand work over without losing context'], image: ['project-team.jpg', 1200, 720, 'A team working together on laptops.'], figure: ['Open requests', '24'], show: 'group-has-[#kx-r-ops:checked]/teams:grid' },
  { id: 'comp', label: 'Compliance', title: 'Know what has been checked', points: ['Review documents next to the client profile', 'Track which verifications are still open', 'Keep a record of each decision'], image: ['vortex-institutional.jpg', 720, 480, 'Office towers seen from below.'], figure: ['Checks waiting', '18'], show: 'group-has-[#kx-r-comp:checked]/teams:grid' },
  { id: 'part', label: 'Partners', title: 'Grow with your partners', points: ['View each introducing broker and their clients', 'Follow commission activity', 'Spot which partnerships are active'], image: ['vortex-city.jpg', 720, 480, 'A busy city street between tall buildings.'], figure: ['Sample partners', '36'], show: 'group-has-[#kx-r-part:checked]/teams:grid' },
];

export default function Teams() {
  return (
    <>
      <fieldset className="mb-[34px] flex flex-wrap justify-center gap-2.5">
        <legend className="sr-only">Choose a team</legend>
        {teams.map(({ id, label }, i) => (
          <label key={id} className="cursor-pointer rounded-[40px] border border-[#b899f540] px-[26px] py-3 text-[14px] font-semibold has-checked:border-[#7543d6] has-checked:bg-[#7543d6] has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-[#3acac8]">
            <input className="pointer-events-none absolute opacity-0" type="radio" name="kx-role" id={`kx-r-${id}`} defaultChecked={i === 0} />{label}
          </label>
        ))}
      </fieldset>
      {teams.map(({ id, title, points, image: [src, width, height, alt], figure: [caption, value], show }) => (
        <div key={id} data-team-panel={id} className={`mx-auto hidden max-w-[1100px] grid-cols-[1.2fr_.8fr] items-center gap-10 rounded-[22px] bg-[#191a2e] p-[clamp(24px,4vw,56px)] max-lg:grid-cols-[minmax(0,1fr)] ${show}`}>
          <div>
            <h3 className="text-[clamp(18px,1.5vw,23px)] font-semibold tracking-[-.02em]">{title}</h3>
            <ul>
              {points.map(point => <li key={point} className="relative mt-[18px] pl-[30px] leading-[1.6] text-[#c9c3d8] before:absolute before:top-[.5em] before:left-0 before:size-3 before:rounded before:bg-[#3acac8]">{point}</li>)}
            </ul>
          </div>
          <figure className="relative min-w-0">
            <img className="block aspect-4/3 h-full w-full rounded-[18px] object-cover" src={`/images/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            <figcaption className="absolute bottom-3.5 left-3.5 grid gap-0.5 rounded-[14px] bg-[#0b0c14e6] px-[18px] py-3.5 text-[12px] text-[#c9c3d8]">
              {caption}<b className="text-[28px] text-white">{value}</b><small className="text-[10px] text-[#9a93ad]">Demo figure</small>
            </figcaption>
          </figure>
        </div>
      ))}
    </>
  );
}
