import { useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { servicesFaqs } from "@/lib/data";

export function ServicesFAQ() {
  const t = useTranslations("servicesPage.faq");

  return (
    <section className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        {/* Native <details> accordion: no JS, answers stay in the DOM for crawlers. */}
        <div className="mt-12 space-y-3">
          {servicesFaqs.map((faq, i) => (
            <details key={faq.key} name="services-faq" open={i === 0} className="group glass overflow-hidden rounded-2xl">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start [&::-webkit-details-marker]:hidden">
                <span className="text-sm font-bold text-brand-ink sm:text-base">{t(`items.${faq.key}.question`)}</span>
                <ChevronDown className="size-5 shrink-0 text-brand-ink-muted transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-4 text-sm leading-relaxed text-brand-ink-muted">{t(`items.${faq.key}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
