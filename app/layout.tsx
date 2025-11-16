import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PropBhiwani - Every Property in Bhiwani at Your Fingertips",
  description: "The most detailed and verified listings for all property types in Bhiwani, Haryana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
