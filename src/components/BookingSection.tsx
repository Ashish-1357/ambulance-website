import {
  AlertTriangle,
  MessageCircle,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import { getWhatsAppUrl } from "@/lib/contact";
import EmergencyCallButton from "./EmergencyCallButton";
import GoogleFormEmbed from "./GoogleFormEmbed";

export default function BookingSection() {
  const whatsappUrl = getWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about booking an ambulance.`
  );

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Guidance & Emergency Notice */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-[#E53935]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#E53935]">
                Book an Ambulance
              </span>
              <h2
                id="booking-heading"
                className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
              >
                Ambulance Booking Enquiry
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Submit your non-urgent or scheduled ambulance enquiry using the
                form. Our team reviews enquiries and follows up directly to
                confirm availability.
              </p>
            </div>

            {/* Important Emergency Notice */}
            <div
              role="alert"
              className="rounded-2xl border-2 border-[#E53935]/30 bg-[#E53935]/5 p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#E53935]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#C62828]">
                    Important Emergency Notice
                  </h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#102A43]">
                    For immediate ambulance assistance, please call our 24/7
                    helpline ({BUSINESS_INFO.phoneDisplay}). Do not wait for an
                    online form response.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <EmergencyCallButton
                  label="Call Now for Immediate Assistance"
                  size="md"
                  pulse
                  className="w-full"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] min-h-[44px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Short Booking Instructions */}
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#102A43]">
                <ClipboardList
                  className="h-4 w-4 text-[#E53935]"
                  aria-hidden="true"
                />
                <span>Booking Instructions</span>
              </div>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-slate-600">
                <li>
                  Enter your full name and an active mobile number for direct
                  coordination.
                </li>
                <li>
                  Provide the exact pickup landmark in Kolkata and your
                  destination hospital or address.
                </li>
                <li>
                  Specify your preferred date and time, or call us directly for
                  urgent dispatch.
                </li>
              </ol>
            </div>

            {/* Privacy Notice */}
            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-500">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                aria-hidden="true"
              />
              <p>
                <strong className="text-[#102A43]">Privacy Notice:</strong>{" "}
                Information submitted through this enquiry form is used solely
                to coordinate your ambulance booking request and communicate
                with you regarding availability.
              </p>
            </div>
          </div>

          {/* Right Embedded Google Form */}
          <div className="lg:col-span-7">
            <GoogleFormEmbed />
          </div>
        </div>
      </div>
    </section>
  );
}
