import VertexHero from '../../../components/platform-heroes/vertex';
import { Stages, Toolkit, Confidence, Places, Closing } from '../../../components/platforms/vertex';
import Extra from '../../../components/sections/only/vertex';
import { Ticket } from '../../../components/sections/kit';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'VertexFX | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/vertexfx" colours={['#0b1626', '#f4f3fb', '#c4b2f7', '#8fdcf0', '#ffd58a', '#f7b3d6']}>
      <VertexHero />
      <Stages />
      <Toolkit />
      <Confidence />
      <Places />
      <Extra />
      <Closing />
      <div className="contents" style={{ '--fit': 0.78 }}>
        <Ticket id="vertex-start" tone="dark" h="Share the project you wish to start." lead="Whether a broker, a trading venue or one gap, tell us and we will map out the technology." actions={[['/contact', 'Contact Us']]} img="cloud-valley" />
      </div>
    </PlatformPage>
  );
}
