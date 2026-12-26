import ConnectHero from '../../../components/platform-heroes/connect';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Connect | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/products/aynx-connect">
      <ConnectHero />
    </SiteFrame>
  );
}
