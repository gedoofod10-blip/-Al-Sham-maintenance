import { useEffect, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { getOpenStatus } from "../lib/hours";

/* ---------------- Buttons ---------------- */
export type BtnVariant = "whatsapp" | "call" | "copper" | "outline" | "outlineDark" | "ghost" | "dark";
export type BtnSize = "md" | "lg" | "sm";

const base =
  "inline-flex select-none items-center justify-center gap-2.5 rounded-xl font-extrabold leading-none whitespace-nowrap transition-all duration-200 active:scale-[0.98] focus-visible:outline-offset-2";

const variants: Record<BtnVariant, string> = {
  whatsapp: "bg-wa text-white shadow-[0_10px_24px_-12px_rgba(31,168,85,0.9)] hover:bg-wa-dark",
  call: "border border-copper/60 text-ivory hover:bg-copper/15 hover:border-copper-light",
  copper: "bg-copper text-deep-950 shadow-[0_10px_24px_-14px_rgba(184,138,82,0.9)] hover:bg-copper-light",
  outline: "border-2 border-deep/80 text-deep hover:bg-deep hover:text-ivory",
  outlineDark: "border-2 border-ivory/35 text-ivory hover:border-copper hover:text-copper-300",
  ghost: "text-copper-light hover:text-ivory",
  dark: "bg-deep text-ivory hover:bg-deep-700",
};

const sizes: Record<BtnSize, string> = {
  sm: "min-h-11 px-4 text-[0.93rem]",
  md: "min-h-12 px-5 text-[0.98rem]",
  lg: "min-h-14 px-7 text-[1.03rem]",
};

interface CommonProps {
  variant?: BtnVariant;
  size?: BtnSize;
  full?: boolean;
  children: ReactNode;
}

export function LinkButton({
  variant = "copper",
  size = "md",
  full,
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], sizes[size], full && "w-full", className)} {...rest}>
      {children}
    </a>
  );
}

export function ActionButton({
  variant = "copper",
  size = "md",
  full,
  className,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(base, variants[variant], sizes[size], full && "w-full", className)}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------------- عنوان القسم (تخطيط تحريري) ---------------- */
export function SectionHeading({
  eyebrow,
  index,
  title,
  subtitle,
  tone = "light",
  align = "start",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  /** ترقيم القسم: 01، 02 … */
  index?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  align?: "start" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const dark = tone === "dark";
  const centered = align === "center";

  return (
    <div className={cn(centered && "mx-auto max-w-3xl text-center", !centered && "max-w-5xl", className)}>
      {(eyebrow || index) && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-[0.82rem] font-extrabold",
            centered && "justify-center",
            dark ? "text-copper-300" : "text-copper-dark",
          )}
        >
          {index && (
            <span className="idx text-xl leading-none" aria-hidden="true">
              {index}
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
          <span className={cn("h-px w-10 bg-current opacity-50", centered && "hidden")} aria-hidden="true" />
        </p>
      )}

      <Tag
        className={cn(
          "display text-balance text-[1.75rem] sm:text-[2.3rem] lg:text-[2.9rem]",
          dark ? "text-ivory" : "text-deep",
        )}
      >
        {title}
      </Tag>

      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-pretty text-[1.02rem] leading-8 sm:text-lg",
            centered && "mx-auto",
            dark ? "text-ivory/70" : "text-charcoal-soft",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------------- شريط المسطرة بين الأقسام ---------------- */
export function SectionRule({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        tone === "dark" ? "text-ivory/25" : "text-deep/25",
        className,
      )}
      aria-hidden="true"
    >
      <span className="h-1.5 w-1.5 rotate-45 bg-copper" />
      <span className={cn("h-px flex-1", tone === "dark" ? "bg-ivory/20" : "bg-deep/15")} />
    </div>
  );
}

/* ---------------- حالة العمل ---------------- */
export function OpenStatusPill({ className }: { className?: string }) {
  const [status, setStatus] = useState(() => getOpenStatus());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getOpenStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.82rem] font-bold",
        status.isOpen
          ? "border-wa-bright/40 bg-wa-bright/10 text-[#7fe5a3]"
          : "border-copper/40 bg-copper/10 text-copper-300",
        className,
      )}
    >
      <span className="relative flex h-2.5 w-2.5">
        {status.isOpen && <span className="absolute inline-flex h-full w-full animate-ring rounded-full bg-wa-bright" />}
        <span
          className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", status.isOpen ? "bg-wa-bright" : "bg-copper")}
        />
      </span>
      {status.label}
    </span>
  );
}
