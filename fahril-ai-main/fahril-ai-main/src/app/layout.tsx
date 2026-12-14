import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fahril AI",
  description: "Platform AI yang sedang dibangun bertahap.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
