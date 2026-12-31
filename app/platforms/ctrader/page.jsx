import { Hero, Arches, Tiles, Stairs, Cluster, Closing } from '../../../components/platforms/ctrader';
import Extra from '../../../components/sections/only/ctrader';
import Faq from '../../../components/faq';
import { ctrader } from '../../../components/faq-content';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'cTrader | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ctrader" colours={['#101f2b', '#f4f6ff', '#b9c4ff', '#d9f27c', '#a9e6b0', '#dba4ff']}>
      <Hero />
      <Arches />
      <Tiles />
      <Stairs />
      <Cluster />
      <Extra />
      <Closing />
      <Faq id="ctrader-faq" title="Frequently Asked Questions" items={ctrader} closingAt="before" closing={{ title: 'Share Your Brokerage Plans', text: 'Send us your target markets and launch date, and we will outline your cTrader white label cost.', actions: [['/contact', 'Contact Us']] }} tone="dark" accent="#d9f27c" accentSoft="#d9f27c" background="#101f2b" panel="linear-gradient(140deg,#5a45c4,#2a2358)" />
    </PlatformPage>
  );
}
