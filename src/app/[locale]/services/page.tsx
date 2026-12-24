import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageAlternates } from "@/lib/seo";
import { serviceCategories } from "@/lib/data";
import { getSiteUrl } from "@/lib/site-url";
import { ServicesContent } from "./ServicesContent";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: pageAlternates(locale, "/services"),
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "servicesPage.categoryDetails" });
  const siteUrl = await getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Dr. Mohamed Sami",
    url: `${siteUrl}/${locale}/services`,
    medicalSpecialty: ["Gastroenterology", "Hepatology", "Endoscopy"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Medical services",
      itemListElement: serviceCategories.map((c) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: t(`${c.key}.title`),
          description: t(`${c.key}.description`),
          url: `${siteUrl}/${locale}/services#${c.anchor}`,
        },
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServicesContent />
    </>
  );
}
