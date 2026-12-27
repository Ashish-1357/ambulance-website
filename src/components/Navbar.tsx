"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Cross, MapPin } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/siteData";
import EmergencyCallButton from "./EmergencyCallButton";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden sm:block bg-[#102A43] text-white text-xs py-1.5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-slate-200">
            <MapPin className="h-3.5 w-3.5 text-[#E53935]" aria-hidden="true" />
            <span>{BUSINESS_INFO.address.full}</span>
          </div>
          <div className="flex items-center gap-4 font-medium">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              {BUSINESS_INFO.operatingHours}
            </span>
            <span className="text-slate-300">|</span>
            <span>Helpline: {BUSINESS_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          aria-label={`${BUSINESS_INFO.name} - Home`}
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43] rounded-lg"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E53935] text-white shadow-sm">
            <Cross className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#102A43] leading-tight">
              {BUSINESS_INFO.shortName}
            </span>
            <span className="text-[11px] font-medium text-slate-500 leading-tight">
              {BUSINESS_INFO.shortSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors hover:text-[#E53935] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E53935] rounded ${
                    isActive ? "text-[#E53935]" : "text-[#102A43]/80"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book-ambulance"
            className="inline-flex items-center justify-center rounded-xl border border-[#102A43]/20 px-4 py-2.5 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102A43] min-h-[40px]"
          >
            Book Online
          </Link>
          <EmergencyCallButton size="sm" />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg p-2.5 text-[#102A43] hover:bg-[#F5F7FA] lg:hidden focus-visible:outline-2 focus-visible:outline-[#102A43] min-h-[44px] min-w-[44px]"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium hover:bg-[#F5F7FA] hover:text-[#E53935] ${
                      isActive
                        ? "bg-[#F5F7FA] text-[#E53935]"
                        : "text-[#102A43]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
            <EmergencyCallButton label="Call Now" size="md" className="w-full" />
            <Link
              href="/book-ambulance"
              onClick={handleNavClick}
              className="inline-flex w-full items-center justify-center rounded-xl border border-[#102A43] px-5 py-3 text-base font-semibold text-[#102A43] hover:bg-[#F5F7FA] min-h-[44px]"
            >
              Book an Ambulance
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
