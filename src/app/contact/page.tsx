import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Mail,
  ArrowLeft,
  CalendarCheck,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import EmergencyCallButton from "@/components/EmergencyCallButton";
import LocationMapCard from "@/components/LocationMapCard";
import { BUSINESS_INFO } from "@/data/siteData";
import { getPhoneHref, getWhatsAppUrl } from "@/lib/contact";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Directions | Vishal Kumar Ambulance Service Kolkata",
  description:
    "Contact Vishal Kumar Ambulance Service at PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata, West Bengal 700025. Call +91 84602 14521 (24/7).",
  path: "/contact",
  openGraphTitle: "Contact & Directions | Vishal Kumar Ambulance Service",
  openGraphDescription:
    "24/7 helpline (+91 84602 14521), WhatsApp, Justdial profile, and Google Maps directions to PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata 700025.",
});

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I need ambulance booking assistance.`
  );

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1 bg-[#F5F7FA]">
        {/* Page Header */}
        <section className="bg-[#102A43] py-12 text-white sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-5 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <span
                  className="h-2 w-2 rounded-full bg-[#16A34A]"
                  aria-hidden="true"
                />
                {BUSINESS_INFO.operatingHours}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Contact {BUSINESS_INFO.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Reach our Bhowanipore dispatch and booking desk 24/7 for
                ambulance enquiries, directions, and immediate assistance.
              </p>
            </div>
          </div>
        </section>

        {/* Main Contact Grid & Embedded Map */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Contact Details & Quick Actions */}
              <div className="space-y-6 lg:col-span-5">
                {/* Primary Quick-Action Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                  <h2 className="text-xl font-bold text-[#102A43]">
                    Direct Contact &amp; Booking
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Connect immediately via phone or WhatsApp for 24/7 ambulance
                    assistance.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <EmergencyCallButton
                      label="Call Now"
                      size="lg"
                      pulse
                      className="w-full"
                    />

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Message on WhatsApp"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-[#16A34A]/20 transition-all hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] min-h-[52px]"
                    >
                      <MessageCircle
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Us</span>
                    </a>

                    <Link
                      href="/book-ambulance"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#102A43] bg-white px-6 py-3.5 text-base font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[52px]"
                    >
                      <CalendarCheck
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Online Booking Enquiry</span>
                    </Link>
                  </div>
                </div>

                {/* Business Information Card */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                  <h2 className="text-xl font-bold text-[#102A43]">
                    Contact Information
                  </h2>

                  <div className="mt-5 space-y-5">
                    {/* Address */}
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E53935]/10 text-[#E53935]">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Business Address
                        </p>
                        <address className="mt-1 text-sm font-medium not-italic leading-relaxed text-[#102A43]">
                          {BUSINESS_INFO.address.full}
                        </address>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Business Availability
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#102A43]">
                          {BUSINESS_INFO.operatingHours}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Open every day for emergency &amp; scheduled bookings
                        </p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102A43]/10 text-[#102A43]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Phone Helpline
                        </p>
                        <a
                          href={getPhoneHref()}
                          className="mt-1 inline-block text-sm font-semibold text-[#102A43] hover:text-[#E53935]"
                        >
                          {BUSINESS_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    {/* WhatsApp */}
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          WhatsApp
                        </p>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-sm font-semibold text-[#102A43] hover:text-[#16A34A]"
                        >
                          {BUSINESS_INFO.whatsappDisplay}
                        </a>
                      </div>
                    </div>

                    {/* Justdial Profile */}
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                        <ExternalLink className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Justdial Listing
                        </p>
                        <a
                          href={BUSINESS_INFO.justdialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#E53935]"
                        >
                          <span>
                            {BUSINESS_INFO.rating.value}/5 (
                            {BUSINESS_INFO.rating.count} ratings)
                          </span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Email (rendered only when an official email is configured) */}
                    {BUSINESS_INFO.email && (
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102A43]/10 text-[#102A43]">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Email
                          </p>
                          <a
                            href={`mailto:${BUSINESS_INFO.email}`}
                            className="mt-1 inline-block text-sm font-medium text-[#102A43] break-all hover:text-[#E53935]"
                          >
                            {BUSINESS_INFO.email}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Embedded Google Map & Get Directions */}
              <div className="lg:col-span-7">
                <LocationMapCard />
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
