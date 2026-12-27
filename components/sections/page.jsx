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

export function Sections({ list, slug, start }) {
  const other = start === 'dark' ? 'light' : 'dark';
  return list.map(([Layout, props], i) => <Layout key={i} id={`${slug}-${i + 1}`} tone={i % 2 ? other : start} {...props} />);
}
