import SectionPage from '../../../components/sections/page';
import { marketService } from '../../../components/sections/pages';

export const metadata = { title: 'AynX Market Service | Aynzenix' };

export default function Page() {
  return <SectionPage page={marketService} />;
}
