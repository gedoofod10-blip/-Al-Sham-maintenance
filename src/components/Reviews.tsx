import { ExternalLink, MapPin, Quote, ShieldCheck } from "lucide-react";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "../config/site";
import { LinkButton, SectionHeading } from "./ui";

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          index="08"
          eyebrow="آراء العملاء"
          title={<span id="reviews-title">ماذا يقول من جرّب خدماتنا؟</span>}
          subtitle="نعرض فقط ما نشر علناً ويمكن الرجوع إلى مصدره — بلا أسماء أو تقييمات مُختلقة."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure
              key={r.id}
              className="flex flex-col rounded-2xl border border-deep/12 bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(24,60,50,0.5)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <Quote className="h-8 w-8 text-copper/60" aria-hidden="true" />
                <span className="tnum idx text-lg leading-none" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <blockquote className="mt-3 text-pretty text-[1rem] leading-8 text-charcoal-soft">
                «{r.text}
                {r.isExcerpt ? "…" : ""}»
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-deep/12 pt-4 text-sm">
                <span className="font-extrabold text-deep">{r.author ?? "عميل — الاسم غير معلن في المصدر"}</span>
                <a
                  href={r.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-deep-50 px-3 py-1.5 font-bold text-deep transition-colors hover:bg-deep hover:text-ivory"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  المصدر: {r.source}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ))}

          {/* بطاقة الانتقال إلى Google Maps */}
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-copper/50 bg-ivory-200/50 p-7 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-deep text-copper-300">
              <MapPin className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="display mt-4 text-xl text-deep">اقرأ المزيد من التقييمات</h3>
            <p className="mt-2 text-[0.95rem] leading-7 text-charcoal-mute">
              أحدث آراء العملاء متاحة على صفحة المركز في Google Maps.
            </p>
            <LinkButton
              variant="dark"
              size="md"
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5"
            >
              التقييمات على Google Maps
              <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
