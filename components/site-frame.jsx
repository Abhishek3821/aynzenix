import { getChrome } from '../lib/content';
import PageScripts from './page-scripts';

const html = markup => <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: markup }} />;
const noScripts = [];

/** Shared header and footer around a page that is written in React. */
export default function SiteFrame({ route, children }) {
  const { header, footer } = getChrome(route);

  return (
    <>
      {html(header)}
      {children}
      {html(footer)}
      <PageScripts scripts={noScripts} />
    </>
  );
}
