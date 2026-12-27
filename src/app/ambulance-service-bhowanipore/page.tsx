import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ArrowRight, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import LocationMapCard from "@/components/LocationMapCard";
import { BUSINESS_INFO } from "@/data/siteData";
import { getPhoneHref } from "@/lib/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Ambulance Service Bhowanipore / Bhawanipur | Near PG Hospital 700025",
  description:
    "Vishal Kumar Ambulance Service is located at PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur (Bhowanipore), Kolkata 700025. Call +91 84602 14521 (24/7).",
  path: "/ambulance-service-bhowanipore",
  openGraphTitle:
    "Ambulance Service Bhawanipur | Vishal Kumar Ambulance Service",
  openGraphDescription:
    "24/7 ambulance booking assistance at PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata 700025.",
});

export default function AmbulanceServiceBhowaniporePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge="Bhawanipur Base — 700025"
          title="Ambulance Service in Bhowanipore (Bhawanipur)"
          description={`Located at ${BUSINESS_INFO.address.full} for 24/7 booking and dispatch assistance.`}
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left Info */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                    Harish Mukherjee Road Dispatch Point
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Our office and dispatch base is situated at{" "}
                    <strong className="text-[#102A43]">
                      {BUSINESS_INFO.address.full}
                    </strong>
                    . Families in Bhowanipore (Bhawanipur) and neighbouring
                    localities can call us directly or submit an online enquiry
                    for prompt booking assistance.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E53935]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Address
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#102A43]">
                        {BUSINESS_INFO.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Hours
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#102A43]">
                        {BUSINESS_INFO.operatingHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#102A43]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Helpline
                      </p>
                      <a
                        href={getPhoneHref()}
                        className="mt-0.5 inline-block text-sm font-semibold text-[#102A43] hover:text-[#E53935]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <EmergencyCallButton
                    label="Call Now"
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                  <Link
                    href="/book-ambulance"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-[#102A43] px-6 py-3.5 text-base font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[52px]"
                  >
                    <span>Book an Ambulance</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Map */}
              <div className="lg:col-span-7">
                <LocationMapCard
                  heading="Bhowanipore Location Map"
                  subtitle={BUSINESS_INFO.address.full}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Cross Links */}
        <section className="border-t border-slate-200 bg-[#F5F7FA] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-[#102A43]">
              Explore Nearby &amp; Citywide Pages
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ambulance-near-sskm-hospital"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <span>Ambulance Near SSKM Hospital</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ambulance-service-kolkata"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <span>Ambulance Service Kolkata</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <span>Full Contact Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
