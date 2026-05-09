import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sue Yourself",
  description: "An AI courtroom for the decisions you keep arguing with yourself about."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
