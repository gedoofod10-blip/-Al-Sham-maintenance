import { useEffect, useState } from "react";
import { Menu, MapPin, Phone, X } from "lucide-react";
import {
  BUSINESS_HOURS,
  BUSINESS_PHONE,
  BUSINESS_PHONE_INTL,
  NAV_LINKS,
  PHONE_URL,
} from "../config/site";
import { BOOK_WA_TEXT, waLink } from "../lib/contact";
import { useKey, useLockBody } from "../lib/hooks";
import { cn } from "../utils/cn";
import { Logo } from "./Logo";
import { LinkButton, OpenStatusPill } from "./ui";
import { WhatsAppIcon } from "./BrandIcons";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useLockBody(open);
  useKey("Escape", () => setOpen(false), open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const fn = () => mq.matches && setOpen(false);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-deep-950 pt-[env(safe-area-inset-top)] transition-shadow duration-300",
        scrolled || open ? "shadow-[0_14px_30px_-18px_rgba(0,0,0,0.9)]" : "",
      )}
    >
      {/* شريط البيانات العلوي */}
      <div className="hidden border-b border-ivory/10 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-5 px-6 text-[0.78rem] text-ivory/65">
          <span className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
            <a href={PHONE_URL} dir="ltr" className="tnum font-extrabold text-copper-300 hover:text-ivory">
              {BUSINESS_PHONE}
            </a>
          </span>
          <span className="hidden lg:block">
            {BUSINESS_HOURS.display[0].label}: {BUSINESS_HOURS.display[0].value} — الجمعة:{" "}
            {BUSINESS_HOURS.display[1].value}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
            التجمع الأول، القاهرة الجديدة
          </span>
        </div>
      </div>

      {/* الشريط الرئيسي */}
      <div className={cn("border-b transition-colors", scrolled || open ? "border-copper/30" : "border-ivory/10")}>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:h-[68px] sm:px-6 lg:h-[74px]">
          <Logo />

          <nav aria-label="التنقل الرئيسي" className="ms-6 hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-[0.92rem] font-bold text-ivory/80 transition-colors hover:bg-ivory/5 hover:text-copper-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2">
            <a
              href={PHONE_URL}
              className="tnum hidden items-center gap-2 rounded-xl border border-copper/50 px-4 py-2.5 text-sm font-extrabold text-ivory transition-colors hover:border-copper-light hover:bg-copper/15 xl:flex"
              aria-label={`اتصل الآن ${BUSINESS_PHONE}`}
            >
              <Phone className="h-4 w-4 text-copper-300" aria-hidden="true" />
              <span dir="ltr">{BUSINESS_PHONE}</span>
            </a>
            <LinkButton
              variant="whatsapp"
              size="sm"
              href={waLink(BOOK_WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex"
            >
              <WhatsAppIcon className="h-5 w-5" />
              احجز عبر واتساب
            </LinkButton>

            <a
              href={PHONE_URL}
              aria-label={`اتصل الآن ${BUSINESS_PHONE_INTL}`}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-copper/60 text-copper-300 active:bg-copper/20 sm:hidden"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory/10 text-ivory active:bg-ivory/20 lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* قائمة الهاتف */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto border-t border-ivory/10 bg-deep-950 lg:hidden"
      >
        <nav aria-label="قائمة الهاتف" className="mx-auto max-w-lg px-4 pt-2 pb-6">
          <ul>
            {NAV_LINKS.map((l, i) => (
              <li key={l.href} className="border-b border-ivory/10">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-between text-[1.05rem] font-extrabold text-ivory active:text-copper-300"
                >
                  <span className="flex items-center gap-3">
                    <span className="idx text-sm" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-copper" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid gap-3">
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center justify-center rounded-xl bg-copper text-[1.05rem] font-extrabold text-deep-950 active:scale-[0.98]"
            >
              احجز صيانة الآن
            </a>
            <LinkButton
              variant="whatsapp"
              size="lg"
              href={waLink(BOOK_WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon className="h-6 w-6" />
              راسلنا على واتساب
            </LinkButton>
            <LinkButton variant="call" size="lg" href={PHONE_URL}>
              <Phone className="h-5 w-5 text-copper-300" aria-hidden="true" />
              اتصل الآن
              <span dir="ltr" className="tnum text-copper-300">
                {BUSINESS_PHONE}
              </span>
            </LinkButton>
          </div>

          <div className="mt-5">
            <OpenStatusPill />
          </div>
        </nav>
      </div>
    </header>
  );
}
