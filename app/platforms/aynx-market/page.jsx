import MarketHero from '../../../components/platform-heroes/market';
import { Markets, Perspective, Focus, Worries, Closing } from '../../../components/platforms/market';
import More from '../../../components/sections/more';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'AynX Market | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/aynx-market" colours={['#0f2a26', '#f5f7f3', '#8fe0d2', '#ffe08a', '#c9c0ee', '#b7f06a']}>
      <MarketHero />
      <Markets />
      <Perspective />
      <Focus />
      <Worries />
      <More of="market" />
      <Closing />
    </PlatformPage>
  );
}
