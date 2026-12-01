import { ExternalLink, Phone, Share2 } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE2,
  FACEBOOK_MESSENGER_URL,
  FACEBOOK_PAGE_URL,
  INSTAGRAM_URL,
  PHONE2_URL,
  PHONE_URL,
} from "../config/site";
import { FacebookIcon, InstagramIcon, MessengerIcon } from "./BrandIcons";
import { LinkButton, SectionHeading } from "./ui";

function pageUrl(): string {
  if (typeof window === "undefined") return "";
  return window.location.href.split("#")[0];
}

function PhoneTile({
  href,
  label,
  number,
  primary,
}: {
  href: string;
  label: string;
  number: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={`${label} ${number}`}
      className={[
        "flex items-center gap-3 rounded-xl border px-4 py-3.5 transition-all active:scale-[0.98]",
        primary
          ? "border-deep/25 bg-white hover:border-copper hover:shadow-[0_14px_30px_-22px_rgba(24,60,50,0.8)]"
          : "border-copper/45 bg-copper/8 hover:border-copper",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
          primary ? "bg-deep text-copper-300" : "bg-copper text-deep-950",
        ].join(" ")}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-[0.78rem] font-bold text-charcoal-mute">{label}</span>
        <span dir="ltr" className="tnum text-start text-[1.05rem] font-extrabold text-deep">
          {number}
        </span>
      </span>
    </a>
  );
}

export function Social() {
  const hasFacebook = Boolean(FACEBOOK_PAGE_URL);
  const plugin = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
    FACEBOOK_PAGE_URL,
  )}&tabs=timeline&width=500&height=560&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&lang=ar_AR`;
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl())}`;

  if (!hasFacebook && !INSTAGRAM_URL) return null;

  return (
    <section id="social" aria-labelledby="social-title" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            index="06"
            eyebrow="التواصل"
            title={<span id="social-title">تواصل معنا وتابعنا</span>}
            subtitle="اتصل على أي من رقمينا، أو تابع منشورات المركز وأخبار الخدمة على Facebook."
          />

          {/* أرقام الاتصال */}
          <div className="mt-8 grid gap-3">
            <PhoneTile href={PHONE_URL} label="الرقم الأساسي" number={BUSINESS_PHONE} primary />
            <PhoneTile href={PHONE2_URL} label="رقم اتصال إضافي" number={BUSINESS_PHONE2} />
          </div>

          {/* التواصل الاجتماعي */}
          <div className="mt-4 grid gap-3">
            {hasFacebook && (
              <LinkButton
                variant="dark"
                size="lg"
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2]! hover:bg-[#1466d6]!"
              >
                <FacebookIcon className="h-6 w-6" />
                تابعنا على Facebook
              </LinkButton>
            )}
            {FACEBOOK_MESSENGER_URL && (
              <LinkButton
                variant="outline"
                size="lg"
                href={FACEBOOK_MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessengerIcon className="h-6 w-6 text-[#0A7CFF]" />
                راسلنا على Messenger
              </LinkButton>
            )}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {hasFacebook && (
                <LinkButton
                  variant="outline"
                  size="md"
                  href={shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="مشاركة الموقع على Facebook"
                >
                  <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
                  شارك الموقع
                </LinkButton>
              )}
              {INSTAGRAM_URL && (
                <LinkButton variant="outline" size="md" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon className="h-5 w-5" />
                  Instagram
                </LinkButton>
              )}
            </div>
          </div>

          <p className="mt-6 border-s-2 border-copper ps-4 text-[0.9rem] leading-7 text-charcoal-mute">
            الصفحة مربوطة برابط الموقع الإلكتروني للنشاط في بياناتها. إن لم تظهر المنشورات لديك، فقد يكون السبب إعدادات
            الخصوصية أو حاجب الإعلانات في متصفحك.
          </p>
        </div>

        {hasFacebook && (
          <div className="mx-auto w-full max-w-[500px] lg:col-span-7">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-36px_rgba(24,60,50,0.6)] ring-1 ring-deep/10">
              <div className="flex items-center justify-between gap-3 border-b border-deep/10 bg-ivory px-4 py-3">
                <span className="flex min-w-0 items-center gap-2.5">
                  <FacebookIcon className="h-7 w-7 shrink-0 text-[#1877F2]" />
                  <span className="truncate text-[0.92rem] font-extrabold text-deep">
                    {BUSINESS_NAME} على Facebook
                  </span>
                </span>
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="فتح صفحة Facebook في تبويب جديد"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-deep transition-colors hover:bg-deep hover:text-ivory"
                >
                  <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title={`منشورات ${BUSINESS_NAME} على Facebook`}
                src={plugin}
                width="100%"
                height="560"
                loading="lazy"
                style={{ border: "none", overflow: "hidden", display: "block" }}
                allow="encrypted-media"
                referrerPolicy="origin-when-cross-origin"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
