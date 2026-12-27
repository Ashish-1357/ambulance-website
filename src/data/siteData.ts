/*
 * Business profile details synced from the official Justdial listing:
 * https://www.justdial.com/Kolkata/Vishal-Kumar-Ambulance-Service-Near-Pg-Hospital-Bhawanipur/033PXX33-XX33-261210114633-V4X7_BZDET
 *
 * Pre-launch owner reminders:
 * 1. Confirm whether +91 84602 14521 is a direct line or Justdial forwarding number, and verify WhatsApp works on it.
 * 2. Add an official business email address below if you want email contact displayed publicly.
 * 3. Confirm vehicle/equipment availability notes and pricing policy before running paid ads.
 */

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://vishal-ambulance-website.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const BUSINESS_INFO = {
  name: "Vishal Kumar Ambulance Service",
  shortName: "Vishal Kumar",
  shortSubtitle: "Ambulance Service",
  tagline: "24/7 Ambulance Service in Kolkata",
  establishedYear: 2018,
  address: {
    street: "PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur",
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700025",
    full: "PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur, Kolkata, West Bengal 700025",
  },
  geo: {
    latitude: 22.5373777,
    longitude: 88.3450516,
  },
  phoneDisplay: "+91 84602 14521",
  phoneHref: "tel:+918460214521",
  whatsappNumber: "918460214521",
  whatsappDisplay: "+91 84602 14521",
  email: "",
  operatingHours: "Open 24 Hours / 7 Days a Week",
  googleMapsUrl: "https://maps.app.goo.gl/CDzu3nHymyV6EYBm8?g_st=aw",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Vishal%20Kumar%20Ambulance%20Service%2C%20Harish%20Mukherjee%20Road%2C%20Bhawanipur%2C%20Kolkata%2C%20West%20Bengal%20700025&t=m&z=15&ie=UTF8&iwloc=B&output=embed",
  justdialUrl:
    "https://www.justdial.com/Kolkata/Vishal-Kumar-Ambulance-Service-Near-Pg-Hospital-Bhawanipur/033PXX33-XX33-261210114633-V4X7_BZDET",
  rating: {
    value: 4.9,
    count: 11,
    source: "Justdial",
  },
  // Set your Google Form embed URL (ending in ?embedded=true) here or in NEXT_PUBLIC_GOOGLE_FORM_EMBED_URL
  googleFormEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_EMBED_URL ??
    "https://docs.google.com/forms/d/e/1FAIpQLSc36ADeegGZNE21ypvYTmSdzp8Fl1mzhKIPy84z05xrdYAHxQ/viewform?embedded=true",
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
  iconName:
    | "ambulance"
    | "heartPulse"
    | "wind"
    | "snowflake"
    | "calendar"
    | "mapPin";
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "trauma-emergency",
    title: "Trauma & Emergency Ambulance",
    description:
      "Round-the-clock emergency and trauma ambulance dispatch near PG Hospital (SSKM), Bhawanipur, and across Kolkata. Call to confirm immediate availability.",
    iconName: "ambulance",
    tag: "24/7 Assistance",
  },
  {
    id: "icu-ambulance",
    title: "ICU Ambulance Service",
    description:
      "24-hour ICU ambulance transportation enquiries for critical care patient transfers. Mention your exact clinical requirements when calling our desk.",
    iconName: "heartPulse",
    tag: "24 Hours ICU",
  },
  {
    id: "ventilator-ambulance",
    title: "Ventilator Ambulance Service",
    description:
      "Ventilator-equipped ambulance requests for inter-hospital shifting and critical transfers. Vehicle and equipment availability is confirmed directly by phone.",
    iconName: "wind",
    tag: "On Request",
  },
  {
    id: "ac-ambulance",
    title: "AC Ambulance & Transfers",
    description:
      "Air-conditioned ambulance transportation for hospital admissions, discharges, and comfortable patient shifting across Kolkata.",
    iconName: "snowflake",
    tag: "Citywide",
  },
  {
    id: "domestic-outstation",
    title: "Domestic & Outstation Service",
    description:
      "Long-distance, domestic, and inter-city ambulance requests from Kolkata. Call or message our team with the pickup and destination to get a quote.",
    iconName: "mapPin",
    tag: "Domestic",
  },
  {
    id: "scheduled-online-booking",
    title: "Online & Scheduled Booking",
    description:
      "Submit an online ambulance booking enquiry for planned hospital visits, check-ups, or scheduled discharges and confirm timing with our desk.",
    iconName: "calendar",
    tag: "Advance Booking",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Serving Since 2018",
    description:
      "Over 8 years of ambulance transportation experience assisting patients and families across Kolkata (rated 4.9/5 on Justdial).",
  },
  {
    title: "24/7 Booking Availability",
    description:
      "Open 24 hours a day, 7 days a week for urgent dispatch, trauma transfers, ICU enquiries, and scheduled bookings.",
  },
  {
    title: "Near PG Hospital (SSKM)",
    description:
      "Located at PG More, Harish Mukherjee Road, Bhawanipur (700025) for convenient coordination across South and Central Kolkata.",
  },
  {
    title: "Direct & Prompt Coordination",
    description:
      "Speak directly with our booking desk by phone or WhatsApp to share pickup landmarks, check availability, and request a quote upfront.",
  },
];

export const SERVICE_AREAS = {
  primaryBase: "PG More, Near PG Hospital, Harish Mukherjee Road, Bhawanipur (700025)",
  zones: [
    {
      zone: "Bhowanipore & Central-South",
      areas: ["Bhawanipur", "PG Hospital / SSKM", "Hazra", "Kalighat", "Alipore", "Park Street"],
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
  rating: number;
  date: string;
  source: "Justdial";
  tags?: string[];
  quote: string;
}

// Original written customer reviews sourced verbatim from the official Justdial profile.
export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: "jd-rupanjana-chakraborty",
    reviewerName: "Rupanjana Chakraborty",
    rating: 5,
    date: "21 Dec 2026",
    source: "Justdial",
    tags: ["Decent coverage"],
    quote:
      "My experience with Vishal Kumar Ambulance Service was commendable. Their coverage area is extensive, ensuring prompt response times across various locations. The staff was professional and attentive, providing a smooth ride during a critical time. Overall, their reliable service and decent coverage made a stressful situation much more manageable. Highly recommend!",
  },
  {
    id: "jd-bikash-kumar",
    reviewerName: "Bikash Kumar",
    rating: 5,
    date: "20 Dec 2026",
    source: "Justdial",
    tags: ["Great customer service"],
    quote:
      "I recently had the opportunity to use Vishal Kumar Ambulance Service, and I must say, their customer service is truly exceptional. From the moment I called, the staff was incredibly responsive and compassionate. The ambulance arrived promptly, and the paramedics were professional and attentive throughout the journey. Their commitment to patient care is commendable. Highly recommend!",
  },
  {
    id: "jd-rina-kumari",
    reviewerName: "Rina Kumari",
    rating: 5,
    date: "19 Dec 2026",
    source: "Justdial",
    tags: ["Easy booking", "Reasonably priced", "Safe practices"],
    quote:
      "I had an excellent experience with Vishal Kumar Ambulance Service. Booking was easy, and the prices are reasonable. The customer service team was friendly and helpful, which made me feel at ease. I had a short wait time, and they cover a good area. I appreciated their safe practices, too! Plus, there are subsidies available for those who need them. Highly recommend!",
  },
  {
    id: "jd-sandeep-sah",
    reviewerName: "Sandeep Sah",
    rating: 5,
    date: "19 Dec 2026",
    source: "Justdial",
    tags: ["Attentive staff", "Prompt response", "Easy booking"],
    quote:
      "I had a great experience with Vishal Kumar Ambulance Service! The staff was very attentive and caring. They responded promptly when I called for help. Booking the ambulance was easy and quick. The service was efficient, and I felt safe during my ride. I highly recommend this ambulance service to everyone! Thank you, Vishal Kumar Ambulance Service!",
  },
  {
    id: "jd-binita-paswan",
    reviewerName: "Binita Paswan",
    rating: 5,
    date: "14 Dec 2026",
    source: "Justdial",
    tags: ["Well-sanitised", "Good facilities", "Reasonably priced"],
    quote:
      "I had a good experience with Vishal Kumar Ambulance Service. They have great customer service, which helped me a lot. The service was efficient and quick. They also have decent coverage, so I could get help where I needed it. The prices are reasonable, and the facilities are good. Everything was well-sanitised, which made me feel safe. Overall, I am happy with their service!",
  },
  {
    id: "jd-ranjan-kumar-singh",
    reviewerName: "Ranjan Kumar Singh",
    rating: 5,
    date: "21 Dec 2026",
    source: "Justdial",
    quote:
      "Other ambulance services in Bhawanipur were slow and made me anxious. Vishal Kumar Ambulance Service is better than all of them. They responded quickly, worked with care, and made the journey smooth. Actually, only this one gives proper care without any tension. Simply the best in the place.",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "How can I book an ambulance with Vishal Kumar Ambulance Service?",
    answer:
      "You can request an ambulance immediately by calling +91 84602 14521, messaging us on WhatsApp, or submitting the online booking enquiry form on our Book Ambulance page with your pickup location and contact number.",
  },
  {
    question: "Where is Vishal Kumar Ambulance Service located?",
    answer:
      "We are located at PG More, Near PG Hospital (SSKM), Harish Mukherjee Road, Bhawanipur (Bhowanipore), Kolkata, West Bengal 700025.",
  },
  {
    question: "Are your booking and enquiry services available 24/7?",
    answer:
      "Yes, we operate 24 hours a day, 7 days a week, including nights and weekends.",
  },
  {
    question: "What are the charges or pricing for ambulance transport?",
    answer:
      "Charges depend on the ambulance type, patient requirement, pickup location, and destination. Please call our booking desk directly to request a clear quote before confirming.",
  },
  {
    question: "What types of ambulance facilities are available?",
    answer:
      "We are listed for Trauma, ICU, Ventilator, AC, Domestic, and 24-hour ambulance services. Please mention any specific patient or equipment requirement when calling so our booking desk can confirm current availability before dispatch.",
  },
];
