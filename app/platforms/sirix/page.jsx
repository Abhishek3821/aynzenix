import SirixHero from '../../../components/platform-heroes/sirix';
import { Together, Circle, Panels, Valley, Closing } from '../../../components/platforms/sirix';
import Extra from '../../../components/sections/only/sirix';
import Faq from '../../../components/faq';
import { sirix } from '../../../components/faq-content';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'Sirix | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/sirix" colours={['#10222f', '#eef3f6', '#ffd76a', '#bfe9f0', '#d9c8f5', '#ffb99c']}>
      <SirixHero />
      <Together />
      <Circle />
      <Panels />
      <Valley />
      <Extra />
      <Closing />
      <Faq id="sirix-faq" title="Frequently Asked Questions" items={sirix} closingAt="after" closing={{ title: 'Describe What You Plan to Launch', text: 'Whether it is a brokerage, a Sirix platform for prop firms or a single missing module, describe it and we will plan the technology.', actions: [['/contact', 'Contact Us']] }} tone="dark" layout="rail" accent="#ffd76a" accentSoft="#ffd76a" background="#10222f" panel="linear-gradient(140deg,#2c5a74,#1b3547)" />
    </PlatformPage>
  );
}
