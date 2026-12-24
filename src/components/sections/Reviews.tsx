import { useTranslations } from "next-intl";
import { ArrowLeft, Quote, Star } from "lucide-react";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { patientReviews } from "@/lib/data";

// Shows the same reviews as the Reviews page (the first few of the same
// list), so the two pages never drift into separate, duplicated content.
const homeReviews = patientReviews.slice(0, 4);

export function Reviews() {
  const t = useTranslations("reviews");
  const tItems = useTranslations("reviewsPage.gallery");

  return (
    <section id="reviews" className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <ul className="no-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 py-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {homeReviews.map((review) => {
            const name = tItems(`items.${review.key}.name`);
            return (
              <li key={review.key} className="w-[88%] shrink-0 snap-start md:w-auto">
                <GlassCard glow className="flex h-full flex-col">
                  <Quote className="size-8 text-brand-rose/70" />
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="size-4 fill-brand-rose text-brand-rose" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-brand-ink-muted">
                    {tItems(`items.${review.key}.text`)}
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span className="gradient-brand flex size-10 items-center justify-center rounded-full text-sm font-bold text-white">
                      {name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-brand-ink">{name}</p>
                      <p className="text-xs text-brand-ink-muted">{tItems(`items.${review.key}.procedure`)}</p>
                    </div>
                  </div>
                </GlassCard>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center">
          <LiquidButton href="/reviews" variant="ghost" icon={ArrowLeft} iconPosition="end">
            {t("readMore")}
          </LiquidButton>
        </div>
      </div>
    </section>
  );
}
