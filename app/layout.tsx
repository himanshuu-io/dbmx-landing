import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DBMX - AI-native database manager",
  description:
    "DBMX is a fast desktop database client for PostgreSQL and MongoDB, with a schema-aware editor, an editable data grid, end-to-end encrypted team sharing and Stardust, an AI assistant that knows your schema.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <body className="min-h-full bg-neutral-950 font-sans text-neutral-50">{children}</body>
    </html>
  );
}
