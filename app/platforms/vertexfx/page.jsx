import VertexHero from '../../../components/platform-heroes/vertex';
import { Stages, Toolkit, Confidence, Places, Closing } from '../../../components/platforms/vertex';
import Extra from '../../../components/sections/only/vertex';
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
    </PlatformPage>
  );
}
