import { PlatformPage } from '../platforms/shared';

/** Builds a page from its list of [Layout, props]. Dark and light sections take turns. */
export default function SectionPage({ page }) {
  const { route, slug, start, colours, serif, sections } = page;
  return (
    <PlatformPage route={route} colours={colours} serif={serif}>
      <Sections list={sections} slug={slug} start={start} />
    </PlatformPage>
  );
}

/** A section can set `fit` (for example 0.6) when its heading is long; the large type scales by it. */
export function Sections({ list, slug, start }) {
  const other = start === 'dark' ? 'light' : 'dark';
  return list.map(([Layout, { fit, ...props }], i) => {
    const section = <Layout key={i} id={`${slug}-${i + 1}`} tone={i % 2 ? other : start} {...props} />;
    return fit ? <div key={i} className="contents" style={{ '--fit': fit }}>{section}</div> : section;
  });
}
