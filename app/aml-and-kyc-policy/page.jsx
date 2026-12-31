import { aml } from '../../components/legal/content';
import LegalPage from '../../components/legal/page';

export const metadata = { title: 'AML & KYC Policy | Aynzenix' };

export default function Page() {
  return <LegalPage route="/aml-and-kyc-policy" {...aml} />;
}
