import { Hero, Work, Circles, Around, Steps, Closing } from '../../../components/platforms/ark';
import More from '../../../components/sections/more';
import { PlatformPage } from '../../../components/platforms/shared';

export const metadata = { title: 'Ark Trading | Aynzenix' };

export default function Page() {
  return (
    <PlatformPage route="/platforms/ark-trading" colours={['#0d1033', '#fff9e6', '#ffd20a', '#f7a857', '#9db8ff', '#c6c6f5']}>
      <Hero />
      <Work />
      <Circles />
      <Around />
      <Steps />
      <More of="ark" />
      <Closing />
    </PlatformPage>
  );
}
