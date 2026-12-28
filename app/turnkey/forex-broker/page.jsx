import { Quote } from '../../../components/sections/only/forex';
import SiteFrame from '../../../components/site-frame';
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

const scripts = ['/dist/forex-sections.js'];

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
      </main>
    </SiteFrame>
  );
}
