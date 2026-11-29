import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  PHONE_URL,
} from "../config/site";
import { LinkButton, OpenStatusPill, SectionHeading } from "./ui";

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="relative overflow-hidden bg-deep py-16 text-ivory sm:py-24">
      <div className="bg-grid-copper pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          tone="dark"
          index="07"
          eyebrow="الموقع"
          title={<span id="location-title">زورنا في مركز الشام للصيانة</span>}
          subtitle="التجمع الأول — المجاورة الثامنة، القاهرة الجديدة. الموقع محدّد على خرائط Google وزر الاتجاهات جاهز."
        />

        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          {/* ملف البيانات */}
          <div className="rounded-2xl border border-ivory/15 bg-ivory/[0.04]">
            <div className="flex items-center gap-3 border-b border-ivory/15 px-5 py-4 sm:px-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-copper text-deep-950">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-[1.05rem] font-extrabold">بيانات المركز</h3>
              <span className="tnum ms-auto rounded-md border border-ivory/25 px-2 py-1 text-[0.7rem] font-extrabold text-ivory/60">
                LOC / 01
              </span>
            </div>

            <dl className="px-5 sm:px-6">
              <div className="border-b border-ivory/15 py-4">
                <dt className="text-[0.78rem] font-extrabold text-copper-300">العنوان</dt>
                <dd className="mt-1.5 text-pretty text-[0.98rem] leading-8 text-ivory/85">{BUSINESS_ADDRESS}</dd>
              </div>

              <div className="border-b border-ivory/15 py-4">
                <dt className="text-[0.78rem] font-extrabold text-copper-300">مواعيد العمل</dt>
                <dd className="mt-2">
                  <table className="w-full text-[0.95rem]">
                    <tbody>
                      {BUSINESS_HOURS.display.map((h) => (
                        <tr key={h.label} className="align-baseline">
                          <th scope="row" className="py-1.5 pe-4 text-start font-extrabold text-ivory">
                            {h.label}
                          </th>
                          <td className="tnum py-1.5 text-end text-copper-300">{h.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <OpenStatusPill className="mt-3" />
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[0.78rem] font-extrabold text-copper-300">التواصل</dt>
                <dd className="mt-1.5">
                  <a href={PHONE_URL} dir="ltr" className="tnum text-xl font-extrabold text-ivory hover:text-copper-300">
                    {BUSINESS_PHONE}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="grid gap-2.5 border-t border-ivory/15 p-5 sm:grid-cols-2 sm:p-6">
              <LinkButton variant="copper" size="md" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
                افتح الموقع على Google Maps
              </LinkButton>
              <LinkButton
                variant="outlineDark"
                size="md"
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
                احصل على الاتجاهات
              </LinkButton>
              <LinkButton variant="call" size="md" href={PHONE_URL} className="sm:col-span-2">
                <Phone className="h-4.5 w-4.5 text-copper-300" aria-hidden="true" />
                اتصل الآن
                <span dir="ltr" className="tnum text-copper-300">
                  {BUSINESS_PHONE}
                </span>
              </LinkButton>
            </div>
          </div>

          {/* الخريطة */}
          <div className="overflow-hidden rounded-2xl border border-ivory/15 bg-deep-900">
            <div className="flex items-center gap-3 border-b border-ivory/15 px-5 py-4">
              <Clock className="h-4.5 w-4.5 text-copper-300" aria-hidden="true" />
              <p className="text-[0.9rem] font-extrabold">الخريطة — {BUSINESS_NAME}</p>
              <span className="ms-auto h-2 w-2 animate-pulse rounded-full bg-wa-bright" aria-hidden="true" />
            </div>
            <iframe
              title={`خريطة موقع ${BUSINESS_NAME} على Google Maps`}
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[300px] w-full border-0 sm:h-[400px] lg:h-[calc(100%-57px)] lg:min-h-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
