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
import Suite from '../components/home/suite';
import Faq from '../components/faq';
import { home } from '../components/faq-content';
import SiteFrame from '../components/site-frame';

export const metadata = { title: 'Aynzenix' };

const scripts = ['globe', 'recurring', 'platform-gallery', 'academy-market', 'companion-logo'].map(name => `/dist/${name}.js`);

export default function HomePage() {
  return (
    <SiteFrame route="/" scripts={scripts}>
      <main id="home" className="overflow-x-clip [&.scroll-stack]:relative [&.scroll-stack]:isolate">
        <Hero />
        <Recurring />
        <Suite />
        <AcademySection />
        <GlobalMarkets />
        <CourseSection />
        <Companion />
        <Broker />
        <CaseSection />
        <PlatformGallery />
        <EditorialSection />
        <Project />
        <Faq id="home-faq" title="Frequently Asked Questions" items={home} layout="rail" className="relative z-2" />
        <HomeMotion />
      </main>
    </SiteFrame>
  );
}
