import fs from 'node:fs';
import path from 'node:path';
import { notFound } from 'next/navigation';
import Placeholder from '../../components/placeholder';
import SiteFrame from '../../components/site-frame';
import siteMap from '../../site-map.cjs';

export const dynamicParams = false;

// A route with its own app/<route>/page.jsx is left out here.
const designed = route => fs.existsSync(path.join(/*turbopackIgnore: true*/ process.cwd(), 'app', route, 'page.jsx'));

export function generateStaticParams() {
  return siteMap.pages.filter(page => !designed(page.route)).map(page => ({ slug: page.route.slice(1).split('/') }));
}

const pageOf = async params => {
  const route = `/${(await params).slug.join('/')}`;
  return siteMap.pages.find(page => page.route === route);
};

export async function generateMetadata({ params }) {
  const page = await pageOf(params);
  return { title: page && `${page.label} | Aynzenix` };
}

export default async function Page({ params }) {
  const page = await pageOf(params);
  if (!page) notFound();

  return (
    <SiteFrame route={page.route}>
      <Placeholder page={page} />
    </SiteFrame>
  );
}
