import { ExternalLink, MessageSquareQuote, Star } from "lucide-react";
import { BUSINESS_INFO, CUSTOMER_REVIEWS } from "@/data/siteData";

export default function ReviewsSection() {
  if (CUSTOMER_REVIEWS.length === 0) {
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
            {BUSINESS_INFO.rating.source} Reviews
          </span>
          <h2
            id="reviews-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl"
          >
            What Families Say About Us
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Original customer reviews published on our{" "}
            {BUSINESS_INFO.rating.source} profile.
          </p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-[#F5F7FA] px-5 py-3">
            <div
              className="flex items-center gap-0.5"
              aria-label={`${BUSINESS_INFO.rating.value} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm font-bold text-[#102A43]">
              {BUSINESS_INFO.rating.value} / 5
            </span>
            <span className="text-sm text-slate-600">
              based on {BUSINESS_INFO.rating.count} ratings on{" "}
              {BUSINESS_INFO.rating.source}
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F5F7FA]/70 p-6 transition-shadow hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`h-4 w-4 ${
                          index < review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-300"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <MessageSquareQuote
                    className="h-6 w-6 text-[#102A43]/25"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.quote}&rdquo;
                </p>

                {review.tags && review.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {review.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-bold text-[#102A43]">
                  {review.reviewerName}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {review.source} &bull; {review.date}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={BUSINESS_INFO.justdialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#102A43]/25 bg-white px-6 py-3 text-sm font-semibold text-[#102A43] transition-colors hover:bg-[#102A43] hover:text-white min-h-[44px]"
          >
            <span>
              View all {BUSINESS_INFO.rating.count} ratings on{" "}
              {BUSINESS_INFO.rating.source}
            </span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
