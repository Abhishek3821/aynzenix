import SectionPage from '../../../components/sections/page';
import { blogs } from '../../../components/sections/pages';

export const metadata = { title: 'Blogs | Aynzenix' };

export default function Page() {
  return <SectionPage page={blogs} />;
}
