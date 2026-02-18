import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Michael Gardiner | B2B Outbound & Cold Email Expert",
  description: "10+ years sending cold emails, multi 7-figures in sales. Helping B2B companies book 30-60 sales meetings every month.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
