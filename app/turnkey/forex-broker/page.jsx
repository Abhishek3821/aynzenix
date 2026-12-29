import { Quote } from '../../../components/sections/only/forex';
import SiteFrame from '../../../components/site-frame';
import Faq from '../../../components/faq';
import { forex } from '../../../components/faq-content';
import Edit from '../../../components/forex/edit';
import Explorer from '../../../components/forex/explorer';
import Foundations from '../../../components/forex/foundations';
import Hero from '../../../components/forex/hero';
import Intention from '../../../components/forex/intention';
import Manifesto from '../../../components/forex/manifesto';
import Philosophy from '../../../components/forex/philosophy';
import Suite from '../../../components/forex/suite';
import Team from '../../../components/forex/team';

export const metadata = { title: 'Forex Broker | Aynzenix' };

const scripts = ['/dist/forex-sections.js', '/dist/forex-hero.js'];

export default function ForexBrokerPage() {
  return (
    <SiteFrame route="/turnkey/forex-broker" scripts={scripts}>
      <main className="bg-(--brand-paper) p-3.5 max-md:p-2.5">
        <Hero />
        <Edit />
        <Intention />
        <Team />
        <Suite />
        <Manifesto />
        <Philosophy />
        <Quote />
        <Explorer />
        <Foundations />
        <Faq id="fx-faq" title="Forex brokerage setup: your questions." items={forex} closing={{ title: 'Your market is waiting.', sub: 'Let’s plan your entry.', text: 'Bring us your idea, your target region and your questions. We will talk through the platform, operations and connections your brokerage needs.', note: 'Start with a conversation. Build from there.', actions: [['/contact', 'Let’s talk']] }} />
      </main>
    </SiteFrame>
  );
}
