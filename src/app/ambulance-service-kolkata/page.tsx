import type { Metadata } from "next";
import Link from "next/link";
import {
  PhoneCall,
  ClipboardList,
  MapPin,
  ArrowRight,
  Clock,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import PageHeader from "@/components/PageHeader";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import { BUSINESS_INFO } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Ambulance Service in Kolkata | 24 Hour Ambulance Kolkata Booking",
  description:
    "24 hour ambulance service in Kolkata from Vishal Ambulance Service Kolkata at Harish Mukherjee Road, Bhowanipore (700025). Call to confirm ICU, oxygen, or standard transport availability.",
  alternates: {
    canonical: "/ambulance-service-kolkata",
  },
  openGraph: {
    title: "Ambulance Service in Kolkata | 24 Hour Ambulance Kolkata",
    description:
      "24/7 ambulance transportation and booking assistance in Kolkata from our Bhowanipore dispatch desk.",
    url: "/ambulance-service-kolkata",
    type: "website",
  },
};

const bookingSteps = [
  {
    step: "01",
    title: "Call or Send Pickup Details",
    text: "Reach our 24/7 booking desk by phone or WhatsApp with the caller name and contact number.",
  },
  {
    step: "02",
    title: "Share Exact Kolkata Location",
    text: "Provide the street name, building or hospital landmark, and destination address so we can confirm availability.",
  },
  {
    step: "03",
    title: "Confirm Timing & Requirements",
    text: "Let our desk know whether the transport is immediate or scheduled, and confirm vehicle availability directly.",
  },
];

export default function AmbulanceServiceKolkataPage() {
  const whatsappUrl = `https://wa.me/${
    BUSINESS_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about ambulance availability in Kolkata.`
  )}`;

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-white">
        <PageHeader
          badge={BUSINESS_INFO.operatingHours}
          title="24/7 Ambulance Service in Kolkata"
          description="Reliable ambulance transportation and booking assistance coordinated from our Harish Mukherjee Road, Bhowanipore dispatch desk."
        />

        {/* Citywide Booking Guidance */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                  Coordinating Ambulance Transport Across Kolkata
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  When arranging patient transport in Kolkata, clear
                  communication helps avoid delays.{" "}
                  <strong className="text-[#102A43]">
                    {BUSINESS_INFO.name}
                  </strong>{" "}
                  operates from{" "}
                  <strong className="text-[#102A43]">
                    {BUSINESS_INFO.address.full}
                  </strong>{" "}
                  and assists callers 24 hours a day with booking enquiries and
                  transportation coordination.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  If your patient requires specific support such as an ICU
                  ambulance in Kolkata or an oxygen ambulance in Kolkata, please
                  mention those requirements when calling so our desk can
                  confirm current availability before dispatch. [Placeholder:
                  Confirm and list verified Kolkata zones and vehicle options.]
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
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#102A43]">
                    <ClipboardList
                      className="h-5 w-5 text-[#E53935]"
                      aria-hidden="true"
                    />
                    <span>What to Keep Ready Before Calling</span>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E53935]" />
                      <span>Exact pickup street, lane, or nearest landmark</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E53935]" />
                      <span>Destination hospital or home address</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E53935]" />
                      <span>Whether the pickup is urgent or pre-scheduled</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E53935]" />
                      <span>Active mobile number for driver coordination</span>
                    </li>
                  </ul>
                  <div className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                    <span>Available {BUSINESS_INFO.operatingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Step Process */}
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {bookingSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6"
                >
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#E53935]">
                    Step {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#102A43]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Cross-Links */}
        <section className="border-t border-slate-200 bg-[#F5F7FA] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-bold text-[#102A43]">
              Related Pages &amp; Local Guides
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
                href="/ambulance-near-sskm-hospital"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <MapPin className="h-4 w-4 text-[#E53935]" aria-hidden="true" />
                <span>Ambulance Near SSKM Hospital</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] hover:border-[#E53935]"
              >
                <PhoneCall className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>View All Services</span>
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
