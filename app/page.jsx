import Companion from '../components/home/companion';
import Hero from '../components/home/hero';
import Recurring from '../components/home/recurring';
import SiteFrame from '../components/site-frame';
import { getPage } from '../lib/content';

export const metadata = { title: getPage('/').title };

export default function HomePage() {
  const page = getPage('/');

  return (
    <SiteFrame route="/" scripts={page.scripts}>
      <main id="home">
        <Hero />
        <Recurring />
        <Companion />
        {/* Sections not yet moved to components. */}
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
      </main>
    </SiteFrame>
  );
}
