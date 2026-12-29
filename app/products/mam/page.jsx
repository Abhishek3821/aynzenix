import Accounts from '../../../components/mam/accounts';
import { ArtDefs } from '../../../components/mam/art';
import Closing from '../../../components/mam/closing';
import Compare from '../../../components/mam/compare';
import Controls from '../../../components/mam/controls';
import Hero from '../../../components/mam/hero';
import Manager from '../../../components/mam/manager';
import Methods from '../../../components/mam/methods';
import Setup from '../../../components/mam/setup';
import { Allocation, StatementPaper } from '../../../components/sections/only/mam';
import Faq from '../../../components/faq';
import { mam } from '../../../components/faq-content';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'MAM | Aynzenix' };

// Sections alternate dark and light, starting dark.
export default function MamPage() {
  return (
    <SiteFrame route="/products/mam">
      <main className="mam-page bg-(--brand-background) font-[Arial,sans-serif] text-(--brand-text)">
        <ArtDefs />
        <Hero />
        <Accounts />
        <Methods />
        <Manager />
        <Controls />
        <Compare />
        <Setup />
        <Allocation />
        <StatementPaper />
        <Closing />
        <Faq
          id="mam-faq-heading"
          title="Frequently Asked Questions"
          items={mam}
          closing={{ title: 'Plan Your Brokerage’s MAM Programme', text: 'Tell us about your brokerage and the strategies you want to support. We will help you map the setup.', actions: [['/contact', 'Speak with us']] }}
          layout="rail"
          tone="dark"
          accent="#9fe8e0"
          panel="linear-gradient(140deg,#167a7f,#0a4348)"
          className="[&_h2]:font-[Georgia,serif] [&_h2]:font-normal"
        />
      </main>
    </SiteFrame>
  );
}
