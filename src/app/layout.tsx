import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { LenisProvider } from "@/components/motion";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moonlight Beach Resorts | Barefoot Luxury Resort in Baa Atoll, Maldives",
  description:
    "The original chapter of island life made for all ages. Discover Moonlight Beach Resorts in the Maldives' Baa Atoll UNESCO Biosphere Reserve — No News, No Shoes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#1E1C1A] font-sans selection:bg-[#A67C52]/20">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
