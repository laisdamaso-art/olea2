import "./globals.css";

export const metadata = {
  title: "Oleas Real Estate",
  description: "Elegant real estate service rooted in trust.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
