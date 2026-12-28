import { Hero, Desk, People, Plan, Time, Closing } from '../../../components/platforms/ntrader';
import Extra from '../../../components/sections/only/ntrader';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'nTrader | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ntrader" colours={['#1a1b15', '#efe8da', '#c3c08a', '#ffb31a', '#d9cfb8', '#a9b99a']}>
      <Hero />
      <Desk />
      <People />
      <Plan />
      <Time />
      <Extra />
      <Closing />
    </PlatformPage>
  );
}
