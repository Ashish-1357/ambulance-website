import { CheckCircle2 } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteData";

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="scroll-mt-24 bg-[#102A43] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Why Choose Us
          </span>
          <h2
            id="why-us-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Focused on Clear, Responsive Booking Support
          </h2>
          <p className="mt-4 text-base text-slate-300">
            When every minute matters, reaching a helpful booking desk should be
            simple and direct.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors duration-200 hover:bg-white/10"
            >
              <CheckCircle2
                className="h-7 w-7 text-[#16A34A]"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
