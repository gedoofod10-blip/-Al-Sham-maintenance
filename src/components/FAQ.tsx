import { useState } from "react";
import { Plus } from "lucide-react";
import { BUSINESS_PHONE, FAQS } from "../config/site";
import { BOOK_WA_TEXT, waLink } from "../lib/contact";
import { cn } from "../utils/cn";
import { WhatsAppIcon } from "./BrandIcons";
import { LinkButton, SectionHeading } from "./ui";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory-200/60 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <SectionHeading
          index="09"
          eyebrow="أسئلة وأجوبة"
          title={<span id="faq-title">الأسئلة الشائعة</span>}
          subtitle="إجابات سريعة عن أكثر ما يسأل عنه عملاؤنا — وإن بقي سؤال، نجيبك على واتساب."
        />

        <div className="mt-10 sm:mt-14">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-deep/15 first:border-t first:border-deep/15">
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center gap-4 py-4 text-start"
                  >
                    <span className="idx tnum shrink-0 text-lg leading-none" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-[1.02rem] leading-7 font-extrabold transition-colors sm:text-lg",
                        isOpen ? "text-copper-dark" : "text-deep",
                      )}
                    >
                      {f.q}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300",
                        isOpen ? "rotate-45 bg-copper text-deep-950" : "bg-deep/8 text-deep",
                      )}
                    >
                      <Plus className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pe-14 pb-5 ps-9 text-pretty text-[0.98rem] leading-8 text-charcoal-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-deep p-6 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="display text-xl">لم تجد إجابة سؤالك؟</p>
            <p className="mt-1.5 text-[0.93rem] text-ivory/65">
              اسألنا مباشرة، أو اتصل على{" "}
              <span dir="ltr" className="tnum font-extrabold text-copper-300">
                {BUSINESS_PHONE}
              </span>
            </p>
          </div>
          <LinkButton
            variant="whatsapp"
            size="lg"
            href={waLink(BOOK_WA_TEXT)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full shrink-0 sm:w-auto"
          >
            <WhatsAppIcon className="h-6 w-6" />
            اسأل عبر واتساب
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
