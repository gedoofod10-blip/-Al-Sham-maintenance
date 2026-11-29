import { LOGO, BUSINESS_NAME } from "../config/site";
import { cn } from "../utils/cn";

/** لون الشعار — أصفر نحاسي كما في اللافتة الأصلية */
export const BRASS = "#F5E01B";

/**
 * علامة الشعار — ترس نظيف بعشر أسنان متساوية، بداخله مفتاح ريشة ومفك متقاطعان.
 * مرسومة بـ SVG بوزن ثابت ومحاذاة مركزية دقيقة، فتظل حادة على أي شاشة وبدون أي ملفات خارجية.
 */
export function BrandMark({ className }: { className?: string }) {
  const teeth = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label={`علامة ${BUSINESS_NAME}`}
      focusable="false"
    >
      {/* الأسنان */}
      <g fill={BRASS}>
        {teeth.map((a) => (
          <rect key={a} x="43.5" y="3" width="9" height="9" rx="2" transform={`rotate(${a} 48 48)`} />
        ))}
      </g>
      {/* الحلقة */}
      <circle cx="48" cy="48" r="34" fill="none" stroke={BRASS} strokeWidth="12" />
      {/* مفتاح ريشة مفتوح */}
      <g stroke={BRASS} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M32 64 L54 42" />
        <path d="M54 42 L66 38" />
        <path d="M54 42 L58 30" />
      </g>
      {/* مفك برأس مسطح */}
      <g stroke={BRASS} strokeLinecap="round" fill="none">
        <path d="M62 64 L54 56" strokeWidth="14" />
        <path d="M54 56 L38 40" strokeWidth="8" />
        <path d="M34 44 L42 36" strokeWidth="8" />
      </g>
    </svg>
  );
}

/**
 * الشعار في الهيدر والفوتر — نظيف: الاسم + العلامة فقط.
 * إن وُجد ملف الشعار الأصلي في src/assets/logo.* يُعرض بدل هذا مباشرة،
 * بـ object-contain ودون قص أو تشويه. الضغط عليه يعيد الزائر لأعلى الصفحة.
 */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  const goTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <a
      href="#top"
      onClick={goTop}
      aria-label={`${BUSINESS_NAME} — الصفحة الرئيسية`}
      className={cn("group flex min-w-0 items-center gap-2.5 rounded-lg", className)}
    >
      {LOGO.isPlaceholder ? (
        <>
          <span
            className="min-w-0 truncate text-[1.05rem] leading-none font-extrabold sm:text-[1.2rem] lg:text-[1.32rem]"
            style={{ color: BRASS }}
          >
            {BUSINESS_NAME}
          </span>
          <BrandMark
            className={cn(
              "shrink-0 transition-transform duration-300 group-hover:rotate-45",
              compact ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-10 sm:w-10 lg:h-11 lg:w-11",
            )}
          />
        </>
      ) : (
        <img
          src={LOGO.src}
          alt={LOGO.alt}
          decoding="async"
          className="h-11 max-w-[150px] w-auto shrink-0 object-contain sm:h-12 sm:max-w-[200px] lg:h-14 lg:max-w-[250px]"
        />
      )}
    </a>
  );
}
