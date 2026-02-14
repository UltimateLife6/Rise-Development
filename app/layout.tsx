import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const fontStudio = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-studio",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rise Development — Web Design & Development",
  description:
    "A small studio focused on clarity, craft, and shipping real products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontStudio.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#fafaf9] text-neutral-900 antialiased" suppressHydrationWarning>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
