import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import { SITE_URL, BUSINESS_INFO } from "@/data/siteData";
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
  title: "24 Hour Ambulance Service in Kolkata | Vishal Ambulance Bhowanipore",
  description:
    "24/7 ambulance service in Kolkata from Vishal Ambulance Service Kolkata at Harish Mukherjee Road, Bhowanipore (700025). Reliable ambulance transportation and booking assistance.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "24 Hour Ambulance Service in Kolkata | Vishal Ambulance Bhowanipore",
    description:
      "Reliable 24/7 ambulance transportation and booking assistance in Kolkata, located at Harish Mukherjee Road, Bhowanipore, 700025.",
    url: "/",
    siteName: BUSINESS_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-ambulance.jpg",
        width: 1200,
        height: 675,
        alt: "Vishal Ambulance Service Kolkata emergency vehicle for 24/7 ambulance booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "24 Hour Ambulance Service in Kolkata | Vishal Ambulance",
    description:
      "24/7 ambulance transportation and booking assistance in Bhowanipore, Kolkata.",
    images: ["/images/hero-ambulance.jpg"],
  },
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
