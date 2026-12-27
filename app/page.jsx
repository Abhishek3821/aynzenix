import AcademySection from '../components/home/academy-section';
import Broker from '../components/home/broker';
import CaseSection from '../components/home/case-section';
import Companion from '../components/home/companion';
import CourseSection from '../components/home/course-section';
import EditorialSection from '../components/home/editorial-section';
import GlobalMarkets from '../components/home/global-markets';
import Hero from '../components/home/hero';
import HomeMotion from '../components/home/motion';
import PlatformGallery from '../components/home/platform-gallery';
import Project from '../components/home/project';
import Recurring from '../components/home/recurring';
import SiteFrame from '../components/site-frame';

export const metadata = { title: 'Aynzenix' };

const scripts = ['globe', 'recurring', 'broker-tabs', 'platform-gallery', 'academy-market', 'companion-logo'].map(name => `/dist/${name}.js`);

export default function HomePage() {
  return (
    <SiteFrame route="/" scripts={scripts}>
      <main id="home" className="overflow-x-clip [&.scroll-stack]:relative [&.scroll-stack]:isolate">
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
        <HomeMotion />
      </main>
    </SiteFrame>
  );
}
