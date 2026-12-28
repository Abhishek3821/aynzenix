import { ArtDefs } from '../../../components/mam/art';
import Benefits from '../../../components/pamm/benefits';
import Features from '../../../components/pamm/features';
import Gallery from '../../../components/pamm/gallery';
import Hero from '../../../components/pamm/hero';
import Orbit from '../../../components/pamm/orbit';
import Trust from '../../../components/pamm/trust';
import Workflow from '../../../components/pamm/workflow';
import { colourVars } from '../../../components/platforms/shared';
import { Lanes, Rules, Shares } from '../../../components/sections/only/pamm';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'PAMM | Aynzenix' };

const colours = ['#0b0c14', '#f7f5fc', '#c9b3ff', '#9fe8e0', '#f8c9dc', '#ffe0a3'];

export default function PammPage() {
  return (
    <SiteFrame route="/products/pamm">
      <main className="pamm-page bg-(--brand-background) font-[Arial,sans-serif] text-(--brand-text)" style={colourVars(colours, true)}>
        <ArtDefs />
        <Hero />
        <Orbit />
        <Features />
        <Trust />
        <Benefits />
        <Workflow />
        <Lanes />
        <Rules />
        <Gallery />
        <Shares />
      </main>
    </SiteFrame>
  );
}
