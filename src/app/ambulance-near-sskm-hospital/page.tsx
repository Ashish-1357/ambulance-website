import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Navigation,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import { BUSINESS_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title:
    "Ambulance Near SSKM Hospital | Bhowanipore, Kolkata 700025",
  description:
    "Need ambulance booking assistance near SSKM Hospital on Harish Mukherjee Road, Bhowanipore, Kolkata 700025? Contact Vishal Ambulance Service Kolkata 24/7.",
  alternates: {
    canonical: "/ambulance-near-sskm-hospital",
  },
  openGraph: {
    title: "Ambulance Near SSKM Hospital | Vishal Ambulance Service Kolkata",
    description:
      "24/7 ambulance booking assistance on Harish Mukherjee Road, Bhowanipore near SSKM Hospital, Kolkata 700025.",
    url: "/ambulance-near-sskm-hospital",
    type: "website",
  },
};

const sskmPickupTips = [
  "Specify the exact hospital gate, emergency entrance, or ward/building name along Harish Mukherjee Road or AJC Bose Road.",
  "Keep a family member or attendant contact number active at the pickup point.",
  "Mention the destination hospital or home address upfront so our desk can confirm availability.",
  "For planned discharges or inter-hospital transfers, calling ahead helps coordinate timing smoothly.",
];

export default function AmbulanceNearSskmHospitalPage() {
  const whatsappUrl = `https://wa.me/${
    BUSINESS_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I need ambulance booking assistance near SSKM Hospital, Bhowanipore.`
  )}`;

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge="Harish Mukherjee Road Corridor"
          title="Ambulance Assistance Near SSKM Hospital"
          description="Vishal Ambulance Service Kolkata is based on Harish Mukherjee Road, Bhowanipore (700025) — providing 24/7 booking assistance for patients and families in the SSKM Hospital area."
        />

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  Coordinating Pickups &amp; Transfers Around Harish Mukherjee
                  Road
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Located at{" "}
                  <strong className="text-[#102A43]">
                    {BUSINESS_INFO.address.full}
                  </strong>
                  , our booking desk is positioned in the Bhowanipore area near
                  the SSKM Hospital (IPGME&amp;R) corridor. Whether you are
                  arranging a discharge transfer home or transportation to
                  another medical facility, you can reach us 24/7 to check
                  availability.
                </p>
                <p className="mt-3 text-sm text-slate-500">
                  Note: Vishal Ambulance Service Kolkata is an independent
                  ambulance service provider and is not affiliated with SSKM
                  Hospital.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <EmergencyCallButton label="Call Now" size="lg" pulse />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-green-700 min-h-[52px]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                  <Link
                    href="/book-ambulance"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#102A43] px-6 py-4 text-base font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[52px]"
                  >
                    <span>Book Online</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-[#102A43]">
                    Practical Tips for Smooth Hospital Pickups
                  </h3>
                  <ul className="mt-4 space-y-3.5 text-sm text-slate-600">
                    {sskmPickupTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243B53] min-h-[44px]"
                    >
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      <span>Get Directions to Our Office</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cross Links */}
        <section className="border-t border-slate-200 bg-[#F5F7FA] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-[#102A43]">
              Helpful Links
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ambulance-service-bhowanipore"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <MapPin className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                <span>Ambulance Service Bhowanipore</span>
              </Link>
              <Link
                href="/ambulance-service-kolkata"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <MapPin className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                <span>Ambulance Service Kolkata</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <span>Contact &amp; Map</span>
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
