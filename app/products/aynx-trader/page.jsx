import Brand from '../../../components/aynx-trader/brand';
import Closing from '../../../components/aynx-trader/closing';
import Depth from '../../../components/aynx-trader/depth';
import Devices from '../../../components/aynx-trader/devices';
import Hero from '../../../components/aynx-trader/hero';
import OrderRoute from '../../../components/aynx-trader/order-route';
import Showcase from '../../../components/aynx-trader/showcase';
import Statement from '../../../components/aynx-trader/statement';
import Tools from '../../../components/aynx-trader/tools';
import { LockScreen } from '../../../components/sections/only/trader';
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
        <Closing />
      </main>
    </SiteFrame>
  );
}
