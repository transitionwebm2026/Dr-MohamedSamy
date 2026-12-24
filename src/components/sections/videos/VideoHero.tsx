"use client";

import { Play } from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";

/**
 * Thin client wrapper around MediaImage for the video detail page (a Server
 * Component): the Play icon is resolved here instead of being passed in as a
 * prop, because a function reference can't be passed from a Server
 * Component into a Client Component.
 */
export function VideoHero({ src, alt, className }: { src?: string | null; alt: string; className?: string }) {
  return <MediaImage src={src} alt={alt} icon={Play} ratio="video" className={className} />;
}
