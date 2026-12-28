import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Cormorant_SC,
  Marcellus,
  Libre_Caslon_Text,
} from "next/font/google";
import "./globals.css";
import { weddingConfig } from "@/data/weddingConfig";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cormorantSC = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant-sc",
  display: "swap",
});

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
  display: "swap",
});

const libreCaslon = Libre_Caslon_Text({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-caslon",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName} — Wedding Invitation`,
  description: `You are invited to celebrate the wedding of ${weddingConfig.couple.groom.fullName} and ${weddingConfig.couple.bride.fullName}. ${weddingConfig.wedding.displayDate} · ${weddingConfig.venue.name}, ${weddingConfig.venue.city}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cormorantSC.variable} ${marcellus.variable} ${libreCaslon.variable} overflow-x-clip antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen nv-desktop-surround text-[#373E2E] overflow-x-clip selection:bg-[#777F64]/35 selection:text-[#373E2E]"
      >
        {children}
      </body>
    </html>
  );
}
