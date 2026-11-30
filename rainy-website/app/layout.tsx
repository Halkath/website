import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rainy MM",
  description: "Rainy MM exchange",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
