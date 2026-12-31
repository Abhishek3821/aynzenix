import MarketHero from '../../../components/platform-heroes/market';
import { Markets, Perspective, Focus, Worries, Closing } from '../../../components/platforms/market';
import Extra from '../../../components/sections/only/market';
import Faq from '../../../components/faq';
import { aynxMarket } from '../../../components/faq-content';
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
      <Extra />
      <Closing />
      <Faq id="market-faq" title="Frequently Asked Questions" items={aynxMarket} closingAt="after" closing={{ title: 'Share what you plan to build.', text: 'Whether it is a full brokerage, an exchange or a single module, explain your idea, and we will map out the technology with you.', actions: [['/contact', 'Contact Us']] }} accent="#17664f" accentSoft="#8fe0d2" background="#f5f7f3" panel="linear-gradient(140deg,#17664f,#0f2a26)" />
    </PlatformPage>
  );
}
