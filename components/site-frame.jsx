import Footer from './layout/footer';
import Header from './layout/header';
import PageScripts from './page-scripts';

const noScripts = [];

/** Header, footer and browser scripts shared by every page. */
export default function SiteFrame({ route, scripts = noScripts, children }) {
  return (
    <>
      <Header current={route} />
      {children}
      <Footer home={route === '/' ? '' : '/'} />
      <PageScripts scripts={scripts} />
    </>
  );
}
