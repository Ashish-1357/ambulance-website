import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock, ArrowRight, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import { BUSINESS_INFO, LOCATION_PAGES } from "@/data/siteData";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Vishal Kumar Ambulance Service | Bhawanipur, Kolkata 700025",
  description:
    "Learn about Vishal Kumar Ambulance Service (Est. 2018), located at PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata 700025, providing 24/7 ambulance booking assistance.",
  path: "/about",
  openGraphDescription:
    "Established in 2018 at PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata. Open 24 hours for ambulance transportation assistance.",
});

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge={`Est. ${BUSINESS_INFO.establishedYear} • ${BUSINESS_INFO.operatingHours}`}
          title={`About ${BUSINESS_INFO.name}`}
          description="Our Bhawanipur-based dispatch desk near PG Hospital (SSKM) provides straightforward, 24/7 ambulance booking assistance for families and patients across Kolkata."
        />

        <AboutSection />
        <WhyChooseUs />

        {/* Verification & Local Transparency Section */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  Our Base Near PG Hospital, Harish Mukherjee Road
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Serving Kolkata since {BUSINESS_INFO.establishedYear}, we
                  operate from{" "}
                  <strong className="text-[#102A43]">
                    {BUSINESS_INFO.address.full}
                  </strong>
                  . Whether you need to coordinate a planned hospital visit or
                  request urgent transportation assistance, our team is
                  reachable 24 hours a day.
                </p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  We focus on clear communication and direct booking
                  coordination. Contact our desk anytime to confirm ambulance
                  availability, route details, or scheduling.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <EmergencyCallButton label="Call Now" size="md" />
                  <Link
                    href="/book-ambulance"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#102A43] px-5 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[44px]"
                  >
                    <span>Book an Ambulance</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FA] px-5 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:bg-slate-200 min-h-[44px]"
                  >
                    <MapPin className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                    <span>View Map &amp; Directions</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#102A43]">
                    <ShieldCheck
                      className="h-5 w-5 text-[#16A34A]"
                      aria-hidden="true"
                    />
                    <span>Explore Our Pages</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm">
                    <li>
                      <Link
                        href="/services"
                        className="flex items-center justify-between rounded-xl bg-white px-4 py-3 font-semibold text-[#102A43] border border-slate-200 hover:border-[#E53935]"
                      >
                        <span>View Ambulance Services</span>
                        <ArrowRight className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                      </Link>
                    </li>
                    {LOCATION_PAGES.map((loc) => (
                      <li key={loc.href}>
                        <Link
                          href={loc.href}
                          className="flex items-center justify-between rounded-xl bg-white px-4 py-3 font-semibold text-[#102A43] border border-slate-200 hover:border-[#E53935]"
                        >
                          <span>{loc.label}</span>
                          <ArrowRight className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
                    <span>{BUSINESS_INFO.operatingHours}</span>
                  </p>
                </div>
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
