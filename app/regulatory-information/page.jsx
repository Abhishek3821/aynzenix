import { regulatory } from '../../components/legal/content';
import LegalPage from '../../components/legal/page';

export const metadata = { title: 'Regulatory Information | Aynzenix' };

export default function Page() {
  return <LegalPage route="/regulatory-information" {...regulatory} />;
}
