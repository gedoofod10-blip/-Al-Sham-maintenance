import { FEATURES, SERVICES, YEARS_EXPERIENCE } from "../config/site";
import { SectionHeading } from "./ui";

/** أرقام مدعومة ببيانات حقيقية فقط */
const STATS = [
  { value: `+${YEARS_EXPERIENCE}`, label: "عاماً من الخبرة المنشورة" },
  { value: String(SERVICES.length).padStart(2, "0"), label: "أقسام خدمة متخصصة" },
  { value: "07", label: "أيام عمل أسبوعياً" },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative overflow-hidden bg-deep py-16 text-ivory sm:py-24">
      <div className="bg-grid-copper pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="absolute -end-32 top-0 h-72 w-72 rounded-full bg-copper/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          tone="dark"
          index="03"
          eyebrow="المزايا"
          title={<span id="why-title">لماذا يختار العملاء مركز الشام؟</span>}
          subtitle="ست أسباب واضحة، كلٌّ منها مبنيّ على ما يقدّمه المركز فعلاً — لا وعود عامة."
        />

        {/* شريط الأرقام */}
        <dl className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-ivory/15 sm:mt-14 sm:grid-cols-3">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={[
                "flex items-baseline justify-center gap-3 px-6 py-6 text-center",
                "bg-ivory/[0.05]",
                i > 0 ? "border-t border-ivory/15 sm:border-t-0 sm:border-s sm:border-ivory/15" : "",
              ].join(" ")}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="tnum text-4xl leading-none font-black text-copper-300 sm:text-5xl" dir="ltr">
                  {s.value}
                </span>
                <span className="mt-2 block text-[0.85rem] font-bold text-ivory/70" aria-hidden="true">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* قائمة المزايا */}
        <ol className="mt-10 grid gap-x-12 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li key={f.title} className="border-t border-ivory/15 py-6">
              <div className="flex items-start gap-4">
                <span className="idx shrink-0 text-xl leading-none" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.05rem] leading-snug font-extrabold">{f.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-7 text-ivory/65">{f.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
