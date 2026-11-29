import { ArrowLeft, Droplets, Snowflake, TriangleAlert, Volume2, Zap } from "lucide-react";
import { ActionButton } from "./ui";

const SIGNS = [
  { icon: Snowflake, text: "ضعف التبريد أو تجمّد غير معتاد" },
  { icon: Volume2, text: "صوت أو اهتزاز غير طبيعي أثناء التشغيل" },
  { icon: Droplets, text: "تسريب مياه أو بلل حول الجهاز" },
  { icon: Zap, text: "ارتفاع ملحوظ في استهلاك الكهرباء" },
];

export function Pitch({ onRequest }: { onRequest: () => void }) {
  return (
    <section aria-labelledby="pitch-title" className="relative overflow-hidden bg-ivory py-16 sm:py-24">
      <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* الترويسة: العنوان يميناً والزر يساراً */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-4 flex items-center gap-3 text-[0.82rem] font-extrabold text-copper-dark">
              <span className="idx text-xl leading-none" aria-hidden="true">
                01
              </span>
              صيانة في وقتها
            </p>
            <h2
              id="pitch-title"
              className="display text-balance text-[1.75rem] text-deep sm:text-[2.3rem] lg:text-[2.8rem]"
            >
              لا تنتظر حتى يتحول العطل البسيط إلى <span className="text-copper-dark">تكلفة أكبر</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <ActionButton variant="dark" size="lg" onClick={onRequest} full className="lg:w-auto">
              اطلب خدمة الصيانة الآن
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </ActionButton>
          </div>
        </div>

        <div className="hairline mt-8" />

        {/* المتن: نص في عمودين + لوحة الأعراض */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="text-pretty text-[1.05rem] leading-9 text-charcoal-soft sm:columns-2 sm:gap-8 sm:text-lg">
              <p className="mb-5">
                تجاهل أعطال الأجهزة المنزلية قد يؤدي إلى تلف أجزاء إضافية وزيادة تكاليف الإصلاح.
              </p>
              <p className="mb-5">
                الفحص والصيانة في الوقت المناسب يساعدان على اكتشاف المشكلات مبكراً، والحفاظ على كفاءة الأجهزة، وتقليل
                احتمالية الخسائر الناتجة عن استمرار العطل.
              </p>
            </div>

            <blockquote className="mt-7 flex gap-4 border-s-4 border-copper bg-ivory-200/70 py-4 ps-5 pe-4">
              <span className="display shrink-0 text-3xl leading-none text-copper" aria-hidden="true">
                ”
              </span>
              <p className="text-pretty text-[1.05rem] leading-8 font-extrabold text-deep sm:text-lg">
                في مركز الشام، نساعدك على التعامل مع مشكلات أجهزتك بخبرة متخصصة واهتمام بالتفاصيل.
              </p>
            </blockquote>
          </div>

          <aside
            aria-label="أعراض تستدعي الفحص"
            className="relative overflow-hidden rounded-2xl bg-deep p-6 text-ivory lg:col-span-5"
          >
            <div className="bg-grid-copper pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-copper text-deep-950">
                  <TriangleAlert className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-extrabold">أعراض لا تتجاهلها</h3>
              </div>

              <ul className="mt-5">
                {SIGNS.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3.5 border-t border-ivory/15 py-3.5 first:border-t-0"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-copper-300" aria-hidden="true" />
                    <span className="text-[0.95rem] font-bold">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="dot-rule mt-1 text-copper-300" aria-hidden="true" />
              <p className="mt-3 text-[0.82rem] leading-6 text-ivory/60">
                معلومة عامة للتوعية. تحديد العطل الفعلي يتم بعد فحص الجهاز بواسطة فني مختص.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
