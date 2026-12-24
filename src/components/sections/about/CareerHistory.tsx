import { motion } from "@/components/ui/motion";
import { useLocale, useTranslations } from "next-intl";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { careerHistory } from "@/lib/data";
import { findItem } from "@/lib/cms/helpers";
import type { DynamicItem } from "@/lib/supabase/types";

export function CareerHistory({ items = [] }: { items?: DynamicItem[] }) {
  const t = useTranslations("aboutPage.career");
  const isRtl = useLocale() === "ar";

  return (
    <section className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute top-8 right-0 left-0 hidden h-0.5 bg-white/10 lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ transformOrigin: isRtl ? "right" : "left" }}
            className="gradient-brand absolute top-8 right-0 left-0 hidden h-0.5 lg:block"
          />

          <div className="grid gap-8 lg:grid-cols-5">
            {careerHistory.map((step, i) => {
              const dbItem = findItem(items, step.key);
              const year = typeof dbItem?.extra?.year === "string" ? dbItem.extra.year : step.year;

              return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex size-16 items-center justify-center rounded-2xl">
                  <span className="gradient-brand glow-border absolute inset-0 rounded-2xl border border-white/25" />
                  <step.icon className="relative z-10 size-7 text-white" />
                  {year && (
                    <span
                      dir="ltr"
                      className={cn(
                        "glass absolute -top-2 flex h-6 items-center rounded-full px-2 text-[11px] font-extrabold text-brand-rose",
                        isRtl ? "-start-3" : "-end-3",
                      )}
                    >
                      {year}
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-base font-bold text-brand-ink">
                  {t(`items.${step.key}.title`)}
                </h3>
                <p className="mt-1 text-xs font-semibold text-brand-rose">
                  {t(`items.${step.key}.place`)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink-muted">
                  {t(`items.${step.key}.description`)}
                </p>
              </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
