import Audiences from '../../../components/liquidity-provider/audiences';
import Band from '../../../components/liquidity-provider/band';
import Capabilities from '../../../components/liquidity-provider/capabilities';
import Hero from '../../../components/liquidity-provider/editorial-hero';
import Journey from '../../../components/liquidity-provider/journey';
import Perspectives from '../../../components/liquidity-provider/perspectives';
import Solutions from '../../../components/liquidity-provider/solutions';
import Why from '../../../components/liquidity-provider/why';
import { BestOf, BigOrder } from '../../../components/sections/only/liquidity';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Liquidity Provider | Aynzenix' };

const scripts = ['/dist/hero-collection.js'];

export default function LiquidityProviderPage() {
  return (
    <SiteFrame route="/turnkey/liquidity-provider" scripts={scripts}>
      <main className="bg-[#101014]">
        <Hero />
        <div className="text-[#302339] bg-[#f8f6fa]">
          <Perspectives />
          <Solutions />
          <Audiences />
          <Why />
          <Band />
          <BestOf />
          <BigOrder />
          <Capabilities />
          <Journey />
        </div>
      </main>
    </SiteFrame>
  );
}
