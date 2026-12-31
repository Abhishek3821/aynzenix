import { risk } from '../../components/legal/content';
import LegalPage from '../../components/legal/page';

export const metadata = { title: 'Risk Disclosure | Aynzenix' };

export default function Page() {
  return <LegalPage route="/risk-disclosure" {...risk} />;
}
