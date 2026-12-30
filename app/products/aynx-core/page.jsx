import Closing from '../../../components/aynx-core/closing';
import Control from '../../../components/aynx-core/control';
import Features from '../../../components/aynx-core/features';
import Hero from '../../../components/aynx-core/hero';
import Journey from '../../../components/aynx-core/journey';
import Linked from '../../../components/aynx-core/linked';
import Teams from '../../../components/aynx-core/teams';
import { Digest, Handover, Mapping } from '../../../components/sections/only/core';
import Faq from '../../../components/faq';
import { core } from '../../../components/faq-content';
import SiteFrame from '../../../components/site-frame';

export const metadata = { title: 'AynX Core | Aynzenix', description: 'CRM and back office for brokerages: clients, accounts, funding, partners and reports in one workspace.' };

export default function AynxCorePage() {
  return (
    <SiteFrame route="/products/aynx-core">
      <main className="overflow-x-clip bg-(--brand-paper) text-(--brand-ink)">
        <Hero />
        <Features />
        <Journey />
        <Teams />
        <Mapping />
        <Control />
        <Digest />
        <Handover />
        <Linked />
        <Faq
          id="core-faq-heading"
          title="Frequently Asked Questions"
          items={core}
          closing={{ title: 'See AynX Core through your own workflow.', text: 'Request a forex back office software demo and show us how your team works today. Forex CRM and back office price depends on modules, integrations and setup, so we quote around your scope.', actions: [['/contact', 'Request a demo'], ['/documentation', 'Read the documentation']] }}
          layout="cards"
          background="#ece5fb"
        />
        <Closing />
      </main>
    </SiteFrame>
  );
}
