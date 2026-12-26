import MarketHero from '../../../components/platform-heroes/market';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Market | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/platforms/aynx-market">
      <MarketHero />
    </SiteFrame>
  );
}
