import About from '../../../components/crypto-exchange/about';
import Build from '../../../components/crypto-exchange/build';
import Campaign from '../../../components/crypto-exchange/campaign';
import Gallery from '../../../components/crypto-exchange/gallery';
import Faq from '../../../components/faq';
import { exchange } from '../../../components/faq-content';
import Front from '../../../components/crypto-exchange/front';
import Decisions from '../../../components/crypto-exchange/decisions';
import Global from '../../../components/crypto-exchange/global';
import Hero from '../../../components/crypto-exchange/hero';
import Horizon from '../../../components/crypto-exchange/horizon';
import Insights from '../../../components/crypto-exchange/insights';
import Landscape from '../../../components/crypto-exchange/landscape';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Crypto Exchange | Aynzenix' };

export default function CryptoExchangePage() {
  return (
    <SiteFrame route="/turnkey/crypto-exchange">
      <main className="bg-[#f5f4f5]">
        <Hero />
        <Front />
        <div className="bg-[#f6f5f8] text-[#272231]">
          <Landscape />
          <About />
          <Insights />
          <Horizon />
          <Global />
          <Build />
          <Gallery />
        </div>
        <Decisions />
        <Campaign />
        <Faq id="ce-faq" title="Crypto exchange questions, answered." items={exchange} layout="rail" tone="dark" accent="#63e6c8" panel="linear-gradient(135deg,#7543d6,#3d2378)" closing={{ title: 'Bring the idea.', sub: 'We’ll talk it through.', text: 'Tell us who your exchange is for, where you plan to operate and what you want to offer. We will help you frame the next step.', note: 'Your market in mind. Your exchange on the table.', actions: [['/contact', 'Let’s talk']] }} />
      </main>
    </SiteFrame>
  );
}
