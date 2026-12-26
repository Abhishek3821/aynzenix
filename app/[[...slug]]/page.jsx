import { notFound } from 'next/navigation';
import PageScripts from '../../components/page-scripts';
import { getPage, pages } from '../../lib/content';

export const dynamicParams = false;

// Routes that already have their own React page under app/.
const converted = ['/products/aynx-core'];

export function generateStaticParams() {
  return [{ slug: [] }, ...pages.filter(page => !converted.includes(page.route)).map(page => ({ slug: page.route.slice(1).split('/') }))];
}

const routeOf = async params => `/${((await params).slug || []).join('/')}`;

export async function generateMetadata({ params }) {
  return { title: getPage(await routeOf(params))?.title };
}

export default async function Page({ params }) {
  const page = getPage(await routeOf(params));
  if (!page) notFound();

  return (
    <>
      {page.styles.map(href => <link key={href} rel="stylesheet" href={href} precedence="page" />)}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
      <PageScripts scripts={page.scripts} />
    </>
  );
}
