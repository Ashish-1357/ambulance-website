import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import { getPhoneHref } from "@/lib/contact";

interface EmergencyCallButtonProps {
  label?: string;
  size?: "sm" | "md" | "lg";
  pulse?: boolean;
  className?: string;
}

export default function EmergencyCallButton({
  label = "Call Now",
  size = "md",
  pulse = false,
  className = "",
}: EmergencyCallButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-2 min-h-[40px]",
    md: "px-5 py-3 text-sm sm:text-base gap-2.5 min-h-[44px]",
    lg: "px-7 py-4 text-base font-semibold gap-2.5 min-h-[52px]",
  }[size];

  return (
    <a
      href={getPhoneHref()}
      aria-label={`${label} - ${BUSINESS_INFO.phoneDisplay}`}
      className={`inline-flex items-center justify-center rounded-xl bg-[#E53935] text-white font-semibold shadow-md shadow-[#E53935]/20 transition-all duration-200 hover:bg-[#C62828] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E53935] active:translate-y-0 ${
        pulse ? "animate-emergency-pulse" : ""
      } ${sizeClasses} ${className}`}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
