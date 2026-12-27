import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import { BUSINESS_INFO, LOCATION_PAGES } from "@/data/siteData";
import { getPhoneHref } from "@/lib/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Ambulance Services in Kolkata | Trauma, ICU, Ventilator & AC Ambulance",
  description:
    "24/7 Trauma, ICU, Ventilator, AC, and Domestic ambulance services in Kolkata from Vishal Kumar Ambulance Service near PG Hospital, Bhawanipur.",
  path: "/services",
  openGraphTitle: "Ambulance Services in Kolkata | Vishal Kumar Ambulance Service",
  openGraphDescription:
    "24/7 ambulance booking assistance in Kolkata for trauma, ICU, ventilator, AC, domestic, and scheduled patient transport.",
});

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge="24/7 Booking Assistance"
          title="Ambulance Services in Kolkata"
          description="Request urgent ambulance dispatch, hospital transfers, or scheduled medical transportation from our Bhowanipore desk."
        />

        <ServicesSection />

        {/* How Booking Works + Location Cross-Links */}
        <section className="bg-[#F5F7FA] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#102A43] p-8 text-white sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-bold sm:text-3xl">
                    Need to Confirm Availability or Request a Quote?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Call our 24/7 desk at{" "}
                    <a
                      href={getPhoneHref()}
                      className="font-bold text-white hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>{" "}
                    or submit your pickup and destination details online to
                    confirm ambulance availability.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <EmergencyCallButton label="Call Now" size="md" />
                    <Link
                      href="/book-ambulance"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:bg-slate-100 min-h-[44px]"
                    >
                      <span>Book an Ambulance</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Location-Specific Guides
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {LOCATION_PAGES.map((loc) => (
                      <Link
                        key={loc.href}
                        href={loc.href}
                        className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                      >
                        <span className="flex items-center gap-2">
                          <MapPin
                            className="h-4 w-4 text-[#E53935]"
                            aria-hidden="true"
                          />
                          {loc.label}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />

        <section className="bg-white py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Phone className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
              <span>
                Base Address: <strong className="text-[#102A43]">{BUSINESS_INFO.address.full}</strong>
              </span>
            </div>
            <Link
              href="/contact"
              className="text-sm font-semibold text-[#E53935] hover:underline"
            >
              View Contact Page &amp; Google Map &rarr;
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
