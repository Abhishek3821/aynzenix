import { Hero, Path, Teams, Everyday, Safety, Closing } from '../../../components/platforms/mt5';
import Extra from '../../../components/sections/only/mt5';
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
      <Extra />
      <Closing />
    </PlatformPage>
  );
}
