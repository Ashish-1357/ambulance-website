import Image from "next/image";
import { CalendarCheck, Clock, MapPin, ShieldAlert } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import EmergencyCallButton from "./EmergencyCallButton";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F7FA] to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E53935]/20 bg-[#E53935]/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#E53935]">
              <span
                className="h-2 w-2 rounded-full bg-[#E53935] animate-pulse"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.name}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              24/7 Ambulance Service in Kolkata
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Reliable ambulance transportation and booking assistance whenever
              you need help.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <EmergencyCallButton
                label="Call Now"
                size="lg"
                pulse
                className="w-full sm:w-auto"
              />
              <a
                href="#booking"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border-2 border-[#102A43] bg-white px-7 py-4 text-base font-semibold text-[#102A43] transition-all duration-200 hover:bg-[#102A43] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43] min-h-[52px]"
              >
                <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Book an Ambulance</span>
              </a>
            </div>

            {/* Verified Location & Availability Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#102A43]/5 text-[#102A43]">
                  <MapPin className="h-5 w-5 text-[#E53935]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Base Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#102A43]">
                    Harish Mukherjee Road, Bhowanipore, Kolkata 700025
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#16A34A]/10 text-[#16A34A]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Assistance Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#102A43]">
                    Open 24/7 — Day &amp; Night Booking Support
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-[#102A43]/10">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-ambulance.jpg"
                  alt="Modern emergency ambulance vehicle parked at a hospital entrance for 24/7 service in Kolkata"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Subtle bottom info bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#102A43] px-5 py-3.5 text-white">
                <div className="flex items-center gap-2.5">
                  <ShieldAlert
                    className="h-5 w-5 text-[#E53935]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">
                    Direct Booking &amp; Enquiry Desk
                  </span>
                </div>
                <span className="text-xs font-semibold text-emerald-400">
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
