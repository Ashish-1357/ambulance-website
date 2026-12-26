import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";

export default function FloatingWhatsAppButton() {
  const whatsappUrl = `https://wa.me/${
    BUSINESS_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name}, I need ambulance booking assistance.`
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for ambulance booking assistance"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#16A34A]/30 transition-all duration-200 hover:scale-105 hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] min-h-[48px]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
