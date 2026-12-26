export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vishal-ambulance-website.vercel.app/";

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
  // Replace placeholders with verified business contact details before launch
  phoneDisplay: "+91 6299 553 329",
  phoneHref: "tel:+916299 553 329",
  whatsappNumber: "916299 553 329",
  whatsappDisplay: "+91 6299 553 329",
  email: "[email@placeholder.com]",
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
      "[Placeholder: Add details about urgent ambulance dispatch availability and coordination across Kolkata.]",
    iconName: "ambulance",
    tag: "24/7 Assistance",
  },
  {
    id: "hospital-transfer",
    title: "Hospital & Patient Transfer",
    description:
      "[Placeholder: Add details about inter-hospital transfers, discharge transport, and patient shifting support.]",
    iconName: "hospital",
    tag: "Citywide",
  },
  {
    id: "scheduled-transport",
    title: "Scheduled Medical Transport",
    description:
      "[Placeholder: Add details about advance bookings for planned hospital visits, check-ups, or appointments.]",
    iconName: "calendar",
    tag: "Advance Booking",
  },
  {
    id: "outstation-service",
    title: "Outstation Ambulance Support",
    description:
      "[Placeholder: Add details about long-distance or inter-city ambulance transportation from Kolkata.]",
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
      "[Placeholder: Add details about your call-handling process and direct coordination with families.]",
  },
  {
    title: "Transparent Enquiry Process",
    description:
      "[Placeholder: Add details about your booking confirmation and upfront communication standards.]",
  },
];

export const SERVICE_AREAS = {
  primaryBase: "Harish Mukherjee Road, Bhowanipore (700025)",
  zones: [
    {
      zone: "Bhowanipore & Central-South",
      areas: [
        "Bhowanipore",
        "Hazra",
        "Kalighat",
        "Alipore",
        "Park Street",
        "[Add Locality]",
      ],
    },
    {
      zone: "South Kolkata",
      areas: [
        "Ballygunge",
        "Gariahat",
        "Tollygunge",
        "Jadavpur",
        "Behala",
        "[Add Locality]",
      ],
    },
    {
      zone: "Central, North & East",
      areas: [
        "Esplanade",
        "Sealdah",
        "Salt Lake",
        "New Town",
        "Howrah",
        "[Add Locality]",
      ],
    },
  ],
};

export interface ReviewPlaceholder {
  id: string;
  reviewerName: string;
  location: string;
  serviceUsed: string;
  quote: string;
}

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: "review-1",
    reviewerName: "[Customer Name Placeholder]",
    location: "[Locality, Kolkata]",
    serviceUsed: "[Service Type Placeholder]",
    quote:
      "[Placeholder for verified customer testimonial. Replace with real patient or family feedback once collected.]",
  },
  {
    id: "review-2",
    reviewerName: "[Customer Name Placeholder]",
    location: "[Locality, Kolkata]",
    serviceUsed: "[Service Type Placeholder]",
    quote:
      "[Placeholder for verified customer testimonial. Replace with real patient or family feedback once collected.]",
  },
  {
    id: "review-3",
    reviewerName: "[Customer Name Placeholder]",
    location: "[Locality, Kolkata]",
    serviceUsed: "[Service Type Placeholder]",
    quote:
      "[Placeholder for verified customer testimonial. Replace with real patient or family feedback once collected.]",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How can I book an ambulance with Vishal Ambulance Service Kolkata?",
    answer:
      "You can request an ambulance immediately by clicking the Call Now button or by submitting the online booking enquiry form on this page with your pickup location and contact number.",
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
      "[Placeholder: Add your pricing structure or explain that charges depend on distance, vehicle requirement, and destination — invite callers to request a direct quote.]",
  },
  {
    question: "What types of ambulance facilities are available?",
    answer:
      "[Placeholder: List the verified ambulance types and on-board facilities you provide once confirmed by the business.]",
  },
];
