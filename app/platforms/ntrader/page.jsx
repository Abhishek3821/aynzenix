import { Hero, Desk, People, Plan, Time, Closing } from '../../../components/platforms/ntrader';
import Extra from '../../../components/sections/only/ntrader';
import Faq from '../../../components/faq';
import { ntrader } from '../../../components/faq-content';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'nTrader | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ntrader" colours={['#1a1b15', '#efe8da', '#c3c08a', '#ffb31a', '#d9cfb8', '#a9b99a']}>
      <Hero />
      <Desk />
      <People />
      <Plan />
      <Time />
      <Extra />
      <Closing />
      <Faq id="ntrader-faq" title="Frequently Asked Questions" items={ntrader} closingAt="before" closing={{ title: 'Share your launch plans', text: 'New exchange, fresh brokerage or a single gap? Outline it, and our team will map suitable technology.', actions: [['/contact', 'Contact Us']] }} tone="dark" layout="rail" accent="#ffb31a" accentSoft="#ffb31a" background="#1a1b15" panel="linear-gradient(140deg,#5d5a2c,#34351f)" />
    </PlatformPage>
  );
}
