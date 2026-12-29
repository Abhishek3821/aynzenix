import Banks from '../../../components/aynx-copy/banks';
import Experiences from '../../../components/aynx-copy/experiences';
import Growth from '../../../components/aynx-copy/growth';
import Hero from '../../../components/aynx-copy/hero';
import Industries from '../../../components/aynx-copy/industries';
import Journey from '../../../components/aynx-copy/journey';
import Simplicity from '../../../components/aynx-copy/simplicity';
import { Mirror, StopButton, YourMove } from '../../../components/sections/only/copy';
import Faq from '../../../components/faq';
import { copy } from '../../../components/faq-content';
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
          <Faq
            id="ac-faq-heading"
            title="Copy trading questions, answered."
            items={copy}
            closing={{ text: 'Bring your platform, client profile and fee ideas. We will walk you through AynX Copy and what setup would involve.', note: 'Past performance does not guarantee future results. Copy trading carries a risk of loss.', actions: [['/contact', 'Book a demo']] }}
            layout="rail"
            tone="dark"
            background="#101014"
            accent="#ffb3a1"
            panel="linear-gradient(140deg,#2a4b60,#17232f)"
          />
        </div>
      </main>
    </SiteFrame>
  );
}
