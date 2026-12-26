export const metadata = { title: 'Page not found | Aynzenix' };

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeContent: 'center', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p><a style={{ color: '#c2a0e7' }} href="/">Return to Aynzenix</a></p>
    </main>
  );
}
