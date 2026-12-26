import SirixHero from '../../../components/platform-heroes/sirix';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Sirix | Aynzenix' };

export default function Page() {
  return (
    <SiteFrame route="/platforms/sirix">
      <SirixHero />
    </SiteFrame>
  );
}
