import { Navigation, ExternalLink, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

interface LocationMapCardProps {
  heading?: string;
  subtitle?: string;
}

export default function LocationMapCard({
  heading = "Verified Google Maps Location",
  subtitle = BUSINESS_INFO.address.full,
}: LocationMapCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-[#102A43] sm:text-xl">
            {heading}
          </h2>
          <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#E53935]"
              aria-hidden="true"
            />
            <span>{subtitle}</span>
          </p>
        </div>

        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#243B53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43] sm:w-auto min-h-[44px]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>

      {/* Responsive map container tuned for both mobile touchscreens and desktop */}
      <div className="relative w-full h-[350px] sm:h-[440px] lg:h-[520px] overflow-hidden bg-slate-100">
  <iframe
    title="Vishal Ambulance Service Kolkata - Google Maps Location"
    src={BUSINESS_INFO.googleMapsEmbedUrl}
    className="absolute inset-0 block h-full w-full border-0"
    style={{
      width: "100%",
      height: "100%",
      pointerEvents: "auto",
    }}
    loading="eager"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  />
</div>

      {/* Mobile-friendly native app fallback bar */}
      <div className="flex flex-col items-start justify-between gap-2 border-t border-slate-200 bg-[#F5F7FA] px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center">
        <span>
          Use two fingers to pan/zoom on mobile, or open directly in the Google
          Maps app.
        </span>
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#E53935] hover:underline"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
