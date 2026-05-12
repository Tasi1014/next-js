import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import HomeFooter from "@/components/Footer/HomeFooter";
import HomeHeader from "@/components/Header/HomeHeader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PEAK | Modern Minimalism",
  description: "Quiet, confident, and curated. A tribute to the functional precision of luxury.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>
        <HomeHeader/>
        {children}
        <HomeFooter/>
      </body>
      
    </html>
  );
}
