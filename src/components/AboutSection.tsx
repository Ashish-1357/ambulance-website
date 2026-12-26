import Link from "next/link";
import { MapPin, Clock, PhoneCall } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import EmergencyCallButton from "./EmergencyCallButton";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-[#F5F7FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#102A43] p-8 text-white shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E53935]">
                Local Dispatch Center
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {BUSINESS_INFO.name}
              </h3>

              <div className="mt-6 space-y-5 border-t border-white/15 pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E53935]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="mt-0.5 text-slate-300 leading-relaxed">
                      {BUSINESS_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Availability</p>
                    <p className="mt-0.5 text-slate-300">
                      {BUSINESS_INFO.operatingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <PhoneCall
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E53935]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Booking Helpline</p>
                    <p className="mt-0.5 text-slate-300">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#102A43]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#102A43]">
              About Us
            </span>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
            >
              Dedicated Ambulance Assistance in Bhowanipore &amp; Kolkata
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                <strong>{BUSINESS_INFO.name}</strong> operates from{" "}
                {BUSINESS_INFO.address.full}, providing 24/7 ambulance
                transportation and booking assistance for patients and families
                across Kolkata.
              </p>
              <p>
                Whether you need to check availability for an urgent pickup or
                coordinate a planned hospital transfer, you can reach our
                booking desk directly by phone or submit an online enquiry.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <EmergencyCallButton label="Call Booking Desk" size="md" />
              <Link
                href="/book-ambulance"
                aria-label="Request a callback on the ambulance booking enquiry page"
                className="inline-flex items-center justify-center rounded-xl border border-[#102A43]/25 bg-white px-5 py-3 text-sm sm:text-base font-semibold text-[#102A43] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43] min-h-[44px]"
              >
                Request Callback
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
