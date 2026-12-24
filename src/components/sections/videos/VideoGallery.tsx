import { motion } from "@/components/ui/motion";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/utils";
import { videoCategories, videoCategoryIcons } from "@/lib/data";
import { extraString } from "@/lib/cms/helpers";
import type { DynamicItem } from "@/lib/supabase/types";

type VideoCategory = (typeof videoCategories)[number];

function categoryOf(item: DynamicItem): VideoCategory {
  const value = extraString(item, "category", "endoscopy");
  return (videoCategories as readonly string[]).includes(value) ? (value as VideoCategory) : "endoscopy";
}

/**
 * Renders directly from the dashboard's items — not a fixed, hand-authored
 * list — so adding or removing a video (and its thumbnail) in the admin
 * actually changes what's on the page. Each card links to its own
 * /videos/[slug] page (real URL, so it's shareable and indexable) instead of
 * opening a JS-only popup.
 */
export function VideoGallery({ items = [] }: { items?: DynamicItem[] }) {
  const t = useTranslations("videosPage.gallery");
  const videos = items.filter((item): item is DynamicItem & { item_key: string } => !!item.item_key);

  return (
    <section className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => {
            const category = categoryOf(video);
            const CategoryIcon = videoCategoryIcons[category];
            const duration = extraString(video, "duration", "");
            return (
              <motion.div
                key={video.item_key}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Link
                  href={`/videos/${video.item_key}`}
                  aria-label={t("playAria")}
                  className="group relative block overflow-hidden rounded-3xl border border-white/20 text-start shadow-[0_10px_30px_-15px_rgba(21,7,38,0.6)] transition-shadow duration-300 hover:shadow-[0_25px_50px_-15px_rgba(110,75,152,0.55)]"
                >
                  <MediaImage
                    src={video.image_url}
                    alt={t(`items.${video.item_key}.title`)}
                    icon={Play}
                    ratio="portrait"
                    iconClassName="opacity-0"
                  />

                  {/* category badge */}
                  <span
                    className={cn(
                      "absolute start-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md",
                      category === "endoscopy" && "border-brand-primary/40 bg-brand-primary/25 text-brand-ink",
                      category === "liver" && "border-brand-rose/40 bg-brand-rose/25 text-brand-ink",
                      category === "prevention" && "border-brand-light/40 bg-brand-light/25 text-brand-ink",
                    )}
                  >
                    <CategoryIcon className="size-3" />
                    {t(`categories.${category}`)}
                  </span>

                  {/* duration badge */}
                  {duration && (
                    <span
                      dir="ltr"
                      className="absolute end-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm"
                    >
                      {duration}
                    </span>
                  )}

                  {/* play button, glows on hover */}
                  <span className="glass-strong absolute left-1/2 top-[42%] flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-[0_0_0_0_rgba(225,148,159,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_35px_10px_rgba(225,148,159,0.45)]">
                    <Play className="size-6 fill-current" />
                  </span>

                  {/* bottom title + description scrim */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent px-4 pb-4 pt-12">
                    <h3 className="text-sm font-bold text-white">{t(`items.${video.item_key}.title`)}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">
                      {t(`items.${video.item_key}.description`)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
