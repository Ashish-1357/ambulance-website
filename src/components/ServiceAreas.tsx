import { MapPin, Navigation } from "lucide-react";
import { SERVICE_AREAS } from "@/data/siteData";

export default function ServiceAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="scroll-mt-24 bg-[#F5F7FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#102A43]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#102A43]">
              Service Coverage
            </span>
            <h2
              id="areas-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
            >
              Serving Bhowanipore &amp; Across Kolkata
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Primary dispatch base at{" "}
              <strong className="text-[#102A43]">
                {SERVICE_AREAS.primaryBase}
              </strong>
              . Please call our desk to confirm ambulance availability for your
              specific pickup and destination locality.
            </p>
          </div>

          <a
            href="#booking"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243B53] min-h-[44px]"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Check Availability for Your Area</span>
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICE_AREAS.zones.map((group) => (
            <div
              key={group.zone}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <MapPin
                  className="h-5 w-5 text-[#E53935]"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold text-[#102A43]">
                  {group.zone}
                </h3>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.areas.map((area, index) => (
                  <li
                    key={`${group.zone}-${index}`}
                    className="rounded-lg bg-[#F5F7FA] px-3 py-1.5 text-sm font-medium text-[#102A43] border border-slate-200/70"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
