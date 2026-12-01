import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  CalendarClock,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  ClipboardList,
  Info,
  MessageSquareText,
  PhoneCall,
  Pencil,
  Send,
} from "lucide-react";
import {
  BUSINESS_PHONE,
  COVERAGE_AREAS,
  COVERAGE_PRIMARY,
  DEVICE_OPTIONS,
  PHONE_URL,
  TIME_SLOTS,
} from "../config/site";
import {
  EMPTY_BOOKING,
  buildBookingMessage,
  todayISO,
  validateBooking,
  type BookingData,
  type BookingErrors,
} from "../lib/booking";
import { isMobileDevice, openWhatsApp, waLink } from "../lib/contact";
import { cn } from "../utils/cn";
import { WhatsAppIcon } from "./BrandIcons";
import { ActionButton, LinkButton, SectionHeading } from "./ui";

export interface BookingPreset {
  deviceType: string;
  serviceTitle?: string;
  nonce: number;
}

const inputBase =
  "block w-full rounded-lg border bg-white px-4 text-base text-charcoal placeholder:text-charcoal-mute/60 transition-colors focus:border-copper focus:outline-none focus:ring-4 focus:ring-copper/20";
const inputCls = (err?: string) =>
  cn(inputBase, err ? "border-red-500 bg-red-50/40" : "border-deep/20 hover:border-deep/40");

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline gap-1.5 text-[0.9rem] font-extrabold text-deep">
        {label}
        {required ? (
          <span className="text-copper-dark" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-[0.75rem] font-bold text-charcoal-mute">(اختياري)</span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-charcoal-mute">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-red-600">
          <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function Legend({ n, children }: { n: string; children: ReactNode }) {
  return (
    <legend className="mb-4 flex items-center gap-3">
      <span className="tnum flex h-7 w-7 items-center justify-center rounded-md bg-deep text-[0.8rem] font-extrabold text-ivory">
        {n}
      </span>
      <span className="text-[1.05rem] font-extrabold text-deep">{children}</span>
      <span className="h-px flex-1 bg-deep/15" aria-hidden="true" />
    </legend>
  );
}

export function Booking({ preset }: { preset: BookingPreset }) {
  const [data, setData] = useState<BookingData>(EMPTY_BOOKING);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [sent, setSent] = useState<{ message: string; mobile: boolean } | null>(null);
  const [fromService, setFromService] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // اختيار خدمة من القسم يحدد نوع الجهاز تلقائياً
  useEffect(() => {
    if (!preset.nonce) return;
    setData((d) => ({ ...d, deviceType: preset.deviceType }));
    setErrors((e) => {
      const { deviceType: _omit, ...rest } = e;
      void _omit;
      return rest;
    });
    setFromService(preset.serviceTitle ?? null);
    setSent(null);
  }, [preset.nonce, preset.deviceType, preset.serviceTitle]);

  const set =
    (key: keyof BookingData) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setData((d) => ({ ...d, [key]: value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
      if (key === "deviceType") setFromService(null);
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateBooking(data);
    const hasErrors = Object.values(errs).some(Boolean);
    setErrors(errs);
    if (hasErrors) {
      setShowSummary(true);
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    setShowSummary(false);
    const message = buildBookingMessage(data);
    openWhatsApp(message);
    setSent({ message, mobile: isMobileDevice() });
    document.getElementById("booking-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section id="booking" aria-labelledby="booking-title" className="relative overflow-hidden bg-charcoal py-16 text-ivory sm:py-24">
      <div className="bg-grid-copper pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* المقدمة */}
        <div className="lg:pt-4">
          <SectionHeading
            tone="dark"
            index="05"
            eyebrow="الحجز"
            title={<span id="booking-title">احجز صيانة جهازك عبر واتساب</span>}
            subtitle="املأ بيانات جهازك وعطله، ونجهّز لك رسالة واتساب جاهزة تُرسل لمركز الشام بضغطة واحدة."
          />

          <ol className="mt-8">
            {[
              { icon: ClipboardList, t: "عبّئ النموذج", d: "نوع الجهاز، العطل، والعنوان — في دقيقة واحدة." },
              {
                icon: MessageSquareText,
                t: "يفتح واتساب برسالة جاهزة",
                d: "تطبيق واتساب على الهاتف، أو WhatsApp Web على الكمبيوتر.",
              },
              { icon: CalendarClock, t: "المركز يتواصل معك", d: "لتأكيد التفاصيل والموعد بعد موافقته." },
            ].map(({ icon: Icon, t, d }, i) => (
              <li key={t} className="flex items-start gap-4 border-t border-ivory/15 py-4 first:border-t-0 first:pt-0">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-copper/50 text-copper-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  <span
                    className="tnum absolute -end-2 -top-2 flex h-5 w-5 items-center justify-center rounded-md bg-copper text-[0.68rem] font-extrabold text-deep-950"
                    dir="ltr"
                  >
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="text-[1rem] font-extrabold">{t}</p>
                  <p className="text-[0.9rem] leading-7 text-ivory/60">{d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex items-start gap-3 border-s-2 border-copper bg-ivory/5 py-3.5 ps-4 pe-3 text-[0.9rem] leading-7 text-ivory/85">
            <Info className="mt-1 h-4.5 w-4.5 shrink-0 text-copper-300" aria-hidden="true" />
            <p>
              إرسال الرسالة <strong className="text-copper-300">لا يُعد تأكيداً نهائياً للموعد</strong>؛ يتم تأكيد
              الحجز فقط بعد موافقة المركز والتواصل معك.
            </p>
          </div>

          <div className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <LinkButton variant="call" size="lg" href={PHONE_URL}>
              <PhoneCall className="h-5 w-5 text-copper-300" aria-hidden="true" />
              <span dir="ltr" className="tnum">
                {BUSINESS_PHONE}
              </span>
            </LinkButton>
            <LinkButton variant="outlineDark" size="lg" href="#location">
              اعرف موقعنا
            </LinkButton>
          </div>
        </div>

        {/* النموذج */}
        <div id="booking-card" className="scroll-mt-28 rounded-2xl bg-ivory p-5 text-charcoal shadow-2xl shadow-black/40 sm:p-8">
          {sent ? (
            <SuccessPanel
              message={sent.message}
              mobile={sent.mobile}
              onEdit={() => setSent(null)}
              onNew={() => {
                setData(EMPTY_BOOKING);
                setFromService(null);
                setSent(null);
              }}
            />
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="نموذج حجز صيانة">
              {/* ترويسة النموذج */}
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-deep/15 pb-4">
                <span className="flex items-center gap-2.5 text-[0.95rem] font-extrabold text-deep">
                  <ClipboardList className="h-5 w-5 text-copper-dark" aria-hidden="true" />
                  طلب خدمة صيانة
                </span>
                <span className="tnum rounded-md border border-deep/20 px-2.5 py-1 text-[0.72rem] font-extrabold text-charcoal-mute">
                  FORM / 01
                </span>
              </div>

              {showSummary && errorCount > 0 && (
                <div
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm font-bold leading-7 text-red-700"
                >
                  <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>يرجى استكمال الحقول الأساسية المطلوبة (المميزة بـ *) قبل إرسال الطلب.</p>
                </div>
              )}

              <fieldset className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <Legend n="1">بياناتك</Legend>
                <Field id="bk-name" label="اسم العميل" required error={errors.name}>
                  <input
                    id="bk-name"
                    type="text"
                    autoComplete="name"
                    value={data.name}
                    onChange={set("name")}
                    placeholder="الاسم الكامل"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "bk-name-error" : undefined}
                    className={cn(inputCls(errors.name), "h-12")}
                  />
                </Field>
                <Field id="bk-phone" label="رقم الهاتف" required error={errors.phone}>
                  <input
                    id="bk-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={data.phone}
                    onChange={set("phone")}
                    placeholder="01XXXXXXXXX"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "bk-phone-error" : undefined}
                    className={cn(inputCls(errors.phone), "tnum h-12 text-right")}
                  />
                </Field>
              </fieldset>

              <fieldset className="mt-7 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <Legend n="2">بيانات الجهاز</Legend>

                <Field id="bk-device" label="نوع الجهاز" required error={errors.deviceType} className="sm:col-span-2">
                  <div className="relative">
                    <select
                      id="bk-device"
                      value={data.deviceType}
                      onChange={set("deviceType")}
                      aria-invalid={!!errors.deviceType}
                      aria-describedby={errors.deviceType ? "bk-device-error" : undefined}
                      className={cn(
                        inputCls(errors.deviceType),
                        "h-12 appearance-none pe-11",
                        !data.deviceType && "text-charcoal-mute/70",
                      )}
                    >
                      <option value="">اختر نوع الجهاز…</option>
                      {DEVICE_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute end-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-deep"
                      aria-hidden="true"
                    />
                  </div>
                  {fromService && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-deep-50 px-3 py-1.5 text-xs font-extrabold text-deep">
                      <CircleCheck className="h-4 w-4 text-wa" aria-hidden="true" />
                      تم اختيار الخدمة: {fromService}
                    </p>
                  )}
                </Field>

                <Field id="bk-brand" label="ماركة الجهاز">
                  <input
                    id="bk-brand"
                    type="text"
                    value={data.brand}
                    onChange={set("brand")}
                    placeholder="مثال: شارب، توشيبا…"
                    className={cn(inputCls(), "h-12")}
                  />
                </Field>
                <Field id="bk-model" label="موديل الجهاز">
                  <input
                    id="bk-model"
                    type="text"
                    value={data.model}
                    onChange={set("model")}
                    placeholder="رقم أو اسم الموديل"
                    className={cn(inputCls(), "h-12")}
                  />
                </Field>

                <Field id="bk-issue" label="وصف العطل" required error={errors.issue} className="sm:col-span-2">
                  <textarea
                    id="bk-issue"
                    rows={3}
                    value={data.issue}
                    onChange={set("issue")}
                    placeholder="اشرح المشكلة باختصار: متى بدأت؟ ماذا يحدث للجهاز؟"
                    aria-invalid={!!errors.issue}
                    aria-describedby={errors.issue ? "bk-issue-error" : undefined}
                    className={cn(inputCls(errors.issue), "resize-y py-3 leading-7")}
                  />
                </Field>
              </fieldset>

              <fieldset className="mt-7 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                <Legend n="3">العنوان والموعد</Legend>

                <Field id="bk-area" label="المنطقة / الحي" className="sm:col-span-2">
                  <div className="relative">
                    <select
                      id="bk-area"
                      value={data.area}
                      onChange={set("area")}
                      className={cn(inputCls(), "h-12 appearance-none pe-11", !data.area && "text-charcoal-mute/70")}
                    >
                      <option value="">اختر المنطقة…</option>
                      <optgroup label={COVERAGE_PRIMARY}>
                        {COVERAGE_AREAS.map((a) => (
                          <option key={a} value={`${COVERAGE_PRIMARY} — ${a}`}>
                            {a}
                          </option>
                        ))}
                      </optgroup>
                      <option value="منطقة أخرى">منطقة أخرى</option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute end-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-deep"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-6 text-charcoal-mute">
                    نغطي {COVERAGE_PRIMARY}: {COVERAGE_AREAS.join("، ")}
                  </p>
                </Field>

                <Field id="bk-address" label="العنوان بالتفصيل" required error={errors.address} className="sm:col-span-2">
                  <textarea
                    id="bk-address"
                    rows={2}
                    autoComplete="street-address"
                    value={data.address}
                    onChange={set("address")}
                    placeholder="المجاورة / الشارع / رقم العمارة / الطابق"
                    aria-invalid={!!errors.address}
                    aria-describedby={errors.address ? "bk-address-error" : undefined}
                    className={cn(inputCls(errors.address), "resize-y py-3 leading-7")}
                  />
                </Field>

                <Field id="bk-date" label="اليوم المفضل">
                  <input
                    id="bk-date"
                    type="date"
                    min={todayISO()}
                    value={data.date}
                    onChange={set("date")}
                    className={cn(inputCls(), "h-12")}
                  />
                </Field>
                <Field id="bk-time" label="الفترة المفضلة">
                  <div className="relative">
                    <select
                      id="bk-time"
                      value={data.timeSlot}
                      onChange={set("timeSlot")}
                      className={cn(inputCls(), "h-12 appearance-none pe-11", !data.timeSlot && "text-charcoal-mute/70")}
                    >
                      <option value="">أي وقت مناسب</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute end-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-deep"
                      aria-hidden="true"
                    />
                  </div>
                </Field>

                <Field id="bk-notes" label="ملاحظات إضافية" className="sm:col-span-2">
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={data.notes}
                    onChange={set("notes")}
                    placeholder="أي تفاصيل تساعدنا (الطابق، وجود مصعد، أفضل وقت للاتصال…)"
                    className={cn(inputCls(), "resize-y py-3 leading-7")}
                  />
                </Field>
              </fieldset>

              <div className="mt-7">
                <ActionButton type="submit" variant="whatsapp" size="lg" full className="min-h-14 text-lg">
                  <WhatsAppIcon className="h-6 w-6" />
                  إرسال الطلب عبر واتساب
                  <Send className="h-5 w-5 -scale-x-100" aria-hidden="true" />
                </ActionButton>
                <p className="mt-3 flex items-start gap-2 text-[0.8rem] leading-6 text-charcoal-mute">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper-dark" aria-hidden="true" />
                  سيفتح واتساب برسالة جاهزة لمراجعتها وإرسالها. إرسال الطلب ليس تأكيداً نهائياً للموعد إلا بعد موافقة
                  المركز.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function SuccessPanel({
  message,
  mobile,
  onEdit,
  onNew,
}: {
  message: string;
  mobile: boolean;
  onEdit: () => void;
  onNew: () => void;
}) {
  return (
    <div className="py-4 text-center" role="status" aria-live="polite">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-wa/15 text-wa">
        <CircleCheck className="h-9 w-9" aria-hidden="true" />
      </span>
      <h3 className="display mt-5 text-2xl text-deep">تم تجهيز رسالتك في واتساب</h3>
      <p className="mx-auto mt-3 max-w-md text-pretty leading-8 text-charcoal-soft">
        {mobile
          ? "تم فتح تطبيق واتساب برسالة جاهزة. اضغط «إرسال» داخل واتساب لإتمام الطلب."
          : "تم فتح WhatsApp Web في تبويب جديد برسالة جاهزة. اضغط «إرسال» داخل واتساب لإتمام الطلب."}
      </p>

      <div className="mx-auto mt-5 max-w-md border-s-2 border-copper bg-copper/10 py-3.5 pe-3 ps-4 text-start text-sm leading-7 text-deep">
        <strong>تنبيه:</strong> إرسال الرسالة ليس تأكيداً نهائياً للموعد. يتم تأكيد الحجز بعد موافقة المركز وتواصله معك.
      </div>

      <div className="mx-auto mt-6 grid max-w-md gap-3">
        <LinkButton variant="whatsapp" size="lg" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="h-6 w-6" />
          لم يفتح واتساب؟ اضغط هنا
        </LinkButton>
        <div className="grid grid-cols-2 gap-3">
          <ActionButton variant="outline" size="md" onClick={onEdit}>
            <Pencil className="h-4.5 w-4.5" aria-hidden="true" />
            تعديل الطلب
          </ActionButton>
          <ActionButton variant="outline" size="md" onClick={onNew}>
            طلب جديد
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
