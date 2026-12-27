import SirixHero from '../../../components/platform-heroes/sirix';
import { Together, Circle, Panels, Valley, Closing } from '../../../components/platforms/sirix';
import More from '../../../components/sections/more';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'Sirix | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/sirix" colours={['#10222f', '#eef3f6', '#ffd76a', '#bfe9f0', '#d9c8f5', '#ffb99c']}>
      <SirixHero />
      <Together />
      <Circle />
      <Panels />
      <Valley />
      <More of="sirix" />
      <Closing />
    </PlatformPage>
  );
}
