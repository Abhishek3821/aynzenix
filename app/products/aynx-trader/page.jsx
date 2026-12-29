import Brand from '../../../components/aynx-trader/brand';
import Depth from '../../../components/aynx-trader/depth';
import Devices from '../../../components/aynx-trader/devices';
import Hero from '../../../components/aynx-trader/hero';
import OrderRoute from '../../../components/aynx-trader/order-route';
import Showcase from '../../../components/aynx-trader/showcase';
import Statement from '../../../components/aynx-trader/statement';
import Tools from '../../../components/aynx-trader/tools';
import { LockScreen } from '../../../components/sections/only/trader';
import Faq from '../../../components/faq';
import { trader } from '../../../components/faq-content';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Trader | Aynzenix' };

const scripts = ['/dist/aynx-trader.js'];

export default function AynxTraderPage() {
  return (
    <SiteFrame route="/products/aynx-trader" scripts={scripts}>
      <main className="bg-(--brand-paper)">
        <Hero />
        <Statement />
        <Depth />
        <Tools />
        <Showcase />
        <OrderRoute />
        <Devices />
        <Brand />
        <LockScreen />
        <Faq
          id="at-close-heading"
          title="Before you choose, brokers ask."
          items={trader}
          closing={{ text: 'Bring your pairs and your logo. We will show you the platform around them.', actions: [['/contact', 'Book a demo'], ['/documentation', 'Read the documentation']] }}
          panel="linear-gradient(140deg,#2a1a4a,#4b2b8a 55%,#7543d6)"
        />
      </main>
    </SiteFrame>
  );
}
