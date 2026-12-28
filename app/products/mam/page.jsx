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
      </main>
    </SiteFrame>
  );
}
