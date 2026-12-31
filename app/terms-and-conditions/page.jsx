import { terms } from '../../components/legal/content';
import LegalPage from '../../components/legal/page';

export const metadata = { title: 'Terms and Conditions | Aynzenix' };

export default function Page() {
  return <LegalPage route="/terms-and-conditions" {...terms} />;
}
