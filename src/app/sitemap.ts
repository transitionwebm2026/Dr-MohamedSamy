import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getSiteUrlFromEnv } from "@/lib/site-url";
import { getPageSections } from "@/lib/cms/queries";
import { articleGrid, articleList, featuredArticle } from "@/lib/data";

export const dynamic = "force-static";

const paths = ["/", "/about", "/services", "/videos", "/reviews", "/articles", "/contact"];

async function videoPaths(): Promise<string[]> {
  const sections = await getPageSections("videos");
  const items = sections.find((s) => s.section_key === "video_gallery")?.items ?? [];
  return items.filter((item) => !!item.item_key).map((item) => `/videos/${item.item_key}`);
}

function articlePaths(): string[] {
  return [featuredArticle, ...articleList, ...articleGrid].map((a) => `/articles/${a.key}`);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const localizedUrl = (locale: string, path: string) =>
    `${getSiteUrlFromEnv()}/${locale}${path === "/" ? "" : path}`;

  const allPaths = [...paths, ...articlePaths(), ...(await videoPaths())];

  return allPaths.map((path) => ({
    url: localizedUrl(routing.defaultLocale, path),
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : paths.includes(path) ? 0.7 : 0.6,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, localizedUrl(locale, path)]),
      ),
    },
  }));
}
