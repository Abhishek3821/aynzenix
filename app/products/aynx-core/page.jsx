import Closing from '../../../components/aynx-core/closing';
import Control from '../../../components/aynx-core/control';
import Features from '../../../components/aynx-core/features';
import Hero from '../../../components/aynx-core/hero';
import Journey from '../../../components/aynx-core/journey';
import Teams from '../../../components/aynx-core/teams';
import { Digest, Handover, Mapping } from '../../../components/sections/only/core';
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
        <Closing />
      </main>
    </SiteFrame>
  );
}
