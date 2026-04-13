import "./globals.css";

export const metadata = {
  title: "Astrovia Support System",
  description: "Frontend for Astrovia Enterprise support tickets",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
