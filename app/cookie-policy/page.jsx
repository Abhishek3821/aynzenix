import { cookies } from '../../components/legal/content';
import LegalPage from '../../components/legal/page';

export const metadata = { title: 'Cookie Policy | Aynzenix' };

export default function Page() {
  return <LegalPage route="/cookie-policy" {...cookies} />;
}
