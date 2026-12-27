import { colourVars } from '../platforms/shared';
import { Cutword, Wave } from './kit';

// The light closing section of the two pages whose other sections have their own components.
const pages = {
  copy: {
    Layout: Cutword,
    colours: ['#101014', '#f7f6f9', '#c9b6ff', '#ffd27a', '#9fe3d4', '#ffb3a1'],
    h: ['Your', 'move'],
    lead: 'Tell us who your clients would like to follow. We will plan your copy trading service with you.',
    actions: [['/contact', 'Plan your service'], ['/platforms/sirix', 'See social trading']],
    img: 'footbridge',
  },
  crypto: {
    Layout: Wave,
    colours: ['#08090f', '#f7f5fc', '#b899f5', '#8fe3e0', '#f5b6d6', '#ffd27a'],
    h: 'Find your place in the world of crypto.',
    lead: 'Tell us where you want to begin and who you want to serve. We will talk through the first steps together.',
    actions: [['/contact', 'Start the conversation'], ['/turnkey/crypto-exchange', 'See Crypto Exchange']],
    img: 'orbit-earth',
  },
};

export default function Last({ of }) {
  const { Layout, colours, ...props } = pages[of];
  return <div className="font-[Arial,sans-serif]" style={colourVars(colours)}><Layout id={`${of}-last`} tone="light" {...props} /></div>;
}
