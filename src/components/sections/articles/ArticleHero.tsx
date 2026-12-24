"use client";

import { MediaImage } from "@/components/ui/MediaImage";
import { articleGrid, articleList, featuredArticle } from "@/lib/data";

const allArticles = [featuredArticle, ...articleList, ...articleGrid];

/**
 * Thin client wrapper around MediaImage for the article detail page (a
 * Server Component): it re-derives the Lucide icon from `slug` itself
 * instead of receiving it as a prop, because a function reference can't be
 * passed from a Server Component into a Client Component.
 */
export function ArticleHero({
  slug,
  src,
  alt,
  className = "mt-6",
  iconClassName,
}: {
  slug: string;
  src?: string | null;
  alt: string;
  className?: string;
  iconClassName?: string;
}) {
  const icon = allArticles.find((a) => a.key === slug)?.icon;
  if (!icon) return null;

  return (
    <MediaImage src={src} alt={alt} icon={icon} ratio="video" className={className} iconClassName={iconClassName} priority />
  );
}
