import { MessageSquareQuote } from "lucide-react";
import { VERIFIED_REVIEWS } from "@/data/siteData";

export default function ReviewsSection() {
  if (VERIFIED_REVIEWS.length === 0) {
    return null;
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#16A34A]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#16A34A]">
            Patient &amp; Family Feedback
          </span>
          <h2
            id="reviews-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
          >
            Customer Testimonials
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified feedback from families and patients we have assisted in
            Kolkata.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VERIFIED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FA]/70 p-6"
            >
              <div>
                <MessageSquareQuote
                  className="h-8 w-8 text-[#102A43]/35"
                  aria-hidden="true"
                />
                <p className="mt-4 text-sm leading-relaxed text-slate-600 italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-bold text-[#102A43]">
                  {review.reviewerName}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {review.location} &bull; {review.serviceUsed}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
