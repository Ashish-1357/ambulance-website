import Link from "next/link";
import {
  Ambulance,
  HeartPulse,
  Wind,
  Snowflake,
  CalendarClock,
  MapPinned,
  ArrowRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";

const iconMap: Record<ServiceItem["iconName"], typeof Ambulance> = {
  ambulance: Ambulance,
  heartPulse: HeartPulse,
  wind: Wind,
  snowflake: Snowflake,
  calendar: CalendarClock,
  mapPin: MapPinned,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E53935]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E53935]">
            Our Services
          </span>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
          >
            Ambulance Transportation &amp; Booking Assistance
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Choose the transport option you need and submit a quick booking
            enquiry or call our desk directly to confirm availability.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FA]/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#E53935]/40 hover:bg-white hover:shadow-lg hover:shadow-[#102A43]/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-white transition-colors group-hover:bg-[#E53935]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#102A43] border border-slate-200">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#102A43]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80">
                  <Link
                    href="/book-ambulance"
                    aria-label={`Enquire or book ${service.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E53935] transition-colors hover:text-[#C62828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935] rounded"
                  >
                    <span>Enquire / Book</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
