import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import EmergencyCallButton from "./EmergencyCallButton";
import LocationMapCard from "./LocationMapCard";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E53935]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E53935]">
            Contact Us
          </span>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
          >
            Reach Vishal Ambulance Service Kolkata
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Available 24/7 for ambulance booking enquiries and transportation
            assistance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E53935]/10 text-[#E53935]">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-[#102A43]">
              Phone Helpline
            </h3>
            <p className="mt-1.5 text-sm font-medium text-slate-600">
              {BUSINESS_INFO.phoneDisplay}
            </p>
            <div className="mt-4">
              <EmergencyCallButton label="Call Now" size="sm" />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43]/10 text-[#102A43]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-[#102A43]">
              Office Location
            </h3>
            <address className="mt-1.5 text-sm not-italic leading-relaxed text-slate-600">
              {BUSINESS_INFO.address.full}
            </address>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E53935] hover:underline"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-[#102A43]">
              Operating Hours
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              {BUSINESS_INFO.operatingHours}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Day &amp; night booking assistance
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#102A43]/10 text-[#102A43]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-[#102A43]">
              Direct Enquiries
            </h3>
            {BUSINESS_INFO.email ? (
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="mt-1.5 inline-block text-sm text-slate-600 break-all hover:text-[#E53935]"
              >
                {BUSINESS_INFO.email}
              </a>
            ) : (
              <>
                <p className="mt-1.5 text-sm text-slate-600">
                  Phone &amp; WhatsApp
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Reach us directly by call or message for faster assistance.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="mt-10">
          <LocationMapCard heading="Find Us in Bhowanipore" />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-[#102A43]/25 bg-[#F5F7FA] px-6 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[44px]"
          >
            <span>Open Full Contact &amp; Map Page</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
