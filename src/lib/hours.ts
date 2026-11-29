import { BUSINESS_HOURS } from "../config/site";

const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function fmt(h: number): string {
  if (h === 24 || h === 0) return "12 منتصف الليل";
  if (h === 12) return "12 ظهراً";
  if (h > 12) return `${h - 12} ${h >= 18 ? "مساءً" : "عصراً"}`;
  return `${h} صباحاً`;
}

/** يحسب حالة مفتوح/مغلق بتوقيت القاهرة */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: BUSINESS_HOURS.timeZone,
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    }).formatToParts(now);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
    const day = DAY_INDEX[get("weekday")] ?? 0;
    const time = (Number(get("hour")) % 24) + Number(get("minute")) / 60;
    const today = BUSINESS_HOURS.schedule[day];
    if (today && time >= today.open && time < today.close) {
      return { isOpen: true, label: `مفتوح الآن — حتى ${fmt(today.close)}` };
    }
    if (today && time < today.open) {
      return { isOpen: false, label: `مغلق الآن — نفتح اليوم ${fmt(today.open)}` };
    }
    return { isOpen: false, label: "خارج ساعات العمل الآن — راسلنا وسنرد عند الفتح" };
  } catch {
    return { isOpen: false, label: "راجع مواعيد العمل أدناه" };
  }
}
