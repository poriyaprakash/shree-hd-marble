import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "./styles.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shree H.D. Marble",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
