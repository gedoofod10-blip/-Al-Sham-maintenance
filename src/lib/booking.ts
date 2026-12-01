export interface BookingData {
  name: string;
  phone: string;
  deviceType: string;
  brand: string;
  model: string;
  issue: string;
  /** المنطقة / الحي (من قائمة مناطق التغطية) */
  area: string;
  address: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  notes: string;
}

export type BookingErrors = Partial<Record<keyof BookingData, string>>;

export const EMPTY_BOOKING: BookingData = {
  name: "",
  phone: "",
  deviceType: "",
  brand: "",
  model: "",
  issue: "",
  area: "",
  address: "",
  date: "",
  timeSlot: "",
  notes: "",
};

/** يحوّل الأرقام العربية/الفارسية إلى لاتينية */
export function normalizeDigits(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

export function normalizePhone(input: string): string {
  const v = normalizeDigits(input).replace(/[\s\-().]/g, "");
  return v;
}

export function isValidPhone(input: string): boolean {
  const v = normalizePhone(input);
  return /^\+?\d{8,15}$/.test(v);
}

/** الحقول الأساسية: الاسم، الهاتف، نوع الجهاز، وصف العطل، العنوان */
export function validateBooking(d: BookingData): BookingErrors {
  const errors: BookingErrors = {};
  if (d.name.trim().length < 2) errors.name = "من فضلك اكتب اسمك.";
  if (!d.phone.trim()) errors.phone = "رقم الهاتف مطلوب للتواصل معك.";
  else if (!isValidPhone(d.phone)) errors.phone = "رقم الهاتف غير صحيح، مثال: 01012345678";
  if (!d.deviceType) errors.deviceType = "اختر نوع الجهاز.";
  if (d.issue.trim().length < 3) errors.issue = "اكتب وصفاً مختصراً للعطل.";
  if (d.address.trim().length < 3) errors.address = "اكتب المنطقة أو العنوان.";
  return errors;
}

export function formatPreferredTime(date: string, timeSlot: string): string {
  const parts: string[] = [];
  if (date) {
    const [y, m, day] = date.split("-").map(Number);
    if (y && m && day) {
      const dt = new Date(y, m - 1, day);
      parts.push(
        dt.toLocaleDateString("ar-EG-u-nu-latn", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      );
    }
  }
  if (timeSlot) parts.push(timeSlot);
  return parts.join(" — ");
}

const orDash = (v: string) => (v.trim() ? v.trim() : "غير محدد");

/** العنوان = المنطقة المختارة من القائمة + العنوان التفصيلي */
export function formatAddress(d: BookingData): string {
  return [d.area, d.address].map((s) => s.trim()).filter(Boolean).join(" — ");
}

/** نص رسالة واتساب العربية (يُشفَّر لاحقاً بـ encodeURIComponent) */
export function buildBookingMessage(d: BookingData): string {
  return [
    "مرحباً مركز الشام للصيانة.",
    "",
    "أرغب في حجز خدمة صيانة.",
    "",
    `اسم العميل: ${d.name.trim()}`,
    `رقم الهاتف: ${normalizePhone(d.phone)}`,
    `نوع الجهاز: ${d.deviceType}`,
    `الماركة: ${orDash(d.brand)}`,
    `الموديل: ${orDash(d.model)}`,
    `وصف العطل: ${d.issue.trim()}`,
    `العنوان: ${orDash(formatAddress(d))}`,
    `الموعد المفضل: ${orDash(formatPreferredTime(d.date, d.timeSlot))}`,
    `ملاحظات إضافية: ${orDash(d.notes)}`,
    "",
    "أرجو التواصل معي لتأكيد تفاصيل الطلب.",
  ].join("\n");
}

/** تاريخ اليوم بصيغة YYYY-MM-DD للحد الأدنى في حقل التاريخ */
export function todayISO(): string {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}
