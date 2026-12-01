import { Clock, MapPin, Phone } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_NAME_EN,
  BUSINESS_PHONE,
  BUSINESS_PHONE2,
  FACEBOOK_MESSENGER_URL,
  FACEBOOK_PAGE_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE2_URL,
  PHONE_URL,
  SEO_IMAGE_NOTE,
} from "../config/site";
import { BOOK_WA_TEXT, waLink } from "../lib/contact";
import { FacebookIcon, InstagramIcon, MessengerIcon, WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const socialBtn =
  "flex h-11 w-11 items-center justify-center rounded-lg bg-ivory/10 text-ivory transition-colors hover:bg-copper hover:text-deep-950";

export function Footer() {
  return (
    <footer className="bg-deep-950 pt-14 text-ivory/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 text-[0.72rem] font-bold text-copper/80" dir="ltr" style={{ letterSpacing: "0.18em" }}>
            {BUSINESS_NAME_EN}
          </p>
          <p className="mt-4 max-w-sm text-pretty text-[0.95rem] leading-8">
            أكثر من 20 عاماً في صيانة وتجديد الأجهزة المنزلية — في القاهرة الجديدة، التجمع الأول.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            <a href={waLink(BOOK_WA_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="واتساب" className={socialBtn}>
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            {FACEBOOK_PAGE_URL && (
              <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={socialBtn}>
                <FacebookIcon className="h-5 w-5" />
              </a>
            )}
            {FACEBOOK_MESSENGER_URL && (
              <a href={FACEBOOK_MESSENGER_URL} target="_blank" rel="noopener noreferrer" aria-label="Messenger" className={socialBtn}>
                <MessengerIcon className="h-5 w-5" />
              </a>
            )}
            {INSTAGRAM_URL && (
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={socialBtn}>
                <InstagramIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        <nav aria-label="روابط سريعة">
          <h2 className="text-[0.78rem] font-extrabold text-copper-300">روابط سريعة</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 md:grid-cols-1">
            {[...NAV_LINKS, { href: "#booking", label: "احجز صيانة" }].map((l, i) => (
              <li key={l.href} className="border-b border-ivory/10">
                <a
                  href={l.href}
                  className="flex min-h-11 items-center gap-3 text-[0.95rem] font-bold text-ivory/80 transition-colors hover:text-copper-300"
                >
                  <span className="tnum text-[0.7rem] font-extrabold text-copper/70" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[0.78rem] font-extrabold text-copper-300">تواصل معنا</h2>
          <ul className="mt-3 space-y-3 text-[0.95rem]">
            <li className="border-b border-ivory/10 pb-3">
              <a href={PHONE_URL} className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 shrink-0 text-copper" aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.72rem] font-bold text-ivory/55">الرقم الأساسي</span>
                  <span dir="ltr" className="tnum text-start font-extrabold text-ivory hover:text-copper-300">
                    {BUSINESS_PHONE}
                  </span>
                </span>
              </a>
            </li>
            <li className="border-b border-ivory/10 pb-3">
              <a href={PHONE2_URL} className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 shrink-0 text-copper" aria-hidden="true" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.72rem] font-bold text-ivory/55">رقم اتصال إضافي</span>
                  <span dir="ltr" className="tnum text-start font-extrabold text-ivory hover:text-copper-300">
                    {BUSINESS_PHONE2}
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-4.5 w-4.5 shrink-0 text-copper" aria-hidden="true" />
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-7 hover:text-copper-300"
              >
                {BUSINESS_ADDRESS}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-[0.78rem] font-extrabold text-copper-300">مواعيد العمل</h2>
          <ul className="mt-3 space-y-3 text-[0.95rem]">
            {BUSINESS_HOURS.display.map((h) => (
              <li key={h.label} className="flex items-start gap-3 border-b border-ivory/10 pb-3">
                <Clock className="mt-1 h-4.5 w-4.5 shrink-0 text-copper" aria-hidden="true" />
                <span>
                  <strong className="block font-extrabold text-ivory">{h.label}</strong>
                  <span className="tnum text-copper-300">{h.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-ivory/10 py-6 pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 text-center text-[0.78rem] leading-6 text-ivory/45 sm:px-6 md:flex-row md:items-center md:justify-between md:text-start">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} — جميع الحقوق محفوظة.
          </p>
          <p>{SEO_IMAGE_NOTE}</p>
        </div>
      </div>
    </footer>
  );
}
