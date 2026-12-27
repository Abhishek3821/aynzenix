import { Hero, Path, Teams, Everyday, Safety, Closing } from '../../../components/platforms/mt5';
import More from '../../../components/sections/more';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'MT5 | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/mt5" colours={['#0a1622', '#eef6fa', '#d8ff70', '#f0b4aa', '#c3d5ff', '#ffd97a']}>
      <Hero />
      <Path />
      <Teams />
      <Everyday />
      <Safety />
      <More of="mt5" />
      <Closing />
    </PlatformPage>
  );
}
