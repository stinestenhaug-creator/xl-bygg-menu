export const metadata = {
  title: "XL-BYGG · Menystruktur",
  description: "Prototype for godkjenning av menystruktur",
};

export default function RootLayout({ children }) {
  return (
    <html lang="no">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
