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
import Faq from '../../../components/faq';
import { pamm } from '../../../components/faq-content';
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
        <Faq
          id="pamm-faq-heading"
          title="Frequently Asked Questions"
          items={pamm}
          closing={{ title: 'Ready to open your first pool?', text: 'Whether you are starting a brokerage or adding managed accounts, tell us where you are and we will help plan the next step.', actions: [['/contact', 'Start the conversation']] }}
          tone="dark"
          accent="#c9b3ff"
          panel="linear-gradient(140deg,#7543d6,#3d1c86)"
          className="[&_h2]:font-[Georgia,serif] [&_h2]:font-normal"
        />
      </main>
    </SiteFrame>
  );
}
