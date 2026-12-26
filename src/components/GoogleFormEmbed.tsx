import { FileText } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";

interface GoogleFormEmbedProps {
  title?: string;
}

export default function GoogleFormEmbed({
  title = "Vishal Ambulance Service Kolkata — Booking Enquiry Form",
}: GoogleFormEmbedProps) {
  const formUrl = BUSINESS_INFO.googleFormEmbedUrl.trim();

  if (!formUrl) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F5F7FA] p-8 text-center sm:p-10">
        <FileText
          className="mx-auto h-10 w-10 text-[#102A43]/50"
          aria-hidden="true"
        />
        <h3 className="mt-4 text-lg font-bold text-[#102A43]">
          Google Form Embed Placeholder
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Add your actual Google Form embed URL (ending with{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#102A43] border border-slate-200">
            ?embedded=true
          </code>
          ) to{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#102A43] border border-slate-200">
            googleFormEmbedUrl
          </code>{" "}
          in{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#102A43] border border-slate-200">
            src/data/siteData.ts
          </code>{" "}
          or set{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#102A43] border border-slate-200">
            NEXT_PUBLIC_GOOGLE_FORM_EMBED_URL
          </code>
          .
        </p>
      </div>
    );
  }

  // return (
  //   <div className=" overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
  //     <div className="w-full h-[640px] sm:h-[760px]">
  //       <iframe
  //         title={title}
  //         src={formUrl}
  //         width="100%"
  //         height="100%"
  //         className="block min-w-[600px] h-full border-0"
  //         loading="lazy"
  //       >
  //         Loading…
  //       </iframe>
  //     </div>
  //   </div>
  // );

  return (
  <div className="w-full">

    {/* Mobile */}
    <div className="block sm:hidden">
      <a
        href={formUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-xl bg-blue-600 px-6 py-4 text-center text-white"
      >
        Open Booking Form
      </a>
    </div>

    {/* Tablet and Desktop */}
    <div className="hidden sm:block overflow-hidden rounded-2xl border">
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
