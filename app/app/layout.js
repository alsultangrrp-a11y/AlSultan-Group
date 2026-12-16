export const metadata = {
  title: "Al Sultan Group",
  description: "Welcome to Al Sultan Group",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
