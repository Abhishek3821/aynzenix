import { Plate, Sphere } from '../mam/art';

// Drawings for the PAMM page: one shared pool, and bowls that fill in proportion to each share.
// The gradients come from <ArtDefs /> on the page.
const art = { fill: 'none', 'aria-hidden': true };
const surface = { violet: '#cbb2fb', cyan: '#8fe9e6', pink: '#f4b6cb' };

const Bowl = ({ x, y, rx, tone }) => {
  const ry = rx * .2;
  const depth = rx * 1.15;
  return (
    <>
      <ellipse cx={x} cy={y + depth * .98} rx={rx * .5} ry={rx * .09} fill="#0b0c14" opacity=".35" />
      <path d={`M${x - rx} ${y}C${x - rx} ${y + depth * 1.3} ${x + rx} ${y + depth * 1.3} ${x + rx} ${y}z`} fill={`url(#mam-${tone})`} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffffff" fillOpacity=".9" />
      <ellipse cx={x} cy={y + ry * .12} rx={rx * .93} ry={ry * .86} fill={surface[tone]} />
    </>
  );
};

const shares = [
  [140, 372, 112, 'violet', 34, 250],
  [364, 420, 82, 'cyan', 24, 330],
  [548, 388, 58, 'pink', 15, 402],
];
export function PourArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 640 540" {...art}>
      {/* Each stream ends on the surface of its bowl; the pool is drawn last, over the top of the streams. */}
      {shares.map(([x, y, rx, tone, width, from]) => (
        <g key={x}>
          <Bowl x={x} y={y} rx={rx} tone={tone} />
          <ellipse cx={x} cy={y + 2} rx={width * 1.1} ry={width * .24} fill="#ffffff" opacity=".6" />
          <path d={`M${from} 200C${from} 290 ${x} 250 ${x} ${y + 2}`} stroke={surface[tone]} strokeWidth={width} />
        </g>
      ))}
      <Bowl x={326} y={70} rx={196} tone="violet" />
    </svg>
  );
}

// Promise drawings share one 240 x 200 canvas.
export const promiseArt = {
  brand: <><Plate x={120} y={160} rx={92} h={14} /><Plate x={120} y={128} rx={68} h={14} /><Plate x={120} y={98} rx={46} h={14} /><Sphere x={120} y={62} r={32} tone="cyan" /></>,
  share: <><path d="M120 52C120 100 46 80 46 126M120 52V126M120 52C120 100 194 80 194 126" stroke="#a87ff0" strokeWidth="7" /><Sphere x={120} y={50} r={36} shadow={false} /><Sphere x={46} y={146} r={30} /><Sphere x={120} y={146} r={24} tone="cyan" /><Sphere x={194} y={146} r={17} tone="pink" /></>,
  view: <><path d="M150 128 196 174" stroke="url(#mam-shield)" strokeWidth="18" strokeLinecap="round" /><Sphere x={106} y={84} r={34} tone="cyan" shadow={false} /><circle cx="106" cy="84" r="64" fill="url(#mam-glass)" stroke="#7543d6" strokeWidth="10" /></>,
};

// Three layers of one system; each lines up with a benefit beside it.
export function LayersArt({ className }) {
  return (
    <svg className={className} viewBox="0 0 600 520" {...art}>
      <path d="M300 90V430" stroke="#e6dbff" strokeOpacity=".5" strokeWidth="3" />
      <Plate x={300} y={410} rx={250} h={26} />
      <Sphere x={150} y={376} r={34} tone="pink" /><Sphere x={300} y={384} r={42} tone="cyan" /><Sphere x={444} y={378} r={30} tone="pearl" />
      <Plate x={300} y={256} rx={196} h={24} />
      <Sphere x={218} y={224} r={36} tone="cyan" /><Sphere x={384} y={226} r={30} tone="pink" />
      <Plate x={300} y={118} rx={136} h={22} />
      <Sphere x={300} y={70} r={56} />
    </svg>
  );
}
