import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { VideoHero } from "@/components/sections/videos/VideoHero";
import { videoCategories, videoCategoryIcons } from "@/lib/data";
import { getPageSections } from "@/lib/cms/queries";
import { extraString, findItem } from "@/lib/cms/helpers";
import { pageAlternates } from "@/lib/seo";
import type { DynamicItem } from "@/lib/supabase/types";

type VideoCategory = (typeof videoCategories)[number];

function categoryOf(item: DynamicItem | undefined): VideoCategory {
  const value = extraString(item, "category", "endoscopy");
  return (videoCategories as readonly string[]).includes(value) ? (value as VideoCategory) : "endoscopy";
}

async function loadVideos() {
  const sections = await getPageSections("videos");
  const items = sections.find((s) => s.section_key === "video_gallery")?.items ?? [];
  return items.filter((item): item is DynamicItem & { item_key: string } => !!item.item_key);
}

// Revalidated on the same 60s interval as the rest of the site (see the
// locale layout) rather than force-static: a video added in the dashboard
// gets its own page without waiting for a full redeploy.
export const revalidate = 60;

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const videos = await loadVideos();
  return videos.map((v) => ({ slug: v.item_key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const videos = await loadVideos();
  const video = findItem(videos, slug);
  if (!video) return {};

  const t = await getTranslations({ locale, namespace: "videosPage.gallery" });
  const title = t(`items.${slug}.title`);
  const description = t(`items.${slug}.description`);

  return {
    title,
    description,
    alternates: pageAlternates(locale, `/videos/${slug}`),
    openGraph: {
      type: "video.other",
      title,
      description,
      images: video.image_url ? [{ url: video.image_url }] : undefined,
    },
  };
}

export default async function VideoPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const videos = await loadVideos();
  const video = findItem(videos, slug);
  if (!video) notFound();

  const t = await getTranslations({ locale, namespace: "videosPage.gallery" });
  const title = t(`items.${slug}.title`);
  const description = t(`items.${slug}.description`);
  const category = categoryOf(video);
  const CategoryIcon = videoCategoryIcons[category];
  const videoUrl = extraString(video, "videoUrl", "");
  const duration = extraString(video, "duration", "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    description,
    thumbnailUrl: video.image_url ?? undefined,
    contentUrl: videoUrl || undefined,
    uploadDate: video.created_at,
  };

  return (
    <article className="relative py-28 sm:py-32">
      <AmbientBackground variant="hero" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/videos"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-rose transition-colors hover:text-brand-ink"
        >
          <ArrowLeft className="size-4 ltr:-scale-x-100" />
          {t("eyebrow")}
        </Link>

        <div className="glow-border glass-strong relative mt-6 overflow-hidden rounded-[2rem] p-2">
          {videoUrl ? (
            <video
              src={videoUrl}
              controls
              preload="none"
              poster={video.image_url ?? undefined}
              className="aspect-video w-full rounded-[1.5rem] bg-black object-contain"
            />
          ) : (
            <VideoHero src={video.image_url} alt={title} className="rounded-[1.5rem]" />
          )}
        </div>

        <span className="glass mt-6 inline-flex items-center gap-1.5 rounded-full border border-brand-primary/40 bg-brand-primary/20 px-3 py-1 text-xs font-bold text-brand-ink">
          <CategoryIcon className="size-3.5" />
          {t(`categories.${category}`)}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold leading-snug text-brand-ink sm:text-3xl">{title}</h1>

        {duration && (
          <p dir="ltr" className="mt-2 text-sm font-semibold text-brand-ink-muted">
            {duration}
          </p>
        )}

        <p className="mt-6 text-base leading-relaxed text-brand-ink-muted">{description}</p>
      </div>
    </article>
  );
}
