import VertexHero from '../../../components/platform-heroes/vertex';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'VertexFX | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/platforms/vertexfx">
      <VertexHero />
    </SiteFrame>
  );
}
