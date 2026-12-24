import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock } from "lucide-react";
import { ArticleRouteModal } from "@/components/ui/RouteModal";
import { ArticleHero } from "@/components/sections/articles/ArticleHero";
import { articleGrid, articleList, featuredArticle, articleCategoryIcons } from "@/lib/data";
import { getPageSections } from "@/lib/cms/queries";
import { findItem } from "@/lib/cms/helpers";

const allArticles = [featuredArticle, ...articleList, ...articleGrid];

const categoryClass: Record<string, string> = {
  digestive: "border-brand-rose/40 bg-brand-rose/20 text-brand-ink",
  nutrition: "border-brand-gold/40 bg-brand-gold/20 text-brand-ink",
  prevention: "border-brand-primary/40 bg-brand-primary/20 text-brand-ink",
  endoscopy: "border-brand-light/40 bg-brand-light/20 text-brand-ink",
};

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function ArticleModal({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = allArticles.find((a) => a.key === slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: "articlesPage.section" });
  const title = t(`items.${slug}.title`);
  const paragraphs = t(`items.${slug}.content`).split("\n\n");

  const sections = await getPageSections("articles");
  const items = sections.find((s) => s.section_key === "articles_section")?.items ?? [];
  const imageUrl = findItem(items, slug)?.image_url;

  const CategoryIcon = articleCategoryIcons[article.category as keyof typeof articleCategoryIcons];
  const categoryLabel = t(`categories.${article.category}`);

  return (
    <ArticleRouteModal closeLabel={t("closeAria")} fallbackHref="/articles">
      <ArticleHero slug={slug} src={imageUrl} alt={title} className="" iconClassName="size-14" />

      <span
        className={`glass mt-5 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${categoryClass[article.category] ?? categoryClass.endoscopy}`}
      >
        <CategoryIcon className="size-3.5" />
        {categoryLabel}
      </span>

      <h3 className="mt-4 text-xl font-extrabold leading-snug text-brand-ink sm:text-2xl">{title}</h3>

      <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink-muted">
        <Clock className="size-3.5" />
        {article.readTime} {t("readTimeLabel")}
      </p>

      <div className="mt-6 space-y-4">
        {paragraphs.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-brand-ink-muted sm:text-base">
            {paragraph}
          </p>
        ))}
      </div>
    </ArticleRouteModal>
  );
}
