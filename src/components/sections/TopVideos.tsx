import { useTranslations } from "next-intl";
import { ArrowLeft, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MediaImage } from "@/components/ui/MediaImage";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { extraString } from "@/lib/cms/helpers";
import type { DynamicItem } from "@/lib/supabase/types";

/**
 * Shows a preview of the same videos managed on the Videos page (the first
 * few, by their own order) instead of a separately-authored list, so editing
 * or reordering a video there is instantly reflected here too. Each card
 * links to its own /videos/[slug] page instead of opening a JS-only popup.
 */
export function TopVideos({ items = [] }: { items?: DynamicItem[] }) {
  const t = useTranslations("topVideos");
  const tVideos = useTranslations("videosPage.gallery");
  const videos = items
    .filter((item): item is DynamicItem & { item_key: string } => !!item.item_key)
    .slice(0, 3);

  if (videos.length === 0) return null;

  return (
    <section className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        {/* Plain CSS scroll-snap strip on phones, 3-column grid from sm up —
            replaces a Swiper carousel (~30 KB of JS for 3 cards). */}
        <ul className="no-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0">
          {videos.map((video) => {
            const title = tVideos(`items.${video.item_key}.title`);
            const duration = extraString(video, "duration", "");
            return (
              <li key={video.item_key} className="w-[82%] shrink-0 snap-start sm:w-auto">
                <Link
                  href={`/videos/${video.item_key}`}
                  className="group relative block w-full overflow-hidden rounded-3xl text-start"
                  aria-label={title}
                >
                  <div className="glow-border glass-strong rounded-3xl p-2">
                    <MediaImage src={video.image_url} alt={title} icon={Play} ratio="portrait" className="rounded-2xl" />
                  </div>
                  <span className="glass-strong absolute left-1/2 top-[42%] flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-110">
                    <Play className="size-6 fill-current" />
                  </span>
                  {duration && (
                    <span className="absolute end-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm" dir="ltr">
                      {duration}
                    </span>
                  )}
                  <p className="mt-3 px-1 text-sm font-bold text-brand-ink">{title}</p>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center">
          <LiquidButton href="/videos" variant="primary" icon={ArrowLeft} iconPosition="end">
            {t("viewAll")}
          </LiquidButton>
        </div>
      </div>
    </section>
  );
}
