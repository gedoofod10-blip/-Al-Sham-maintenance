import { WHATSAPP_NUMBER } from "../config/site";

/** رسالة عامة للأزرار السريعة */
export const DEFAULT_WA_TEXT = "مرحباً مركز الشام للصيانة، أرغب في الاستفسار عن خدمة صيانة.";
export const BOOK_WA_TEXT = "مرحباً مركز الشام للصيانة، أرغب في حجز خدمة صيانة.";

/** رابط واتساب العالمي (يفتح التطبيق على الهاتف، ويعرض خيار WhatsApp Web على الكمبيوتر) */
export function waLink(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** رابط WhatsApp Web المباشر للكمبيوتر */
export function waWebLink(text: string): string {
  return `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
}

export function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile|webOS|BlackBerry/i.test(ua)) return true;
  // iPadOS يعرّف نفسه كـ Mac مع دعم اللمس
  return /Macintosh/i.test(ua) && (navigator.maxTouchPoints ?? 0) > 1;
}

/**
 * يفتح واتساب: التطبيق على الهاتف، و WhatsApp Web على الكمبيوتر.
 * يعيد الرابط المستخدم ليُعرض كخيار احتياطي للمستخدم.
 */
export function openWhatsApp(text: string): string {
  const mobile = isMobileDevice();
  const url = mobile ? waLink(text) : waWebLink(text);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    // المتصفح منع النافذة المنبثقة: ننتقل في نفس التبويب
    window.location.href = url;
  }
  return url;
}
