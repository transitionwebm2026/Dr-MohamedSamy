import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Play } from "lucide-react";
import { VideoRouteModal } from "@/components/ui/RouteModal";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { getPageSections } from "@/lib/cms/queries";
import { extraString, findItem } from "@/lib/cms/helpers";
import type { DynamicItem } from "@/lib/supabase/types";

async function loadVideos() {
  const sections = await getPageSections("videos");
  const items = sections.find((s) => s.section_key === "video_gallery")?.items ?? [];
  return items.filter((item): item is DynamicItem & { item_key: string } => !!item.item_key);
}

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function VideoModal({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const videos = await loadVideos();
  const video = findItem(videos, slug);
  if (!video) notFound();

  const t = await getTranslations({ locale, namespace: "videosPage.gallery" });
  const title = t(`items.${slug}.title`);
  const videoUrl = extraString(video, "videoUrl", "");

  return (
    <VideoRouteModal closeLabel={t("closeAria")} fallbackHref="/videos">
      {videoUrl ? (
        <video
          src={videoUrl}
          controls
          autoPlay
          className="aspect-video max-h-[75vh] w-full rounded-xl bg-black object-contain sm:rounded-2xl"
        />
      ) : (
        <MediaPlaceholder icon={Play} ratio="video" className="w-full" />
      )}
      <p className="px-4 text-center text-sm font-bold text-white sm:text-base">{title}</p>
    </VideoRouteModal>
  );
}
