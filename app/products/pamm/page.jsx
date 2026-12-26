import Benefits from '../../../components/pamm/benefits';
import Features from '../../../components/pamm/features';
import Gallery from '../../../components/pamm/gallery';
import Hero from '../../../components/pamm/hero';
import Orbit from '../../../components/pamm/orbit';
import Trust from '../../../components/pamm/trust';
import Workflow from '../../../components/pamm/workflow';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'PAMM | Aynzenix' };

export default function PammPage() {
  return (
    <SiteFrame route="/products/pamm">
      <main className="bg-[#09090c]">
        <Hero />
        <div className="overflow-clip bg-[#09090c] font-[Arial,sans-serif] text-[#f5f3fa]">
          <Orbit />
          <Features />
          <Trust />
          <div className="[background:radial-gradient(ellipse_at_72%_35%,#682bc438,transparent_44%),#09090c]">
            <Benefits />
            <Workflow />
          </div>
          <Gallery />
        </div>
      </main>
    </SiteFrame>
  );
}
