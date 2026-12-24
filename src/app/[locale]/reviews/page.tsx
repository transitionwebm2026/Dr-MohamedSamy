import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageAlternates } from "@/lib/seo";
import { patientReviews } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";
import { ReviewsContent } from "./ReviewsContent";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "reviewsPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: pageAlternates(locale, "/reviews"),
  };
}

export default async function ReviewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "reviewsPage.gallery" });
  const siteUrl = await getSiteUrl();
  const average = patientReviews.reduce((sum, r) => sum + r.rating, 0) / patientReviews.length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${siteUrl}/#physician`,
    name: "Dr. Mohamed Sami",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: average.toFixed(1),
      bestRating: "5",
      reviewCount: patientReviews.length,
    },
    review: patientReviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t(`items.${r.key}.name`) },
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: "5" },
      reviewBody: t(`items.${r.key}.text`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReviewsContent />
    </>
  );
}
