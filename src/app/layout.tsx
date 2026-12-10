import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Milagres PU College",
  description: "Better Education for Better World",
  // Written after Next's own viewport tag, so this one (no initial-scale) is the one the phone uses.
  other: { viewport: "width=1280" },
};

// Always show the full desktop layout on phones, fitted exactly to the screen width.
export const viewport: Viewport = {
  width: 1280,
  initialScale: undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
