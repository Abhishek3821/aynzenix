import fs from 'node:fs';
import path from 'node:path';
import { notFound } from 'next/navigation';
import SiteFrame from '../../components/site-frame';
import { getPage, pages } from '../../lib/content';

export const dynamicParams = false;

// A route with its own app/<route>/page.jsx is left out here.
const converted = route => fs.existsSync(path.join(process.cwd(), 'app', route, 'page.jsx'));

export function generateStaticParams() {
  return [{ slug: [] }, ...pages.filter(page => !converted(page.route)).map(page => ({ slug: page.route.slice(1).split('/') }))];
}

const routeOf = async params => `/${((await params).slug || []).join('/')}`;

export async function generateMetadata({ params }) {
  return { title: getPage(await routeOf(params))?.title };
}

export default async function Page({ params }) {
  const route = await routeOf(params);
  const page = getPage(route);
  if (!page) notFound();

  return (
    <SiteFrame route={route} scripts={page.scripts}>
      {page.styles.map(href => <link key={href} rel="stylesheet" href={href} precedence="page" />)}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
    </SiteFrame>
  );
}
