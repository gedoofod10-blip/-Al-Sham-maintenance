import { MapPin, Phone } from "lucide-react";
import { GOOGLE_MAPS_URL, PHONE_URL } from "../config/site";
import { BOOK_WA_TEXT, waLink } from "../lib/contact";
import { WhatsAppIcon } from "./BrandIcons";

/** زر واتساب عائم ثابت في جميع الشاشات — فوق الشريط السفلي على الهاتف */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(BOOK_WA_TEXT)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="احجز عبر واتساب"
      className="group fixed left-4 z-40 flex h-14 items-center gap-0 rounded-full bg-wa-bright text-white shadow-xl shadow-black/30 transition-all duration-300 hover:bg-wa active:scale-95 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-6 md:left-6"
    >
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <span className="absolute inset-0 animate-ring rounded-full bg-wa-bright" aria-hidden="true" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </span>
      <span className="hidden max-w-0 overflow-hidden pe-0 text-[0.95rem] font-extrabold whitespace-nowrap transition-all duration-300 md:block md:group-hover:max-w-44 md:group-hover:pe-5 md:group-focus-visible:max-w-44 md:group-focus-visible:pe-5">
        احجز عبر واتساب
      </span>
    </a>
  );
}

/** شريط تواصل سفلي للهاتف: واتساب — اتصال — الموقع */
export function MobileContactBar() {
  const item =
    "flex min-h-[3.5rem] flex-col items-center justify-center gap-1 rounded-2xl text-[0.8rem] font-extrabold leading-none transition-transform active:scale-95";
  return (
    <nav
      aria-label="شريط التواصل السريع"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-copper/30 bg-deep-950/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.35)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2.5">
        <a
          href={waLink(BOOK_WA_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-wa text-white shadow-md shadow-wa/30`}
        >
          <WhatsAppIcon className="h-6 w-6" />
          واتساب
        </a>
        <a href={PHONE_URL} className={`${item} bg-copper text-deep-950`}>
          <Phone className="h-6 w-6" aria-hidden="true" />
          اتصال
        </a>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} border border-ivory/25 bg-ivory/10 text-ivory`}
        >
          <MapPin className="h-6 w-6 text-copper-light" aria-hidden="true" />
          الموقع
        </a>
      </div>
    </nav>
  );
}
