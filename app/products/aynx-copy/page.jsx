import Banks from '../../../components/aynx-copy/banks';
import Experiences from '../../../components/aynx-copy/experiences';
import Growth from '../../../components/aynx-copy/growth';
import Hero from '../../../components/aynx-copy/hero';
import Industries from '../../../components/aynx-copy/industries';
import Journey from '../../../components/aynx-copy/journey';
import Simplicity from '../../../components/aynx-copy/simplicity';
import { Mirror, StopButton, YourMove } from '../../../components/sections/only/copy';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Copy | Aynzenix' };

const scripts = ['/dist/aynx-copy.js'];

export default function AynxCopyPage() {
  return (
    <SiteFrame route="/products/aynx-copy" scripts={scripts}>
      <main className="platform-page bg-[#101014]">
        <Hero />
        <div className="bg-[#06111a] text-[#e6edf0]">
          <Journey />
          <Industries />
          <Simplicity />
          <Banks />
          <Experiences />
          <Growth />
          <Mirror />
          <StopButton />
          <YourMove />
        </div>
      </main>
    </SiteFrame>
  );
}
