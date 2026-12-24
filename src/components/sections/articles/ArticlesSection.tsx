import { motion } from "@/components/ui/motion";
import { useTranslations } from "next-intl";
import { ArrowLeft, Clock, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { MediaImage } from "@/components/ui/MediaImage";
import { cn } from "@/lib/utils";
import { articleCategoryIcons, articleGrid, articleList, featuredArticle } from "@/lib/data";
import { findItem } from "@/lib/cms/helpers";
import type { DynamicItem } from "@/lib/supabase/types";

const categoryClass: Record<string, string> = {
  digestive: "border-brand-primary/40 bg-brand-primary/20 text-brand-ink",
  liver: "border-brand-rose/40 bg-brand-rose/20 text-brand-ink",
  endoscopy: "border-brand-light/40 bg-brand-light/20 text-brand-ink",
};

function CategoryBadge({ category, label, className }: { category: string; label: string; className?: string }) {
  const Icon = articleCategoryIcons[category as keyof typeof articleCategoryIcons];
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold",
        categoryClass[category],
        className,
      )}
    >
      <Icon className="size-3.5" />
      {label}
    </span>
  );
}

function ReadTime({ minutes, label }: { minutes: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink-muted">
      <Clock className="size-3.5" />
      {minutes} {label}
    </span>
  );
}

function ReadMoreLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-rose transition-colors hover:text-brand-ink"
    >
      {label}
      <ArrowLeft className="size-4 ltr:-scale-x-100" />
    </Link>
  );
}

type ArticleCardData = {
  key: string;
  icon: LucideIcon;
  category: string;
  readTime: string;
};

function ArticleCard({
  article,
  index,
  t,
  imageUrl,
}: {
  article: ArticleCardData;
  index: number;
  t: ReturnType<typeof useTranslations>;
  imageUrl?: string | null;
}) {
  return (
    <GlassCard
      glow
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col p-5 sm:p-6"
    >
      <Link href={`/articles/${article.key}`}>
        <MediaImage
          src={imageUrl}
          alt={t(`items.${article.key}.title`)}
          icon={article.icon}
          ratio="video"
        />
      </Link>
      <CategoryBadge category={article.category} label={t(`categories.${article.category}`)} className="mt-4" />
      <h4 className="mt-3 text-base font-bold text-brand-ink">{t(`items.${article.key}.title`)}</h4>
      <p className="line-clamp-3 mt-2 flex-1 text-sm leading-relaxed text-brand-ink-muted">
        {t(`items.${article.key}.excerpt`)}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ReadTime minutes={article.readTime} label={t("readTimeLabel")} />
        <ReadMoreLink label={t("readMoreLabel")} href={`/articles/${article.key}`} />
      </div>
    </GlassCard>
  );
}

export function ArticlesSection({ items = [] }: { items?: DynamicItem[] }) {
  const t = useTranslations("articlesPage.section");
  const imageFor = (key: string) => findItem(items, key)?.image_url;

  return (
    <section className="relative py-20 sm:py-28">
      <AmbientBackground />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} description={t("description")} />

        {/* Featured hero article */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glow-border glass-strong mt-14 grid overflow-hidden rounded-[2rem] lg:grid-cols-2"
        >
          <Link href={`/articles/${featuredArticle.key}`} className="h-full">
            <MediaImage
              src={imageFor(featuredArticle.key)}
              alt={t(`items.${featuredArticle.key}.title`)}
              icon={featuredArticle.icon}
              ratio="video"
              className="h-full rounded-none"
            />
          </Link>
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <CategoryBadge category={featuredArticle.category} label={t(`categories.${featuredArticle.category}`)} />
            <h3 className="mt-4 text-xl font-extrabold leading-snug text-brand-ink sm:text-2xl lg:text-3xl">
              {t(`items.${featuredArticle.key}.title`)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-ink-muted sm:text-base">
              {t(`items.${featuredArticle.key}.excerpt`)}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ReadTime minutes={featuredArticle.readTime} label={t("readTimeLabel")} />
              <ReadMoreLink label={t("readMoreLabel")} href={`/articles/${featuredArticle.key}`} />
            </div>
          </div>
        </motion.div>

        {/* 3 articles */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articleList.map((article, i) => (
            <ArticleCard key={article.key} article={article} index={i} t={t} imageUrl={imageFor(article.key)} />
          ))}
        </div>

        {/* 3 more articles */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articleGrid.map((article, i) => (
            <ArticleCard key={article.key} article={article} index={i} t={t} imageUrl={imageFor(article.key)} />
          ))}
        </div>
      </div>
    </section>
  );
}
