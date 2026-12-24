import Image from "next/image";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

/**
 * A real photo (src) with the same shape/ratio as MediaPlaceholder, falling
 * back to that icon+gradient placeholder when there is no photo (or it fails
 * to load — the placeholder sits underneath the image, so a broken URL just
 * reveals it, with no client-side error handler needed).
 *
 * Server component on purpose: renders through next/image (automatic
 * AVIF/WebP, responsive sizes, real lazy-loading) and ships no JS.
 */
type MediaImageProps = {
  src?: string | null;
  alt: string;
  icon: LucideIcon;
  ratio?: "video" | "square" | "portrait";
  className?: string;
  iconClassName?: string;
  priority?: boolean;
  sizes?: string;
};

const ratioClasses: Record<NonNullable<MediaImageProps["ratio"]>, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[9/16]",
};

export function MediaImage({
  src,
  alt,
  icon,
  ratio = "video",
  className,
  iconClassName,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: MediaImageProps) {
  if (!src) {
    return <MediaPlaceholder icon={icon} ratio={ratio} className={className} iconClassName={iconClassName} />;
  }

  return (
    <div
      className={cn(ratioClasses[ratio], "relative w-full overflow-hidden rounded-2xl bg-brand-surface-2", className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover text-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-dark/60 to-transparent" />
    </div>
  );
}
