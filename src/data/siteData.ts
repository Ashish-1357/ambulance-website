/*
 * INTERNAL TODO — UNVERIFIED BUSINESS INFORMATION (DO NOT DISPLAY PLACEHOLDERS PUBLICLY)
 * Confirm the following details with the business owner before launch:
 * 1. Verified phone helpline and WhatsApp number (current value is unverified).
 * 2. Official business email address (leave empty to hide email row publicly).
 * 3. Verified ambulance types & on-board facilities (e.g., BLS, oxygen, ICU, etc.).
 * 4. Official pricing / quotation policy and outstation terms.
 * 5. Verified Kolkata coverage localities / zones.
 * 6. Verified company history, years of operation, leadership note, and credentials.
 * 7. Genuine, permissioned customer testimonials / Google Business Profile review link.
 */

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://vishal-ambulance-website.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const BUSINESS_INFO = {
  name: "Vishal Ambulance Service Kolkata",
  shortName: "Vishal Ambulance",
  tagline: "24/7 Ambulance Service in Kolkata",
  address: {
    street: "Harish Mukherjee Road, Bhowanipore",
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700025",
    full: "Harish Mukherjee Road, Bhowanipore, Kolkata, West Bengal, 700025",
  },
  // Unverified contact details — confirm with the business owner before launch
  phoneDisplay: "+91 6299 553 329",
  phoneHref: "tel:+916299553329",
  whatsappNumber: "916299553329",
  whatsappDisplay: "+91 6299 553 329",
  email: "",
  operatingHours: "24 Hours / 7 Days a Week",
  googleMapsUrl: "https://maps.app.goo.gl/CDzu3nHymyV6EYBm8?g_st=aw",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Vishal%20Ambulance%20Service%20Kolkata%2C%20Harish%20Mukherjee%20Road%2C%20Bhowanipore%2C%20Kolkata%2C%20West%20Bengal%20700025&t=m&z=15&ie=UTF8&iwloc=B&output=embed",
  // Set your Google Form embed URL (ending in ?embedded=true) here or in NEXT_PUBLIC_GOOGLE_FORM_EMBED_URL
  googleFormEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_EMBED_URL ?? "https://docs.google.com/forms/d/e/1FAIpQLSc36ADeegGZNE21ypvYTmSdzp8Fl1mzhKIPy84z05xrdYAHxQ/viewform?embedded=true",
};

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Kolkata", href: "/ambulance-service-kolkata" },
  { label: "Bhowanipore", href: "/ambulance-service-bhowanipore" },
  { label: "Near SSKM", href: "/ambulance-near-sskm-hospital" },
  { label: "Contact", href: "/contact" },
];

export const LOCATION_PAGES = [
  {
    label: "Ambulance Service Kolkata",
    href: "/ambulance-service-kolkata",
  },
  {
    label: "Ambulance Service Bhowanipore",
    href: "/ambulance-service-bhowanipore",
  },
  {
    label: "Ambulance Near SSKM Hospital",
    href: "/ambulance-near-sskm-hospital",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "ambulance" | "hospital" | "calendar" | "mapPin";
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "emergency-dispatch",
    title: "Emergency Ambulance Dispatch",
    description:
      "Call our 24/7 booking desk to check immediate ambulance availability and coordinate pickup details in Kolkata.",
    iconName: "ambulance",
    tag: "24/7 Assistance",
  },
  {
    id: "hospital-transfer",
    title: "Hospital & Patient Transfer",
    description:
      "Enquire with our team regarding patient transfers between hospitals or home discharge transportation. Availability is confirmed directly by phone.",
    iconName: "hospital",
    tag: "Enquiry Based",
  },
  {
    id: "scheduled-transport",
    title: "Scheduled Medical Transport",
    description:
      "Submit an advance enquiry for planned hospital visits, check-ups, or appointments and confirm timing with our desk.",
    iconName: "calendar",
    tag: "Advance Booking",
  },
  {
    id: "outstation-service",
    title: "Outstation Ambulance Support",
    description:
      "Long-distance or inter-city ambulance requests can be discussed directly with our team to check current availability.",
    iconName: "mapPin",
    tag: "On Request",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "24/7 Booking Availability",
    description:
      "Round-the-clock phone and enquiry assistance whenever you or your family need transportation support.",
  },
  {
    title: "Bhowanipore Base Location",
    description:
      "Situated on Harish Mukherjee Road, Bhowanipore (700025) for convenient coordination across Kolkata.",
  },
  {
    title: "Direct Dispatch Communication",
    description:
      "Speak directly with our booking desk by phone or WhatsApp to share pickup landmarks and confirm availability.",
  },
  {
    title: "Transparent Enquiry Process",
    description:
      "Share your transport requirement upfront so our team can confirm vehicle availability and applicable details before dispatch.",
  },
];

export const SERVICE_AREAS = {
  primaryBase: "Harish Mukherjee Road, Bhowanipore (700025)",
  zones: [
    {
      zone: "Bhowanipore & Central-South",
      areas: ["Bhowanipore", "Hazra", "Kalighat", "Alipore", "Park Street"],
    },
    {
      zone: "South Kolkata",
      areas: ["Ballygunge", "Gariahat", "Tollygunge", "Jadavpur", "Behala"],
    },
    {
      zone: "Central, North & East",
      areas: ["Esplanade", "Sealdah", "Salt Lake", "New Town", "Howrah"],
    },
  ],
};

export interface ReviewItem {
  id: string;
  reviewerName: string;
  location: string;
  serviceUsed: string;
  quote: string;
}

// Populate only with genuine, owner-verified customer reviews.
export const VERIFIED_REVIEWS: ReviewItem[] = [];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How can I book an ambulance with Vishal Ambulance Service Kolkata?",
    answer:
      "You can request an ambulance immediately by clicking the Call Now button or by submitting the online booking enquiry form on our Book Ambulance page with your pickup location and contact number.",
  },
  {
    question: "Where is Vishal Ambulance Service Kolkata located?",
    answer:
      "We are located at Harish Mukherjee Road, Bhowanipore, Kolkata, West Bengal, 700025.",
  },
  {
    question: "Are your booking and enquiry services available 24/7?",
    answer:
      "Yes, our ambulance transportation and booking assistance is available 24 hours a day, 7 days a week.",
  },
  {
    question: "What are the charges or pricing for ambulance transport?",
    answer:
      "Charges depend on your transport requirement, pickup location, and destination. Please call our booking desk directly to request a quote before confirming.",
  },
  {
    question: "What types of ambulance facilities are available?",
    answer:
      "Available ambulance options and on-board facilities are confirmed directly by our booking desk when you call or submit an enquiry. Please mention any specific requirement upfront so we can advise on current availability.",
  },
];
