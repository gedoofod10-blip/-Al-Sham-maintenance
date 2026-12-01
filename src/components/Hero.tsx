import { ArrowDown, Award, MapPin, Phone } from "lucide-react";
import {
  BUSINESS_PHONE,
  BUSINESS_PHONE2,
  HERO_IMAGE,
  PHONE2_URL,
  PHONE_URL,
  SERVICES,
  YEARS_EXPERIENCE,
} from "../config/site";
import { BOOK_WA_TEXT, waLink } from "../lib/contact";
import { WhatsAppIcon } from "./BrandIcons";
import { LinkButton, OpenStatusPill } from "./ui";

const SPECS = [
  { value: `+${YEARS_EXPERIENCE}`, label: "سنة خبرة" },
  { value: String(SERVICES.length).padStart(2, "0"), label: "أقسام خدمة" },
  { value: "07", label: "أيام عمل" },
  { value: "01", label: "موقع بالقاهرة الجديدة" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-deep-950 text-ivory">
      <div className="bg-grid-copper pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-2">
        {/* الصورة — على اليسار في سطح المكتب، وأول شيء على الهاتف */}
        <div className="relative order-1 min-h-[240px] overflow-hidden sm:min-h-[300px] lg:order-2 lg:min-h-[640px]">
          <img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fetchPriority="high"
            decoding="async"
            width={1600}
            height={686}
            className="h-full w-full -scale-x-100 object-cover object-right"
          />
          <div
            className="absolute inset-0 bg-linear-to-t from-deep-950 via-deep-950/25 to-transparent lg:bg-linear-to-l lg:from-deep-950 lg:via-deep-950/10 lg:to-transparent"
            aria-hidden="true"
          />
          {/* شريط تعريف الصورة */}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 bg-deep-950/75 px-4 py-2.5 backdrop-blur-sm">
            <span className="h-2 w-2 shrink-0 bg-copper" aria-hidden="true" />
            <p className="truncate text-[0.75rem] font-bold text-copper-300 sm:text-[0.8rem]">
              فحص وصيانة منزلية — القاهرة الجديدة
            </p>
          </div>
        </div>

        {/* النص */}
        <div className="relative order-2 flex flex-col justify-center px-5 py-12 sm:px-6 sm:py-16 lg:order-1 lg:py-20 lg:ps-6 lg:pe-14">
          <div className="max-w-xl animate-rise">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-copper/45 bg-copper/10 px-3.5 py-1.5 text-[0.8rem] font-extrabold text-copper-300">
                <Award className="h-4 w-4" aria-hidden="true" />
                أكثر من {YEARS_EXPERIENCE} عاماً في صيانة وتجديد الأجهزة المنزلية
              </span>
              <OpenStatusPill className="hidden sm:inline-flex" />
            </div>

            <h1 className="display mt-6 text-balance text-[2.2rem] leading-[1.25] sm:text-[2.9rem] lg:text-[3.4rem]">
              خبرة في الصيانة..{" "}
              <span className="bg-linear-to-l from-copper-300 to-copper bg-clip-text text-transparent">
                وراحة تدوم في بيتك
              </span>
            </h1>

            <div className="mt-5 border-s-2 border-copper ps-5">
              <p className="text-[1.05rem] leading-7 font-extrabold text-copper-300 sm:text-[1.12rem]">
                منطقة التغطية الأساسية: القاهرة الجديدة
              </p>
              <p className="mt-1 mb-4 text-[0.88rem] leading-7 text-ivory/60">
                التجمع الأول · التجمع الخامس · التجمع الثالث · الرحاب · مدينتي · الشروق
              </p>
              <p className="text-pretty text-[1.02rem] leading-8 text-ivory/85 sm:text-lg">
                منذ أكثر من 20 عاماً في مجال صيانة وتجديد الأجهزة المنزلية، يقدم مركز الشام خدمات متخصصة للتعامل مع
                أعطال الأجهزة والحفاظ على كفاءتها.
              </p>
              <p className="mt-3 text-pretty text-[1rem] leading-8 text-ivory/65 sm:text-[1.05rem]">
                نساعدك في الوصول إلى خدمة الصيانة المناسبة لجهازك، مع سهولة التواصل وطلب الخدمة.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <LinkButton
                variant="whatsapp"
                size="lg"
                href={waLink(BOOK_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2"
              >
                <WhatsAppIcon className="h-6 w-6" />
                احجز صيانة عبر واتساب
              </LinkButton>

              <a
                href={PHONE_URL}
                className="group flex min-h-16 items-center gap-3 rounded-xl border border-copper/60 px-4 text-ivory transition-all hover:border-copper-light hover:bg-copper/15 active:scale-[0.98]"
                aria-label={`اتصل بنا على ${BUSINESS_PHONE}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-copper text-deep-950 transition-transform group-hover:-rotate-12">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.78rem] font-bold text-ivory/60">الرقم الأساسي</span>
                  <span dir="ltr" className="tnum text-start text-[0.95rem] font-extrabold text-copper-300">
                    {BUSINESS_PHONE}
                  </span>
                </span>
              </a>

              <a
                href={PHONE2_URL}
                className="group flex min-h-16 items-center gap-3 rounded-xl border border-ivory/25 px-4 text-ivory transition-all hover:border-copper-light hover:bg-copper/15 active:scale-[0.98]"
                aria-label={`اتصل بنا على ${BUSINESS_PHONE2}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ivory/10 text-copper-300 transition-transform group-hover:-rotate-12">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.78rem] font-bold text-ivory/60">رقم اتصال إضافي</span>
                  <span dir="ltr" className="tnum text-start text-[0.95rem] font-extrabold text-ivory">
                    {BUSINESS_PHONE2}
                  </span>
                </span>
              </a>

              <LinkButton variant="outlineDark" size="lg" href="#services" className="min-h-16 sm:col-span-2">
                اكتشف خدماتنا
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              </LinkButton>
            </div>

            {/* شريط البيانات */}
            <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ivory/15 bg-ivory/10 sm:grid-cols-4">
              {SPECS.map((s) => (
                <div key={s.label} className="bg-deep-950/85 px-3 py-3.5 text-center backdrop-blur">
                  <dd className="tnum text-xl leading-none font-extrabold text-copper-300" dir="ltr">
                    {s.value}
                  </dd>
                  <dt className="mt-1.5 text-[0.72rem] leading-4 font-bold text-ivory/65">{s.label}</dt>
                </div>
              ))}
            </dl>

            <p className="mt-5 flex items-center gap-2 text-[0.85rem] font-bold text-ivory/60 sm:hidden">
              <MapPin className="h-4 w-4 text-copper" aria-hidden="true" />
              التجمع الأول، القاهرة الجديدة
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
