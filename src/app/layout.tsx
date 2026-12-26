import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import { SITE_URL } from "@/data/siteData";
import { createPageMetadata } from "@/lib/metadata";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...createPageMetadata({
    title: "24 Hour Ambulance Service in Kolkata | Vishal Ambulance Bhowanipore",
    description:
      "24/7 ambulance service in Kolkata from Vishal Ambulance Service Kolkata at Harish Mukherjee Road, Bhowanipore (700025). Reliable ambulance transportation and booking assistance.",
    path: "/",
    openGraphDescription:
      "Reliable 24/7 ambulance transportation and booking assistance in Kolkata, located at Harish Mukherjee Road, Bhowanipore, 700025.",
    twitterTitle: "24 Hour Ambulance Service in Kolkata | Vishal Ambulance",
    twitterDescription:
      "24/7 ambulance transportation and booking assistance in Bhowanipore, Kolkata.",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#102A43]">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
