import About from '../../../components/crypto-broker/about';
import Faq from '../../../components/faq';
import { cryptoBroker } from '../../../components/faq-content';
import Sides from '../../../components/crypto-broker/sides';
import GlobeHero from '../../../components/crypto-broker/globe-hero';
import Mission from '../../../components/crypto-broker/mission';
import Mosaic from '../../../components/crypto-broker/mosaic';
import Process from '../../../components/crypto-broker/process';
import Services from '../../../components/crypto-broker/services';
import Welcome from '../../../components/crypto-broker/welcome';
import { BigCoin, Blocks, WeekPlan } from '../../../components/sections/only/crypto-broker';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'Crypto Broker | Aynzenix' };

const scripts = ['/dist/crypto-globe.js'];

export default function CryptoBrokerPage() {
  return (
    <SiteFrame route="/turnkey/crypto-broker" scripts={scripts}>
      <main className="platform-page bg-black">
        <GlobeHero />
        <Mission />
        <Process />
        <About />
        <Services />
        <Sides />
        <Welcome />
        <Mosaic />
        <Blocks />
        <WeekPlan />
        <Faq id="cb-faq" title="Crypto brokerage questions, answered." items={cryptoBroker} layout="cards" background="#e9e2f8" />
        <BigCoin />
      </main>
    </SiteFrame>
  );
}
