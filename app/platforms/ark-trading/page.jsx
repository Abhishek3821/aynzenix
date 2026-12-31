import { Hero, Work, Circles, Around, Steps, Closing } from '../../../components/platforms/ark';
import Extra from '../../../components/sections/only/ark';
import Faq from '../../../components/faq';
import { ark } from '../../../components/faq-content';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'Ark Trading | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ark-trading" colours={['#0d1033', '#fff9e6', '#ffd20a', '#f7a857', '#9db8ff', '#c6c6f5']}>
      <Hero />
      <Work />
      <Circles />
      <Around />
      <Steps />
      <Extra />
      <Closing />
      <Faq id="ark-faq" title="Frequently Asked Questions" items={ark} closingAt="before" closing={{ title: 'Share What You Plan to Launch', text: 'A brokerage, an exchange or a single missing component. Describe it, and we will map the technology. Ask us about Ark Trader white label price too.', actions: [['/contact', 'Contact Us']] }} tone="dark" accent="#ffd20a" accentSoft="#ffd20a" background="#0d1033" panel="linear-gradient(140deg,#2f64f0,#24248f)" />
    </PlatformPage>
  );
}
