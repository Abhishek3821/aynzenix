import { dark, inner, round, screen, text, title } from './shared';

// Desktop is four columns by three rows, phones two columns by five.
const tiles = [
  ['sections/server-wires.webp', 'Racks of servers joined by orange and green cables', 'col-1 row-[1/3]'],
  ['hero-exchange-art.svg', 'Purple and teal digital coins', 'col-2 row-1'],
  ['sections/teal-circuit.webp', 'A circuit board glowing teal', 'md:col-3 md:row-1 max-md:col-2 max-md:row-2'],
  ['hero-copy-art.svg', 'A chrome figure wearing a dark visor', 'md:col-4 md:row-[1/3] max-md:col-2 max-md:row-[3/5]', 'object-[center_26%]'],
  ['vortex-city.jpg', 'A city street lit up at dusk', 'md:col-2 md:row-[2/4] max-md:col-1 max-md:row-[3/5]'],
  ['aynzenixLogo2-BY5WS16M.webp', 'Aynzenix Technology Limited', 'md:col-1 md:row-3 max-md:col-1 max-md:row-5', 'object-contain! p-4'],
  ['hero-connect-art.svg', 'A teal cube at the centre of a purple network', 'md:col-3 md:row-[2/4] max-md:col-2 max-md:row-5'],
  ['sections/circuit.webp', 'A close view of a computer chip', 'md:col-4 md:row-3 max-md:hidden'],
];

export default function Mosaic() {
  return (
    <section className={`${screen} ${dark}`} aria-labelledby="cb-mosaic-heading">
      <div className={`${inner} gap-[clamp(14px,3svh,34px)]`}>
        <header className="text-center"><h2 className={title} id="cb-mosaic-heading">More room to grow.</h2><p className={`${text} mt-2`}>People, markets and technology in one view.</p></header>
        <div className="grid flex-1 grid-cols-[1fr_1.2fr_1.2fr_1.4fr] grid-rows-3 gap-[clamp(8px,1vw,16px)] max-md:grid-cols-2 max-md:grid-rows-5">
          {tiles.map(([src, alt, place, fit = '']) => (
            <figure key={src} className={`group relative min-h-0 min-w-0 overflow-hidden border border-[#b899f526] bg-[#0c0a13] ${round} ${place}`}>
              <img className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-104 ${fit}`} src={`/images/${src}`} alt={alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
