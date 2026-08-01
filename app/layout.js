export const metadata = {
  title: "Substackers",
  description: "Substackers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
