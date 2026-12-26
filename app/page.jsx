import AcademySection from '../components/home/academy-section';
import Broker from '../components/home/broker';
import CaseSection from '../components/home/case-section';
import Companion from '../components/home/companion';
import CourseSection from '../components/home/course-section';
import EditorialSection from '../components/home/editorial-section';
import GlobalMarkets from '../components/home/global-markets';
import Hero from '../components/home/hero';
import PlatformGallery from '../components/home/platform-gallery';
import Project from '../components/home/project';
import Recurring from '../components/home/recurring';
import SiteFrame from '../components/site-frame';
import { getPage } from '../lib/content';

export const metadata = { title: getPage('/').title };

export default function HomePage() {
  return (
    <SiteFrame route="/" scripts={getPage('/').scripts}>
      <main id="home">
        <Hero />
        <Recurring />
        <Companion />
        <Broker />
        <Project />
        <GlobalMarkets />
        <PlatformGallery />
        <AcademySection />
        <CourseSection />
        <CaseSection />
        <EditorialSection />
      </main>
    </SiteFrame>
  );
}
