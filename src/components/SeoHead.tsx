import { useEffect } from "react";
import {
  BUSINESS_ADDRESS_SHORT,
  BUSINESS_NAME,
  BUSINESS_NAME_EN,
  BUSINESS_PHONE_INTL,
  COVERAGE_AREAS,
  COVERAGE_PRIMARY,
  FACEBOOK_PAGE_URL,
  FAQS,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  SERVICES,
  SITE_URL,
} from "../config/site";

const trim = (u: string) => u.replace(/\/+$/, "");

/** يحدّث بيانات LocalBusiness و FAQPage (JSON-LD) من الإعدادات المركزية */
export function SeoHead() {
  useEffect(() => {
    const base = trim(SITE_URL);
    const sameAs = [FACEBOOK_PAGE_URL, INSTAGRAM_URL].filter(Boolean);

    const localBusiness = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: BUSINESS_NAME,
      alternateName: BUSINESS_NAME_EN,
      description: `مركز الشام للصيانة في ${COVERAGE_PRIMARY} — التجمع الأول، القاهرة الجديدة. صيانة وتجديد الثلاجات والغسالات والتكييفات والسخانات والميكروويف وغسالات الأطباق والأجهزة الكهربائية الصغيرة. تغطية ${COVERAGE_PRIMARY}: ${COVERAGE_AREAS.join("، ")}.`,
      telephone: BUSINESS_PHONE_INTL,
      url: `${base}/`,
      image: `${base}/og-image.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "التجمع الأول بالقرب من عبد الباسط عبد، المجاورة الثامنة",
        addressLocality: "القاهرة الجديدة",
        addressRegion: "القاهرة",
        postalCode: "11865",
        addressCountry: "EG",
      },
      hasMap: GOOGLE_MAPS_URL,
      areaServed: [COVERAGE_PRIMARY, ...COVERAGE_AREAS, BUSINESS_ADDRESS_SHORT],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "09:00",
          closes: "23:00",
        },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "13:00", closes: "23:59" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "خدمات صيانة الأجهزة المنزلية",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.description },
        })),
      },
      ...(sameAs.length ? { sameAs } : {}),
    };

    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };

    const put = (id: string, json: object) => {
      let el = document.getElementById(id) as HTMLScriptElement | null;
      if (!el) {
        el = document.createElement("script");
        el.type = "application/ld+json";
        el.id = id;
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(json);
    };

    put("ld-localbusiness", localBusiness);
    put("ld-faq", faq);
  }, []);

  return null;
}
