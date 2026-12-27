import About from '../../../components/crypto-broker/about';
import GlobeHero from '../../../components/crypto-broker/globe-hero';
import Mission from '../../../components/crypto-broker/mission';
import Mosaic from '../../../components/crypto-broker/mosaic';
import Process from '../../../components/crypto-broker/process';
import Services from '../../../components/crypto-broker/services';
import Welcome from '../../../components/crypto-broker/welcome';
import Last from '../../../components/sections/last';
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
        <Welcome />
        <Mosaic />
        <Last of="crypto" />
      </main>
    </SiteFrame>
  );
}
