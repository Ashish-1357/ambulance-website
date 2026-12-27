import { ExternalLink, FileText } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";

interface GoogleFormEmbedProps {
  title?: string;
}

export default function GoogleFormEmbed({
  title = `${BUSINESS_INFO.name} — Booking Enquiry Form`,
}: GoogleFormEmbedProps) {
  const formUrl = BUSINESS_INFO.googleFormEmbedUrl.trim();
  const directFormUrl = formUrl.replace(/([?&])embedded=true(&?)/, (_, p1, p2) =>
    p2 ? p1 : ""
  );

  if (!formUrl) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F5F7FA] p-8 text-center sm:p-10">
        <FileText
          className="mx-auto h-10 w-10 text-[#102A43]/50"
          aria-hidden="true"
        />
        <h3 className="mt-4 text-lg font-bold text-[#102A43]">
          Booking Enquiry Form Unavailable
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Please call our 24/7 booking desk directly at{" "}
          <strong className="text-[#102A43]">
            {BUSINESS_INFO.phoneDisplay}
          </strong>{" "}
          to submit your ambulance enquiry.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Mobile: open directly for smooth full-screen completion */}
      <div className="block rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 text-center sm:hidden">
        <FileText
          className="mx-auto h-9 w-9 text-[#102A43]"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-lg font-bold text-[#102A43]">
          Online Booking Enquiry Form
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Tap below to open our enquiry form in a full-screen mobile view.
        </p>
        <a
          href={directFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#102A43] px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#243B53] min-h-[52px]"
        >
          <span>Open Booking Form</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Tablet and Desktop */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:block">
        <iframe
          title={title}
          src={formUrl}
          className="block h-[760px] w-full border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
}
