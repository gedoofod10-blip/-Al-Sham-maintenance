import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { GALLERY_IMAGES, SEO_IMAGE_NOTE, type GalleryImage } from "../config/site";
import { useKey, useLockBody } from "../lib/hooks";
import { cn } from "../utils/cn";
import { SectionHeading } from "./ui";

const SIZE_CLASS: Record<NonNullable<GalleryImage["size"]>, string> = {
  normal: "",
  wide: "col-span-2",
  tall: "row-span-2",
};

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-ivory-200/60 py-16 sm:py-24">
      <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="المعرض"
          title={<span id="gallery-title">عالم الصيانة في مركز الشام</span>}
          subtitle="لمحة بصرية عن الأجهزة التي نتعامل معها، وأدوات وبيئة العمل الفنية."
        />

        <ul className="mt-10 grid auto-rows-[132px] grid-cols-2 gap-2 sm:mt-14 sm:auto-rows-[180px] sm:gap-2.5 md:grid-cols-4 lg:auto-rows-[210px]">
          {GALLERY_IMAGES.map((img, i) => {
            const isParts = img.id === "g-parts";
            const isWorkshop = img.id === "g-workshop";
            return (
              <li
                key={img.id}
                className={cn(
                  SIZE_CLASS[img.size ?? "normal"],
                  isParts && "col-span-2 md:col-span-1",
                  isWorkshop && "md:col-span-3",
                )}
              >
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`عرض صورة ${img.caption} بحجم كبير`}
                  className="group relative block h-full w-full overflow-hidden rounded-lg bg-deep-900 ring-1 ring-deep/10"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span
                    className="absolute inset-0 bg-linear-to-t from-deep-950/85 via-deep-950/5 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="tnum absolute end-2.5 top-2.5 rounded-md bg-deep-950/80 px-2 py-1 text-[0.68rem] font-extrabold text-copper-300 backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                    <span className="text-[0.85rem] leading-snug font-extrabold text-ivory transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-[0.95rem]">
                      {img.caption}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-copper text-deep-950 transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                      <ZoomIn className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </span>
                  <span
                    className="pointer-events-none absolute inset-0 rounded-[inherit] ring-2 ring-inset ring-copper/0 transition-all duration-300 group-hover:ring-copper/70"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-center text-sm text-charcoal-mute">{SEO_IMAGE_NOTE}</p>
      </div>

      {index !== null && (
        <Lightbox images={GALLERY_IMAGES} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
      )}
    </section>
  );
}

function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const total = images.length;
  const img = images[index];
  const touchStart = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // في الواجهة العربية: التالي = يسار، السابق = يمين
  const next = useCallback(() => onIndex((index + 1) % total), [index, total, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + total) % total), [index, total, onIndex]);

  useLockBody(true);
  useKey("Escape", onClose);
  useKey("ArrowLeft", next);
  useKey("ArrowRight", prev);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => before?.focus?.();
  }, []);

  useEffect(() => {
    const n = new Image();
    n.src = images[(index + 1) % total].src;
  }, [index, images, total]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) next();
    else prev();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col bg-deep-950/97 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`معرض الصور — ${img.caption}`}
    >
      <div className="flex items-center justify-between px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-3 text-ivory">
        <p className="tnum text-sm font-extrabold text-copper-300" dir="ltr">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق المعرض"
          className="flex h-12 w-12 items-center justify-center rounded-lg bg-ivory/10 transition-colors hover:bg-ivory/20"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-20"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="الصورة السابقة"
          className="absolute end-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-ivory/10 text-ivory transition-colors hover:bg-copper hover:text-deep-950 sm:flex"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="الصورة التالية"
          className="absolute start-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-ivory/10 text-ivory transition-colors hover:bg-copper hover:text-deep-950 sm:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <img
          key={img.id}
          src={img.src}
          alt={img.alt}
          className="max-h-full max-w-full animate-rise rounded-lg object-contain shadow-2xl"
        />
      </div>

      <div className="px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] text-center">
        <p className="text-lg font-extrabold text-ivory">{img.caption}</p>
        <p className="mt-1 text-[0.82rem] text-ivory/55">{img.alt}</p>
        <div className="mt-3 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            onClick={prev}
            aria-label="الصورة السابقة"
            className="flex h-12 w-12 items-center justify-center rounded-lg bg-ivory/10 text-ivory active:bg-copper active:text-deep-950"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="الصورة التالية"
            className="flex h-12 w-12 items-center justify-center rounded-lg bg-ivory/10 text-ivory active:bg-copper active:text-deep-950"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
