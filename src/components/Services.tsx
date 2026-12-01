import { useCallback, useEffect, useRef, useState } from "react";
import {
  AirVent,
  CalendarCheck,
  Cog,
  Flame,
  Info,
  Microwave,
  Package,
  Phone,
  Plug,
  Refrigerator,
  ShieldAlert,
  WashingMachine,
  X,
  CircleCheck,
  type LucideIcon,
} from "lucide-react";
import { BUSINESS_PHONE, PHONE_URL, SERVICES, type Service, type ServiceIconKey } from "../config/site";
import { waLink } from "../lib/contact";
import { useKey, useLockBody } from "../lib/hooks";
import { cn } from "../utils/cn";
import { WhatsAppIcon } from "./BrandIcons";
import { ActionButton, LinkButton, SectionHeading } from "./ui";

export const SERVICE_ICONS: Record<ServiceIconKey, LucideIcon> = {
  fridge: Refrigerator,
  washer: WashingMachine,
  ac: AirVent,
  heater: Flame,
  microwave: Microwave,
  dishwasher: WashingMachine,
  small: Plug,
  parts: Package,
};

export function Services({ onBook }: { onBook: (s: Service) => void }) {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <section id="services" aria-labelledby="services-title" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="ما نقدّمه"
          title={<span id="services-title">خدماتنا المتخصصة في صيانة الأجهزة المنزلية</span>}
          subtitle="اختر جهازك من القائمة — ويُحدَّد نوع الجهاز تلقائياً داخل نموذج الحجز عند الحجز."
        />

        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          {SERVICES.map((s, i) => (
            <ServiceBand key={s.id} service={s} index={i} reverse={i % 2 === 1} onDetails={() => setActive(s)} onBook={() => onBook(s)} />
          ))}
        </div>
      </div>

      {active && (
        <ServiceModal
          service={active}
          onClose={() => setActive(null)}
          onBook={() => {
            const s = active;
            setActive(null);
            onBook(s);
          }}
        />
      )}
    </section>
  );
}

function ServiceBand({
  service,
  index,
  reverse,
  onDetails,
  onBook,
}: {
  service: Service;
  index: number;
  reverse: boolean;
  onDetails: () => void;
  onBook: () => void;
}) {
  const Icon = SERVICE_ICONS[service.icon];
  const n = String(index + 1).padStart(2, "0");

  return (
    <article className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-12">
      {/* الصورة */}
      <div className={cn("relative lg:col-span-7", reverse && "lg:order-2")}>
        <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-deep-900 ring-1 ring-deep/10 sm:aspect-[16/10]">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            decoding="async"
            width={1100}
            height={733}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-deep-950/55 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute start-4 top-4 flex items-center gap-2 rounded-lg bg-deep-950/85 px-3 py-2 text-ivory backdrop-blur">
            <Icon className="h-4.5 w-4.5 text-copper-300" aria-hidden="true" />
            <span className="tnum text-[0.78rem] font-extrabold text-copper-300">{n}</span>
          </span>
        </div>
      </div>

      {/* المحتوى */}
      <div className={cn("lg:col-span-5", reverse && "lg:order-1")}>
        <div className="flex items-baseline gap-3">
          <span className="idx text-2xl leading-none" aria-hidden="true">
            {n}
          </span>
          <span className="h-px flex-1 bg-deep/15" aria-hidden="true" />
        </div>

        <h3 className="display mt-4 text-[1.4rem] text-deep sm:text-[1.7rem]">{service.title}</h3>
        <p className="mt-3 text-pretty text-[1rem] leading-8 text-charcoal-soft">{service.description}</p>

        <ul className="mt-5 border-t border-deep/12 pt-4">
          {service.details.list.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2.5 py-1.5 text-[0.93rem] leading-7 text-charcoal-mute">
              <CircleCheck className="mt-1.5 h-4 w-4 shrink-0 text-copper-dark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <ActionButton variant="outline" size="md" onClick={onDetails} aria-label={`تفاصيل خدمة ${service.title}`}>
            <Info className="h-4.5 w-4.5" aria-hidden="true" />
            تفاصيل الخدمة
          </ActionButton>
          <ActionButton variant="copper" size="md" onClick={onBook} aria-label={`احجز خدمة ${service.title}`}>
            <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
            احجز هذه الخدمة
          </ActionButton>
        </div>
      </div>
    </article>
  );
}

function ServiceModal({
  service,
  onClose,
  onBook,
}: {
  service: Service;
  onClose: () => void;
  onBook: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onClose(), [onClose]);
  useLockBody(true);
  useKey("Escape", close);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => prev?.focus?.();
  }, []);

  const Icon = SERVICE_ICONS[service.icon] ?? Cog;
  const inquiry = `مرحباً مركز الشام للصيانة، أرغب في الاستفسار عن خدمة: ${service.title}.`;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-deep-950/85 backdrop-blur-sm" onClick={close} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="relative flex max-h-[92dvh] w-full max-w-2xl animate-rise flex-col overflow-hidden rounded-t-2xl bg-ivory shadow-2xl sm:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="إغلاق"
          className="absolute end-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-lg bg-deep-950/80 text-ivory backdrop-blur hover:bg-deep-950"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="scrollbar-thin overflow-y-auto overscroll-contain">
          <div className="relative aspect-[16/9] max-h-60 w-full bg-deep-900 sm:max-h-72">
            <img src={service.image} alt={service.imageAlt} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-deep-950/85 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-copper text-deep-950">
                <Icon className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <h3 id="service-modal-title" className="text-lg leading-snug font-extrabold text-ivory sm:text-xl">
                {service.title}
              </h3>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-7">
            <p className="text-pretty text-[1rem] leading-8 text-charcoal-soft">{service.details.intro}</p>

            <div>
              <h4 className="mb-3 text-[0.82rem] font-extrabold text-copper-dark">{service.details.listTitle}</h4>
              <ul className="border-t border-deep/12">
                {service.details.list.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 border-b border-deep/10 py-3 text-[0.95rem] leading-7 text-charcoal-soft"
                  >
                    <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-copper-dark" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {service.details.safety && (
              <div className="flex items-start gap-3 rounded-xl border border-copper/50 bg-copper/10 p-4 text-[0.93rem] leading-7 text-deep">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-copper-dark" aria-hidden="true" />
                <p>{service.details.safety}</p>
              </div>
            )}
            {service.details.note && (
              <p className="flex items-start gap-2.5 rounded-xl bg-deep-50 p-4 text-[0.93rem] leading-7 text-deep">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-deep-600" aria-hidden="true" />
                {service.details.note}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-2.5 border-t border-deep/12 bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:grid-cols-3 sm:p-5">
          <ActionButton variant="copper" size="md" onClick={onBook}>
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            احجز هذه الخدمة
          </ActionButton>
          <LinkButton variant="whatsapp" size="md" href={waLink(inquiry)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="h-5 w-5" />
            استفسر عبر واتساب
          </LinkButton>
          <LinkButton variant="outline" size="md" href={PHONE_URL} aria-label={`اتصل ${BUSINESS_PHONE}`}>
            <Phone className="h-5 w-5" aria-hidden="true" />
            اتصل الآن
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
