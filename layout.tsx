import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StillaCon | Customer Portal",
  description: "Manage your StillaCon hotspot subscription, device and usage.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
