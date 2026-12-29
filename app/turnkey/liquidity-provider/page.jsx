import Faq from '../../../components/faq';
import { liquidity } from '../../../components/faq-content';
import Audiences from '../../../components/liquidity-provider/audiences';
import Band from '../../../components/liquidity-provider/band';
import Capabilities from '../../../components/liquidity-provider/capabilities';
import Hero from '../../../components/liquidity-provider/editorial-hero';
import Journey from '../../../components/liquidity-provider/journey';
import Perspectives from '../../../components/liquidity-provider/perspectives';
import Solutions from '../../../components/liquidity-provider/solutions';
import Why from '../../../components/liquidity-provider/why';
import { OrderDepth } from '../../../components/liquidity-provider/order-depth';
import { QuoteFlow } from '../../../components/liquidity-provider/quote-flow';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Liquidity Provider | Aynzenix' };

const scripts = ['/dist/hero-collection.js'];

export default function LiquidityProviderPage() {
  return (
    <SiteFrame route="/turnkey/liquidity-provider" scripts={scripts}>
      <main className="bg-(--brand-background)">
        <Hero />
        <div className="text-[#302339] bg-[#f8f6fa]">
          <Perspectives />
          <Solutions />
          <Audiences />
          <Why />
          <Band />
          <QuoteFlow />
          <OrderDepth />
          <Capabilities />
          <Journey />
          <Faq id="lp-faq" title="Broker liquidity questions, answered." items={liquidity} tone="dark" accent="#c9a8ff" panel="linear-gradient(140deg,#17757a,#123b4d)" accentSoft="#8fe3e0" closing={{ text: 'Bring your symbol list, platform and volume estimate. We will talk through the liquidity setup that suits them.', note: 'One brief to start. A feed you can test.', actions: [['/contact', 'Let’s talk']] }} />
        </div>
      </main>
    </SiteFrame>
  );
}
