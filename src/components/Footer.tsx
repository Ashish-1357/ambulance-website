import Link from "next/link";
import { Cross, MapPin, Phone, ExternalLink } from "lucide-react";
import { BUSINESS_INFO, LOCATION_PAGES } from "@/data/siteData";
import { getPhoneHref } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-[#102A43] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E53935] text-white">
                <Cross className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-lg font-bold text-white leading-tight">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-slate-400">
                  {BUSINESS_INFO.operatingHours}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Serving Kolkata since {BUSINESS_INFO.establishedYear} with 24/7
              trauma, ICU, ventilator, AC, and domestic ambulance booking
              assistance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/book-ambulance"
                  className="font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  Book Ambulance
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Location Guides */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Location Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LOCATION_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="transition-colors hover:text-white"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS_INFO.justdialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <span>
                    Justdial Profile ({BUSINESS_INFO.rating.value}/5)
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Address & Helpline */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Location &amp; Helpline
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E53935]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#16A34A]"
                  aria-hidden="true"
                />
                <a
                  href={getPhoneHref()}
                  className="font-semibold text-white hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>{BUSINESS_INFO.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
