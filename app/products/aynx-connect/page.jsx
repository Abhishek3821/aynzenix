import SectionPage from '../../../components/sections/page';
import { connect } from '../../../components/sections/pages';

export const metadata = { title: 'AynX Connect | Aynzenix', description: 'Connect trading platforms, broker operations and partner tools with AynX Connect.' };

export default function Page() {
  return <SectionPage page={connect} />;
}
