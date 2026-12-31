import SiteFrame from '../site-frame';
import { policies } from './policies';

const shell = 'mx-auto grid max-w-[1320px] grid-cols-[minmax(230px,.42fr)_minmax(0,1fr)] gap-x-[clamp(32px,6vw,110px)] max-lg:grid-cols-1';
const edge = 'px-[clamp(20px,5vw,88px)]';
const link = 'text-(--brand-primary) underline underline-offset-4 hover:text-(--brand-primary-hover)';

const routes = { ...Object.fromEntries(policies), 'Terms and Conditions': '/terms-and-conditions' };

/** Email addresses and the names in a "A · B · C" list of documents become links. */
function Text({ children }) {
  if (children.includes(' · ')) {
    return children.split(' · ').map((name, i) => <span key={name}>{i > 0 && ' · '}{routes[name] ? <a className={link} href={routes[name]}>{name}</a> : name}</span>);
  }
  return children.split(/([\w.]+@aynzenix\.com)/).map((part, i) => i % 2 ? <a key={i} className={link} href={`mailto:${part}`}>{part}</a> : part);
}

/** A list item that starts with a short "Term: " shows the term in bold. */
function Line({ children }) {
  const [, term, rest] = children.match(/^([^:.]{2,40}:)( .*)$/) || [];
  return term ? <><b className="font-semibold text-(--brand-ink)">{term}</b>{rest}</> : children;
}

/** One layout for every policy. `sections` holds blocks: a paragraph, or a list when it is an array. */
export default function LegalPage({ route, title, intro = [], sections }) {
  return (
    <SiteFrame route={route}>
      <main className="bg-(--brand-paper) text-(--brand-ink)">
        <header className={`${edge} bg-(--brand-background) pt-[clamp(40px,8svh,84px)] pb-[clamp(48px,9svh,92px)] text-(--brand-text)`}>
          <div className={`${shell} gap-y-7`}>
            <h1 className="text-[clamp(42px,5vw,80px)] leading-[1] font-bold tracking-[-.045em] text-balance text-white">{title}</h1>
            <div className="grid max-w-[68ch] gap-4 text-[17px] leading-[1.65] text-[#d3cee0]">
              {intro.map((line, i) => <p key={line} className={i ? '' : 'text-[clamp(18px,1.45vw,22px)] leading-[1.55] text-white'}>{line}</p>)}
            </div>
          </div>
        </header>
        <div className={`${edge} pt-[clamp(40px,7svh,76px)] pb-[clamp(64px,10svh,120px)]`}>
          <div className={shell}>
            <nav className="sticky top-[134px] max-h-[calc(100svh-160px)] self-start overflow-y-auto max-lg:hidden" aria-label="Sections of this policy">
              <ul className="ml-px grid gap-1 border-l border-[#2a1a4024]">
                {sections.map(({ id, title: name }) => <li key={id}><a href={`#${id}`} className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-[16px] leading-[1.35] text-[#55495f] transition-colors duration-200 hover:border-(--brand-primary) hover:text-(--brand-ink) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--brand-primary) motion-reduce:transition-none">{name}</a></li>)}
              </ul>
            </nav>
            <div className="grid gap-[clamp(36px,6svh,58px)]">
              {sections.map(({ id, title: name, blocks }) => (
                <section key={id} id={id} className="scroll-mt-[134px]" aria-labelledby={`${id}-title`}>
                  <h2 id={`${id}-title`} className="text-[clamp(26px,2.3vw,36px)] leading-[1.12] font-bold tracking-[-.035em]">{name}</h2>
                  <div className="mt-4 grid max-w-[68ch] gap-4 text-[17px] leading-[1.7] text-[#463b52]">
                    {blocks.map(block => Array.isArray(block)
                      ? <ul key={block[0]} className="grid list-disc gap-2 pl-6 marker:text-(--brand-primary)">{block.map(line => <li key={line} className="pl-1"><Line>{line}</Line></li>)}</ul>
                      : <p key={block}><Text>{block}</Text></p>)}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
