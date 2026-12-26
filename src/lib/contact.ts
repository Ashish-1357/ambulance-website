import { BUSINESS_INFO } from "@/data/siteData";

/**
 * Strips all non-digit characters so phone numbers are safe for URIs like wa.me.
 */
export function normalizePhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Generates a valid, space-free tel: URI from centralized business info
 * (or an optional override string).
 */
export function getPhoneHref(
  phone: string = BUSINESS_INFO.phoneDisplay
): string {
  const trimmed = phone.trim();
  const digits = normalizePhoneNumber(trimmed);

  if (!digits) {
    return "tel:";
  }

  return trimmed.startsWith("+") ? `tel:+${digits}` : `tel:${digits}`;
}

/**
 * Builds a WhatsApp wa.me link using the normalized business WhatsApp number
 * and an optional pre-filled message.
 */
export function getWhatsAppUrl(message?: string): string {
  const digits = normalizePhoneNumber(BUSINESS_INFO.whatsappNumber);
  const baseUrl = `https://wa.me/${digits}`;

  if (!message) {
    return baseUrl;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
