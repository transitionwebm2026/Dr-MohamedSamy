import { useTranslations } from "next-intl";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ContactCTA() {
  const t = useTranslations("contactPage.cta");

  return (
    <ClosingCTA
      title={t("title")}
      titleHighlight={t("titleHighlight")}
      description={t("description")}
      contactLabel={t("contactUs")}
      contactHref="tel"
      whatsappLabel={t("whatsapp")}
    />
  );
}
