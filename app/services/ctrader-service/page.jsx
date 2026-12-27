import SectionPage from '../../../components/sections/page';
import { ctraderService } from '../../../components/sections/pages';

export const metadata = { title: 'cTrader Service | Aynzenix' };

export default function Page() {
  return <SectionPage page={ctraderService} />;
}
