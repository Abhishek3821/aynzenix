import About from '../../../components/crypto-exchange/about';
import Build from '../../../components/crypto-exchange/build';
import Campaign from '../../../components/crypto-exchange/campaign';
import Gallery from '../../../components/crypto-exchange/gallery';
import Global from '../../../components/crypto-exchange/global';
import Horizon from '../../../components/crypto-exchange/horizon';
import Insights from '../../../components/crypto-exchange/insights';
import Landscape from '../../../components/crypto-exchange/landscape';
import Story from '../../../components/crypto-exchange/story';
import { OrderBook } from '../../../components/sections/only/exchange';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Crypto Exchange | Aynzenix' };

export default function CryptoExchangePage() {
  return (
    <SiteFrame route="/turnkey/crypto-exchange">
      <main className="bg-[#f5f4f5]">
        <Story />
        <div className="bg-[#f6f5f8] text-[#272231]">
          <Landscape />
          <About />
          <Insights />
          <Horizon />
          <Global />
          <Build />
          <Gallery />
        </div>
        <OrderBook />
        <Campaign />
      </main>
    </SiteFrame>
  );
}
