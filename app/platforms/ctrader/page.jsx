import { Hero, Arches, Tiles, Stairs, Cluster, Closing } from '../../../components/platforms/ctrader';
import Extra from '../../../components/sections/only/ctrader';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'cTrader | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ctrader" colours={['#101f2b', '#f4f6ff', '#b9c4ff', '#d9f27c', '#a9e6b0', '#dba4ff']}>
      <Hero />
      <Arches />
      <Tiles />
      <Stairs />
      <Cluster />
      <Extra />
      <Closing />
    </PlatformPage>
  );
}
