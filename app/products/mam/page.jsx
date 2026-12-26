import MamHero from '../../../components/platform-heroes/mam';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'MAM | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/products/mam">
      <MamHero />
    </SiteFrame>
  );
}
