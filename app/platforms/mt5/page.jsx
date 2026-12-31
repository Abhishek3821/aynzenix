import { Hero, Path, Teams, Everyday, Safety, Closing } from '../../../components/platforms/mt5';
import Extra from '../../../components/sections/only/mt5';
import Faq from '../../../components/faq';
import { mt5 } from '../../../components/faq-content';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'MT5 | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/mt5" colours={['#0a1622', '#eef6fa', '#d8ff70', '#f0b4aa', '#c3d5ff', '#ffd97a']}>
      <Hero />
      <Path />
      <Teams />
      <Everyday />
      <Safety />
      <Extra />
      <Closing />
      <Faq id="mt5-faq" title="Frequently Asked Questions" items={mt5} closingAt="before" closing={{ title: 'Describe The Brokerage You’re Picturing', text: 'We’ll outline your MT5 white label cost and an MT5 platform with CRM and liquidity to match.', actions: [['/contact', 'Contact Us']] }} tone="dark" layout="rail" accent="#d8ff70" accentSoft="#d8ff70" background="#0a1622" panel="linear-gradient(140deg,#6a22d8,#33107f)" />
    </PlatformPage>
  );
}
