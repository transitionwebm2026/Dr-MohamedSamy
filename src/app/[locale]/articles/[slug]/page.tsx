import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { ArticleHero } from "@/components/sections/articles/ArticleHero";
import { articleGrid, articleList, featuredArticle } from "@/lib/data";
import { getPageSections } from "@/lib/cms/queries";
import { findItem } from "@/lib/cms/helpers";
import { pageAlternates } from "@/lib/seo";

const allArticles = [featuredArticle, ...articleList, ...articleGrid];

// Revalidated on the same 60s interval as the rest of the site (see the
// locale layout), so a new photo uploaded in the dashboard for an article
// shows up here without a full redeploy.
export const revalidate = 60;

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return allArticles.map((a) => ({ slug: a.key }));
}

async function loadImage(slug: string) {
  const sections = await getPageSections("articles");
  const items = sections.find((s) => s.section_key === "articles_section")?.items ?? [];
  return findItem(items, slug)?.image_url ?? undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = allArticles.find((a) => a.key === slug);
  if (!article) return {};

  const t = await getTranslations({ locale, namespace: "articlesPage.section" });
  const title = t(`items.${slug}.title`);
  const description = t(`items.${slug}.excerpt`);
  const imageUrl = await loadImage(slug);

  return {
    title,
    description,
    alternates: pageAlternates(locale, `/articles/${slug}`),
    openGraph: {
      type: "article",
      title,
      description,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = allArticles.find((a) => a.key === slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: "articlesPage.section" });
  const title = t(`items.${slug}.title`);
  const excerpt = t(`items.${slug}.excerpt`);
  const paragraphs = t(`items.${slug}.content`).split("\n\n");
  const imageUrl = await loadImage(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: title,
    description: excerpt,
    image: imageUrl,
    inLanguage: locale,
  };

  return (
    <article className="relative py-28 sm:py-32">
      <AmbientBackground variant="hero" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-rose transition-colors hover:text-brand-ink"
        >
          <ArrowLeft className="size-4 ltr:-scale-x-100" />
          {t("eyebrow")}
        </Link>

        <ArticleHero slug={slug} src={imageUrl} alt={title} />

        <span className="glass mt-6 inline-flex items-center rounded-full border border-brand-primary/40 bg-brand-primary/20 px-3 py-1 text-xs font-bold text-brand-ink">
          {t(`categories.${article.category}`)}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold leading-snug text-brand-ink sm:text-3xl">{title}</h1>

        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink-muted">
          <Clock className="size-3.5" />
          {article.readTime} {t("readTimeLabel")}
        </p>

        <div className="mt-8 space-y-4">
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="text-base leading-relaxed text-brand-ink-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
