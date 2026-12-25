import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Molvi On Snacks",
  description: "Scoops, shakes and hot samosas. Pick your flavour and order in one tap.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
