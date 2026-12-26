export const viewport = { themeColor: '#111111' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080a0b] font-sans text-white" suppressHydrationWarning>
        <link rel="stylesheet" href="/dist/output.css" precedence="base" />
        <link rel="stylesheet" href="/src/brand-theme.css" precedence="base" />
        {children}
      </body>
    </html>
  );
}
