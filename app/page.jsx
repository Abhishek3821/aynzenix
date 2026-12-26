import Hero from '../components/home/hero';
import SiteFrame from '../components/site-frame';
import { getPage } from '../lib/content';

export const metadata = { title: getPage('/').title };

export default function HomePage() {
  const page = getPage('/');

  return (
    <SiteFrame route="/" scripts={page.scripts}>
      <main id="home">
        <Hero />
        {/* Sections not yet moved to components. */}
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
      </main>
    </SiteFrame>
  );
}
