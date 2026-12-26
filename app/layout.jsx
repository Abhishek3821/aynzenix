export const viewport = { themeColor: '#111111' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto">
      <body className="min-h-screen bg-(--brand-background) pt-[110px] font-sans text-(--brand-text) max-lg:pt-[94px] max-[37.5625rem]:pt-[88px] has-[.hero]:pt-0!" suppressHydrationWarning>
        <link rel="stylesheet" href="/dist/output.css" precedence="base" />
        {children}
      </body>
    </html>
  );
}
