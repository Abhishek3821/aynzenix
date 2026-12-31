import { colourVars } from '../platforms/shared';
import { body, dark, inner, lead, light, primary, screen, secondary } from '../pamm/shared';

export { body, inner, lead } from '../pamm/shared';

// Full-screen section layouts shared by the Connect, service, company, contact and documentation pages.
// A page picks a different layout for every section (see pages.js) and sets its own colours:
// --pd and --pl are the dark and light backgrounds, --c1 to --c4 are accents that carry dark text.

export const ink = 'text-[#16131f]';
export const accents = ['bg-(--c1)', 'bg-(--c2)', 'bg-(--c3)', 'bg-(--c4)'];
export const face = 'font-(family-name:--face) [font-weight:var(--weight,600)] tracking-[-.045em] text-balance';
export const head = `${face} text-[clamp(28px,min(4.2vw,7.6svh),70px)] leading-[1.05]`;
// --fit (set by page.jsx) makes long headings smaller, so a section still fits one screen.
export const huge = `${face} text-[max(34px,calc(clamp(42px,min(7vw,13svh),128px)*var(--fit,1)))] leading-[1]`;
export const name = `${face} text-[clamp(18px,min(2.3vw,4.6svh),42px)] leading-[1.08]`;
export const small = 'text-[clamp(15px,min(1.25vw,2.5svh),20px)] leading-[1.45]';
export const gap = 'gap-[clamp(8px,1vw,16px)]';

/** `fit` scales the `huge` headings of one section when its text is long. */
export function Section({ id, tone, className = '', fit, children }) {
  const look = tone === 'dark' ? `${dark} bg-(--pd,var(--brand-background))!` : `${light} bg-(--pl,var(--brand-paper))!`;
  return <section className={`${screen} isolate ${look} ${className}`} style={fit && { '--fit': fit }} aria-labelledby={id}>{children}</section>;
}

/** A title with one line under it. */
export function Item({ of: [title, line], className = '', size = name }) {
  return <div className={`min-w-0 ${className}`}><h3 className={size}>{title}</h3><p className={`${small} mt-1.5`}>{line}</p></div>;
}

export function Pic({ src, alt = '', className = '', eager = false }) {
  return <img className={`absolute inset-0 h-full w-full object-cover ${className}`} src={`/images/sections/${src}.webp`} alt={alt} {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })} />;
}

export function Actions({ actions, className = '', onPhoto = false }) {
  if (!actions?.length) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {actions.map(([href, text], i) => <a key={text} href={href} className={i === 0 ? primary : `${secondary} ${onPhoto ? 'border-white/60 text-white' : ''}`}>{text}</a>)}
    </div>
  );
}

const shapes = [
  <><circle cx="50" cy="50" r="44" /><circle cx="50" cy="50" r="24" fill="var(--hole)" /></>,
  <path key="b" d="M50 4 61 34 92 24 70 50 92 76 61 66 50 96 39 66 8 76 30 50 8 24 39 34Z" />,
  <path key="c" d="M8 8h40v40H8zM52 52h40v40H52zM92 28a20 20 0 1 1-40 0 20 20 0 0 1 40 0ZM48 72a20 20 0 1 1-40 0 20 20 0 0 1 40 0Z" />,
  <path key="d" d="M6 50a44 44 0 0 1 88 0Zm0 6h88a44 44 0 0 1-88 0Zm20 0a24 24 0 0 0 48 0Z" fillRule="evenodd" />,
];
export function Shape({ i, className = '' }) {
  return <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">{shapes[i % shapes.length]}</svg>;
}

/* ---------- Heroes: a photo behind every one ---------- */

/** Photo with a page-coloured corner that holds the text. Light. */
export function Corner({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  return (
    <Section id={id} tone={tone} className="hero pb-0!">
      <Pic src={img} alt={alt} eager className={`-z-10 ${at}`} />
      <div className="mt-auto -ml-[clamp(16px,3.5vw,56px)] w-[min(66vw,1040px)] rounded-tr-[clamp(40px,6vw,100px)] bg-(--pl) pt-[clamp(22px,5svh,56px)] pr-[clamp(22px,5vw,80px)] pb-[clamp(20px,5svh,48px)] pl-[clamp(16px,3.5vw,56px)] max-lg:w-[92vw]">
        <h1 id={id} className={huge}>{h}</h1>
        {text && <p className={`${lead} mt-4`}>{text}</p>}
        <Actions actions={actions} className="mt-5" />
      </div>
    </Section>
  );
}

/** Headline the width of the screen along the bottom of a dark photo. */
export function Poster({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <Pic src={img} alt={alt} eager className={`-z-10 ${at}`} />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-(--pd) from-12% via-[color-mix(in_srgb,var(--pd)_45%,transparent)] to-[color-mix(in_srgb,var(--pd)_35%,transparent)]" />
      <div className={`${inner} flex-row! items-end justify-between gap-[clamp(20px,4vw,72px)] max-lg:flex-col! max-lg:items-start max-lg:justify-end max-lg:gap-5`}>
        <h1 id={id} className={`${face} max-w-[7.2em] text-[max(38px,calc(clamp(50px,min(10.8vw,23svh),220px)*var(--fit,1)))] leading-[.92] text-white`}>{h}</h1>
        <div className="max-w-[380px] pb-[2svh] max-lg:max-w-none">
          {text && <p className={`${lead} text-white!`}>{text}</p>}
          <Actions actions={actions} onPhoto className="mt-5" />
        </div>
      </div>
    </Section>
  );
}

/** A coloured wedge cuts across the photo. */
export function Diagonal({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <Pic src={img} alt={alt} eager className={`-z-10 ${at}`} />
      <div className="absolute inset-0 -z-10 bg-(--c2) [clip-path:polygon(0_0,59%_0,35%_100%,0_100%)] max-lg:[clip-path:polygon(0_44%,100%_56%,100%_100%,0_100%)]" />
      <div className="absolute inset-0 -z-10 bg-(--pd) [clip-path:polygon(0_0,56.5%_0,32.5%_100%,0_100%)] max-lg:[clip-path:polygon(0_46%,100%_58%,100%_100%,0_100%)]" />
      <div className={`${inner} justify-between gap-6 max-lg:justify-end`}>
        <h1 id={id} className={`${huge} lg:max-w-[46%] lg:pt-[4svh]`}>{h}</h1>
        <div className="lg:max-w-[32%] lg:pb-[2svh]">{text && <p className={lead}>{text}</p>}<Actions actions={actions} className="mt-5" /></div>
      </div>
    </Section>
  );
}

/** Headline lines sit on page-coloured tabs over the photo. */
export function Tabs({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  const tab = 'w-fit bg-(--here) py-[clamp(3px,.8svh,8px)] pr-[clamp(18px,2.6vw,44px)]';
  return (
    <Section id={id} tone={tone} className={`hero ${tone === 'dark' ? '[--here:var(--pd)]' : '[--here:var(--pl)]'}`}>
      <div className={`${inner} max-w-none! overflow-hidden rounded-tr-[clamp(26px,3vw,48px)] rounded-bl-[clamp(26px,3vw,48px)]`}>
        <Pic src={img} alt={alt} eager className={at} />
        <h1 id={id} className={`${huge} relative leading-[1.06]! lg:[&>span:first-child]:pt-[2svh]`}>
          {h.map((line, i) => <span key={line} className={`${tab} block rounded-br-[clamp(18px,2vw,32px)] ${i ? 'rounded-tr-[clamp(18px,2vw,32px)]' : ''}`}>{line}{' '}</span>)}
        </h1>
        <div className={`relative mt-auto ml-auto w-[min(88%,520px)] rounded-tl-[clamp(26px,3vw,48px)] bg-(--here) pt-[clamp(18px,3.4svh,34px)] pl-[clamp(18px,2.4vw,40px)]`}>
          {text && <p className={lead}>{text}</p>}<Actions actions={actions} className="mt-4" />
        </div>
      </div>
    </Section>
  );
}

/** The photo ends in a wide arc and the text rises into it. */
export function Arc({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <Pic src={img} alt={alt} eager className={`-z-10 h-[66%]! ${at}`} />
      <div className={`absolute top-[43%] left-1/2 -z-10 h-[160%] w-[max(150vw,900px)] -translate-x-1/2 rounded-[50%] ${tone === 'dark' ? 'bg-(--pd)' : 'bg-(--pl)'}`} />
      <div className="mx-auto mt-auto flex w-full max-w-[1100px] flex-col items-center text-center">
        <h1 id={id} className={huge}>{h}</h1>
        {text && <p className={`${lead} mt-4`}>{text}</p>}
        <Actions actions={actions} className="mt-5 justify-center" />
      </div>
    </Section>
  );
}

/** A tall accent card stands in front of the photo. */
export function Placard({ id, tone, h, lead: text, actions, img, alt, at = '' }) {
  return (
    <Section id={id} tone={tone} className="hero">
      <Pic src={img} alt={alt} eager className={`-z-10 ${at}`} />
      <div className={`mt-auto ml-auto flex w-[min(100%,620px)] flex-col gap-[clamp(16px,4svh,40px)] rounded-[clamp(26px,3vw,48px)] bg-(--c1) p-[clamp(22px,3vw,48px)] lg:mt-[2svh] lg:flex-1 lg:justify-between ${ink}`}>
        <h1 id={id} className={`${face} text-[clamp(40px,min(5.6vw,11.5svh),104px)] leading-[.98]`}>{h}</h1>
        <div>{text && <p className={`${lead} text-current!`}>{text}</p>}<Actions actions={actions} className="mt-5 [&>a+a]:border-black/40!" /></div>
      </div>
    </Section>
  );
}

/* ---------- Middle sections ---------- */

const scallop = {
  mask: 'radial-gradient(circle 11px at center, #000 98%, transparent) 0 0 / 22px 22px round, linear-gradient(#000 0 0) center / calc(100% - 22px) calc(100% - 22px) no-repeat',
};

/** Four scalloped stamps, set slightly out of line. */
export function Stamps({ id, tone, h, eyebrow, lead: text, items }) {
  const shift = ['lg:mt-[1svh] lg:mb-[4svh]', 'lg:mt-[5svh]', 'lg:-mt-[3svh] lg:mb-[4svh]', 'lg:mt-[1svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.45fr] items-stretch gap-[clamp(16px,4vw,72px)] max-lg:grid-cols-1 max-lg:grid-rows-[auto_1fr]`}>
        <div className="flex flex-col justify-center gap-5">{eyebrow && <p className={`${name} text-(--brand-violet)`}>{eyebrow}</p>}<h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ul className={`grid grid-cols-2 grid-rows-2 ${gap}`}>
          {items.map(([title, line], i) => (
            <li key={title} style={scallop} className={`${accents[i]} ${ink} ${shift[i]} flex min-w-0 flex-col justify-between gap-3 p-[clamp(20px,2.4vw,40px)]`}>
              <h3 className={name}>{title}</h3><p className={small}>{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Photo columns that narrow from left to right. */
export function Columns({ id, tone, h, items }) {
  const size = ['lg:flex-[2.3]', 'lg:flex-[1.6]', 'lg:flex-[1.25]', 'lg:flex-1'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(14px,3.4svh,36px)]`}>
        <h2 id={id} className={`${head} max-w-[22ch]`}>{h}</h2>
        <ul className={`flex flex-1 ${gap} max-lg:grid max-lg:grid-cols-2 max-lg:grid-rows-2`}>
          {items.map(([title, line, img], i) => (
            <li key={title} className={`${size[i]} relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[clamp(18px,2vw,30px)] p-[clamp(12px,1.5vw,26px)] text-white lg:basis-0`}>
              <Pic src={img} /><div className="absolute inset-x-0 bottom-0 h-4/5 bg-linear-to-t from-black/90 via-black/55 to-transparent" />
              <h3 className={`${name} relative`}>{title}</h3><p className={`${small} relative mt-1.5`}>{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** One large accent panel with an arched photo. */
export function Feature({ id, tone, h, lead: text, items, img, alt }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1.35fr_1fr] gap-[clamp(14px,4vw,72px)] rounded-[clamp(26px,3vw,48px)] bg-(--c1) p-[clamp(20px,3.4vw,60px)] pb-0! ${ink} max-lg:flex`}>
        <div className="flex flex-col justify-between gap-5 pb-[clamp(18px,3.4vw,56px)] max-lg:pb-0">
          <div><h2 id={id} className={head}>{h}</h2><p className="mt-4 max-w-[52ch] text-[clamp(14px,1.2vw,18px)] leading-[1.6]">{text}</p></div>
          <ul className="grid grid-cols-3 gap-5 max-md:grid-cols-1 max-md:gap-3">
            {items.map(([title, line]) => <li key={title}><h3 className={name}>{title}</h3><p className={`${small} mt-1.5`}>{line}</p></li>)}
          </ul>
        </div>
        <div className="relative min-h-[150px] overflow-hidden rounded-t-[999px] max-lg:flex-1"><Pic src={img} alt={alt} /></div>
      </div>
    </Section>
  );
}

/** Heading, colour and photo tiles in one tight grid. */
export function Mosaic({ id, tone, h, items, imgs }) {
  const tile = 'relative flex min-h-0 min-w-0 flex-col justify-between gap-3 overflow-hidden rounded-[clamp(18px,2vw,30px)] p-[clamp(14px,1.8vw,30px)]';
  const [a, b, c] = items;
  const text = ([title, line], look) => <div className={`${tile} ${look} ${ink}`}><h3 className={name}>{title}</h3><p className={small}>{line}</p></div>;
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} ${gap} grid grid-cols-4 grid-rows-2 max-lg:grid-cols-2 max-lg:grid-rows-[auto_1fr_1fr_1fr]`}>
        <h2 id={id} className={`${face} col-span-2 self-center pr-6 text-[clamp(36px,min(5.6vw,10.4svh),104px)] leading-none max-lg:pb-3`}>{h}</h2>
        <div className={tile}><Pic src={imgs[0]} /></div>
        {text(a, 'bg-(--c2)')}
        {text(b, 'bg-(--c3)')}
        <div className={`${tile} lg:col-span-2`}><Pic src={imgs[1]} /></div>
        {text(c, 'bg-(--c1) max-lg:col-span-2')}
      </div>
    </Section>
  );
}

/** Three quiet cards held by corner brackets. */
export function Corners({ id, tone, h, lead: text, items }) {
  const colours = ['text-(--c1)', 'text-(--c2)', 'text-(--c3)'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(16px,4.5svh,48px)]`}>
        <div className="text-center"><h2 id={id} className={head}>{h}</h2>{text && <p className={`${lead} mx-auto mt-3`}>{text}</p>}</div>
        <ul className="grid flex-1 grid-cols-3 gap-[clamp(14px,2.4vw,40px)] max-md:grid-cols-1">
          {items.map(([title, line], i) => (
            <li key={title} className="relative flex min-w-0 flex-col justify-between gap-4 p-[clamp(18px,2.6vw,44px)] [--hole:var(--pm-panel)] max-md:flex-row max-md:items-center max-md:justify-start">
              <span className="absolute top-0 right-0 h-2/5 w-3/5 rounded-tr-[clamp(24px,3vw,44px)] border-t-2 border-r-2 border-current opacity-45" />
              <span className="absolute bottom-0 left-0 h-2/5 w-3/5 rounded-bl-[clamp(24px,3vw,44px)] border-b-2 border-l-2 border-current opacity-45" />
              <span className={`flex aspect-square h-[clamp(72px,22svh,200px)] items-center justify-center self-center rounded-full bg-(--pm-panel) max-md:h-[84px] max-md:shrink-0 ${tone === 'dark' ? colours[i] : 'text-(--pd)'}`}><Shape i={i} className="w-[56%]" /></span>
              <div><h3 className={name}>{title}</h3><p className={`${body} mt-2`}>{line}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Four steps in order, each on its own large numeral. */
export function Numerals({ id, tone, h, lead: text, note, items }) {
  const drop = ['', 'lg:mt-[5svh]', 'lg:mt-[10svh]', 'lg:mt-[15svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(10px,2svh,20px)]`}>
        {text
          ? <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-3"><h2 id={id} className={`${head} max-w-[18ch]`}>{h}</h2><p className={`${lead} max-w-[440px]`}>{text}</p></div>
          : <h2 id={id} className={`${head} max-w-[20ch] lg:absolute lg:right-0 lg:left-[27%] lg:z-10 lg:max-w-none lg:text-right`}>{h}</h2>}
        <ol className={`grid flex-1 grid-cols-4 ${gap} max-lg:grid-cols-2 max-lg:grid-rows-2 ${text ? '' : 'lg:pt-[7svh]'}`}>
          {items.map(([title, line], i) => (
            <li key={title} className={`${drop[i]} ${accents[i]} ${ink} relative flex min-w-0 flex-col justify-end overflow-hidden rounded-[clamp(18px,2vw,30px)] p-[clamp(14px,1.7vw,28px)]`}>
              <span className="absolute -top-[.12em] right-[.06em] font-[Impact,Haettenschweiler,sans-serif] text-[clamp(130px,min(19vw,38svh),350px)] leading-none text-white/65" aria-hidden="true">{i + 1}</span>
              <h3 className={`${name} relative`}>{title}</h3><p className={`${small} relative mt-1.5`}>{line}</p>
            </li>
          ))}
        </ol>
        {note && <p className={body}>{note}</p>}
      </div>
    </Section>
  );
}

/** Large words in pills, with photo pills between them. */
export function Pills({ id, tone, h, lead: text, words, imgs }) {
  const pill = 'flex h-[clamp(50px,min(9.4vw,18svh),176px)] max-lg:h-[min(17vw,9.4svh)] items-center rounded-full';
  const photo = src => <li key={src} aria-hidden="true" className={`${pill} relative min-w-[96px] flex-1 overflow-hidden`}><Pic src={src} /></li>;
  const list = words.map((word, i) => <li key={word} className={`${pill} ${accents[i % 4]} ${ink} ${face} px-[.7em] text-[calc(clamp(23px,min(5vw,9.6svh),94px)*var(--fit,1))] max-lg:text-[calc(min(8.6vw,4.9svh)*var(--fit,1))] whitespace-nowrap`}>{word}</li>);
  list.splice(1, 0, photo(imgs[0]));
  list.splice(5, 0, photo(imgs[1]));
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-between gap-6`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-3"><h2 id={id} className={`${head} max-w-[20ch]`}>{h}</h2>{text && <p className={`${lead} max-w-[400px]`}>{text}</p>}</div>
        <ul className={`flex flex-1 flex-wrap content-center ${gap}`}>{list}</ul>
      </div>
    </Section>
  );
}

/** Three overlapping round photos. */
export function Lenses({ id, tone, h, items }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(14px,3svh,32px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <ul className="grid flex-1 grid-cols-3 max-md:grid-cols-1 max-md:gap-2">
          {items.map(([title, line, img], i) => (
            <li key={title} className={`flex min-w-0 flex-col items-center justify-center gap-[clamp(10px,2.4svh,26px)] max-md:flex-row ${i === 1 ? 'max-md:flex-row-reverse' : ''}`}>
              <div className={`relative aspect-square w-[min(112%,50svh)] shrink-0 overflow-hidden rounded-full border-[clamp(5px,.6vw,10px)] max-md:w-[42%] ${['border-(--c1)', 'z-10 border-(--c2)', 'border-(--c3)'][i]}`}><Pic src={img} /></div>
              <div className="max-w-[34ch] md:text-center"><h3 className={name}>{title}</h3><p className={`${body} mt-1.5`}>{line}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Four printed photos laid on the table. */
export function Prints({ id, tone, h, lead: text, items }) {
  const lay = ['lg:-rotate-3 lg:mt-[4svh]', 'lg:rotate-2 lg:mb-[4svh]', 'lg:-rotate-2 lg:mt-[3svh] lg:mb-[1svh]', 'lg:rotate-3 lg:mb-[3svh] lg:mt-[1svh]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(14px,3.4svh,36px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-2"><h2 id={id} className={`${head} max-w-[18ch]`}>{h}</h2>{text && <p className={`${lead} max-w-[400px]`}>{text}</p>}</div>
        <ul className="grid flex-1 grid-cols-4 gap-[clamp(10px,1.8vw,30px)] max-lg:grid-cols-2 max-lg:grid-rows-2 lg:px-3">
          {items.map(([title, line, img], i) => (
            <li key={title} className={`${lay[i]} ${ink} flex min-w-0 flex-col bg-white p-[clamp(8px,.9vw,16px)] shadow-[0_16px_38px_#00000038]`}>
              <div className="relative min-h-[70px] flex-1"><Pic src={img} /></div>
              <h3 className={`${name} mt-3`}>{title}</h3><p className={`${small} mt-1 text-[#514d5c]`}>{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** One sentence over a full photo. */
export function Statement({ id, tone, h, items, img, at = '' }) {
  const shade = tone === 'dark'
    ? 'bg-linear-to-r from-(--pd) via-[color-mix(in_srgb,var(--pd)_72%,transparent)] to-[color-mix(in_srgb,var(--pd)_30%,transparent)]'
    : 'bg-linear-to-r from-(--pl) from-15% via-[color-mix(in_srgb,var(--pl)_84%,transparent)] to-[color-mix(in_srgb,var(--pl)_45%,transparent)]';
  return (
    <Section id={id} tone={tone}>
      <Pic src={img} className={`-z-10 ${at}`} /><div className={`absolute inset-0 -z-10 ${shade}`} />
      <div className={`${inner} justify-between gap-8`}>
        <h2 id={id} className={`${face} max-w-[17ch] text-[max(34px,calc(clamp(38px,min(6.6vw,12.4svh),120px)*var(--fit,1)))] leading-[1] lg:pt-[3svh]`}>{h}</h2>
        <ul className="grid grid-cols-3 gap-[clamp(14px,3vw,56px)] max-md:grid-cols-1">
          {items.map(([title, line], i) => <li key={title} className="flex items-start gap-3"><span className={`mt-1 size-[clamp(18px,1.6vw,26px)] shrink-0 rounded-full ${accents[i]} ${tone === 'light' ? 'ring-2 ring-[#16131f]' : ''}`} /><div><h3 className={name}>{title}</h3><p className={`${small} mt-1.5`}>{line}</p></div></li>)}
        </ul>
      </div>
    </Section>
  );
}

/** Photo and text squares, turn by turn, with no gaps. */
export function Checker({ id, tone, h, items, imgs }) {
  const cell = 'relative flex min-h-0 min-w-0 flex-col justify-end p-[clamp(12px,1.7vw,30px)]';
  const text = ([title, line], look) => <div className={`${cell} ${look} ${ink}`}><h3 className={name}>{title}</h3><p className={`${small} mt-1.5`}>{line}</p></div>;
  const photo = (src, look = '') => <div className={`${cell} ${look}`}><Pic src={src} /></div>;
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-4 grid-rows-2 overflow-hidden rounded-[clamp(20px,2.4vw,40px)] max-lg:grid-cols-2 max-lg:grid-rows-4`}>
        <div className={`${cell} justify-center! bg-(--pm-panel)`}><h2 id={id} className={`${face} text-[clamp(22px,min(3.2vw,6.4svh),58px)] leading-[1.04]`}>{h}</h2></div>
        {photo(imgs[0])}
        {text(items[0], accents[0])}
        {photo(imgs[1])}
        {photo(imgs[2], 'max-lg:order-1')}
        {text(items[1], accents[1])}
        {photo(imgs[3], 'max-lg:order-3')}
        {text(items[2], `${accents[2]} max-lg:order-2`)}
      </div>
    </Section>
  );
}

/** Four floating sheets, top to bottom, each lined up with its text. */
export function Layers({ id, tone, h, lead: text, items }) {
  const fills = ['fill-(--c1)', 'fill-(--c2)', 'fill-(--c3)', 'fill-(--c4)'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(12px,3svh,32px)]`}>
        <div className="flex items-end justify-between gap-8 max-lg:flex-col max-lg:items-start max-lg:gap-2"><h2 id={id} className={`${head} max-w-[17ch]`}>{h}</h2>{text && <p className={`${lead} max-w-[420px]`}>{text}</p>}</div>
        <div className="grid min-h-[300px] flex-1 grid-cols-[1.25fr_1fr] gap-[clamp(12px,3vw,56px)] max-lg:grid-cols-[.8fr_1fr]">
          <div className="relative"><svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 402" preserveAspectRatio="none" aria-hidden="true">
            {[3, 2, 1, 0].map(i => (
              <g key={i} transform={`translate(0 ${i * 88})`}>
                <path d="M300 14 590 64 300 126 10 64Z" className={fills[i]} stroke="#16131f" strokeOpacity=".28" vectorEffect="non-scaling-stroke" />
                <path d="M10 64 300 126 590 64V74L300 136 10 74Z" className={fills[i]} style={{ filter: 'brightness(.72)' }} />
                <path d="M300 38 450 64 300 96 150 64Z" fill="#fff" opacity=".4" />
              </g>
            ))}
          </svg></div>
          <ol className="grid grid-rows-4">
            {items.map(([title, line], i) => <li key={title} className="flex min-w-0 items-center gap-4"><span className={`h-1 w-[clamp(14px,4vw,64px)] shrink-0 rounded-full ${accents[i]}`} /><div><h3 className={name}>{title}</h3><p className={`${body} mt-1`}>{line}</p></div></li>)}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/** A round photo in the middle with six threads leading to it. */
export function Hub({ id, tone, h, items, img, alt }) {
  const card = ([title, line], i) => <li key={title} className={`${accents[i % 4]} ${ink} flex min-w-0 flex-col justify-center rounded-[clamp(16px,1.6vw,26px)] px-[clamp(12px,1.6vw,28px)] py-[clamp(8px,1.6svh,18px)]`}><h3 className={name}>{title}</h3><p className={`${small} mt-1`}>{line}</p></li>;
  const side = 'relative z-10 grid grid-rows-3 gap-[clamp(8px,2.4svh,24px)]';
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} gap-[clamp(12px,3svh,32px)]`}>
        <h2 id={id} className={`${head} text-center`}>{h}</h2>
        <div className="relative grid flex-1 grid-cols-[1fr_1.25fr_1fr] gap-[clamp(8px,1vw,16px)] max-lg:grid-cols-2 max-lg:grid-rows-[minmax(130px,.8fr)_2fr]">
          <svg className="absolute inset-0 h-full w-full text-current opacity-60 max-lg:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
            {[16, 50, 84].map(y => <path key={y} d={`M28 ${y}C40 ${y} 40 50 50 50S60 ${y} 72 ${y}`} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}
          </svg>
          <ul className={`${side} max-lg:order-2`}>{items.slice(0, 3).map(card)}</ul>
          <div className="relative flex items-center justify-center max-lg:order-1 max-lg:col-span-2">
            <div className="relative aspect-square h-full overflow-hidden rounded-full border-[clamp(6px,.8vw,12px)] border-(--c2) lg:h-auto lg:w-[min(78%,50svh)]"><Pic src={img} alt={alt} /></div>
          </div>
          <ul className={`${side} max-lg:order-3`}>{items.slice(3).map((item, i) => card(item, i + 2))}</ul>
        </div>
      </div>
    </Section>
  );
}

/** Six book spines on a shelf. A spine with a link opens that page. */
export function Shelf({ id, tone, h, lead: text, items }) {
  const tall = ['h-[88%]', 'h-full', 'h-[80%]', 'h-[94%]', 'h-[84%]', 'h-[97%]'];
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[1fr_1.7fr] gap-[clamp(16px,4vw,72px)] max-lg:grid-cols-1 max-lg:grid-rows-[auto_1fr]`}>
        <div className="flex flex-col justify-center gap-5"><h2 id={id} className={huge}>{h}</h2>{text && <p className={lead}>{text}</p>}</div>
        <ul className="flex min-h-[340px] items-end gap-[clamp(3px,.4vw,7px)] border-b-[clamp(8px,1vw,14px)] border-(--c4) px-[2%]">
          {items.map(([title, href], i) => {
            const spine = `absolute bottom-0 flex ${tall[i]} w-full items-center justify-between rounded-t-[6px] pt-[clamp(14px,3svh,30px)] pb-[clamp(12px,2.4svh,24px)] [writing-mode:vertical-rl] ${accents[i % 4]} ${ink} no-underline`;
            const label = <><span className={`${face} text-[clamp(20px,min(3vw,5.8svh),52px)] leading-none whitespace-nowrap`}>{title}</span><Shape i={i} className="aspect-square w-[clamp(20px,2.4vw,38px)] shrink-0 [--hole:#ffffff99]" /></>;
            return <li key={title} className="relative h-full min-w-0 flex-1">{href ? <a href={href} className={`${spine} transition-transform hover:-translate-y-2 motion-reduce:transition-none`}>{label}</a> : <div className={spine}>{label}</div>}</li>;
          })}
        </ul>
      </div>
    </Section>
  );
}

/* ---------- Closings ---------- */

/** A ticket with notches lying on a photo. */
export function Ticket({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <Pic src={img} className="-z-10" /><div className={`absolute inset-0 -z-10 opacity-45 ${tone === 'dark' ? 'bg-(--pd)' : 'bg-(--pl)'}`} />
      <div className={`${ink} m-auto grid w-full max-w-[1240px] grid-cols-[1fr_24%] bg-(--c2) [mask:radial-gradient(circle_clamp(18px,2vw,30px)_at_76%_0,transparent_98%,#000)_top/100%_51%_no-repeat,radial-gradient(circle_clamp(18px,2vw,30px)_at_76%_100%,transparent_98%,#000)_bottom/100%_51%_no-repeat] lg:min-h-[62svh]`}>
        <div className="flex flex-col justify-between gap-7 p-[clamp(24px,4.4vw,76px)] max-md:p-6"><h2 id={id} className={huge}>{h}</h2><div>{text && <p className={`${lead} text-current!`}>{text}</p>}<Actions actions={actions} className="mt-6 [&>a+a]:border-black/40!" /></div></div>
        <div className="flex flex-col items-center justify-around border-l-[3px] border-dashed border-black/45 py-8 [--hole:var(--c2)]">{[0, 1, 3].map(i => <Shape key={i} i={i} className="w-[42%]" />)}</div>
      </div>
    </Section>
  );
}

/** A letter resting on a photo. */
export function Letter({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} justify-center`}>
        <div className="absolute inset-y-0 right-0 w-[68%] overflow-hidden rounded-[clamp(26px,3vw,48px)] max-lg:inset-x-0 max-lg:bottom-auto max-lg:h-[46%] max-lg:w-auto"><Pic src={img} /></div>
        <div className={`relative w-[min(100%,680px)] -rotate-2 bg-white p-[clamp(24px,4vw,68px)] shadow-[0_24px_60px_#00000040] ${ink} max-lg:mx-auto max-lg:mt-auto max-lg:w-[94%] lg:min-h-[64svh] lg:content-center`}>
          <Shape i={1} className="mb-[clamp(14px,4svh,40px)] w-[clamp(36px,4vw,64px)] text-(--brand-primary)" />
          <h2 id={id} className={head}>{h}</h2><p className="mt-5 text-[clamp(15px,1.25vw,19px)] leading-[1.65]">{text}</p><Actions actions={actions} className="mt-7" />
        </div>
      </div>
    </Section>
  );
}

/** A photo that dips into a wave of colour. */
export function Wave({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <Pic src={img} className="-z-10 h-[62%]!" />
      <svg className="absolute inset-x-0 bottom-0 -z-10 h-[64%] w-full" viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 74C240-30 430 150 720 92S1210-20 1440 70V460H0Z" fill="var(--c1)" />
        <path d="M0 116C250 20 450 190 730 134S1220 34 1440 112V460H0Z" fill={tone === 'dark' ? 'var(--pd)' : 'var(--pl)'} />
      </svg>
      <div className="mx-auto mt-auto grid w-full max-w-[1500px] grid-cols-[1.5fr_1fr] items-end gap-8 max-lg:grid-cols-1 max-lg:gap-4"><h2 id={id} className={huge}>{h}</h2><div>{text && <p className={lead}>{text}</p>}<Actions actions={actions} className="mt-5" /></div></div>
    </Section>
  );
}

/** A photo seen through giant letters. */
export function Cutword({ id, tone, h, lead: text, actions, img }) {
  return (
    <Section id={id} tone={tone}>
      <div className={`${inner} grid grid-cols-[auto_1fr] items-center gap-[clamp(20px,5vw,90px)] max-lg:flex max-lg:items-stretch max-lg:gap-6`}>
        <h2 id={id} className="flex flex-1 flex-col justify-center bg-cover bg-center bg-clip-text font-[Impact,Haettenschweiler,sans-serif] text-[calc(clamp(96px,min(20vw,41svh),460px)*var(--fit,1))] leading-[.92] text-transparent uppercase max-lg:text-[calc(min(37vw,22svh)*var(--fit,1))]" style={{ backgroundImage: `${tone === 'dark' ? 'linear-gradient(#ffd9a08c,#ffd9a08c),' : ''}url(/images/sections/${img}.webp)` }}>{h.map(line => <span key={line} className="block whitespace-nowrap">{line}{' '}</span>)}</h2>
        <div><p className="max-w-[24ch] text-[clamp(20px,min(2.2vw,4.4svh),40px)] leading-[1.25] tracking-[-.02em]">{text}</p><Actions actions={actions} className="mt-6" /></div>
      </div>
    </Section>
  );
}

/** Sets the colours for sections on a page that does not use PlatformPage. */
export function Look({ colours, serif, children }) {
  return <div className="font-[Arial,sans-serif]" style={colourVars(colours, serif)}>{children}</div>;
}
