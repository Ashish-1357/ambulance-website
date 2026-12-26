import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import BookingSection from "@/components/BookingSection";
import { BUSINESS_INFO, LOCATION_PAGES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Book an Ambulance in Kolkata | 24/7 Enquiry Form & Helpline",
  description:
    "Submit an ambulance booking enquiry online or call Vishal Ambulance Service Kolkata 24/7 for immediate assistance at Harish Mukherjee Road, Bhowanipore, 700025.",
  alternates: {
    canonical: "/book-ambulance",
  },
  openGraph: {
    title: "Book an Ambulance in Kolkata | Vishal Ambulance Service Kolkata",
    description:
      "Request 24 hour ambulance booking assistance in Kolkata or call our verified helpline immediately for urgent support.",
    url: "/book-ambulance",
    type: "website",
  },
};

export default function BookAmbulancePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge={BUSINESS_INFO.operatingHours}
          title="Ambulance Booking Enquiry"
          description="Use the form below for scheduled or non-urgent ambulance enquiries, or call our verified contact number immediately if you need urgent assistance."
        />

        <BookingSection />

        {/* Helpful Internal Links */}
        <section className="border-t border-slate-200 bg-[#F5F7FA] py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-lg font-bold text-[#102A43]">
                  Looking for Location or Service Details?
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin
                    className="h-4 w-4 text-[#E53935]"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.address.full}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  <span>Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                >
                  <span>Map &amp; Directions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {LOCATION_PAGES.map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-slate-50"
                  >
                    <span>{loc.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
