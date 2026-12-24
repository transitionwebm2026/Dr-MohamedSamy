import { useTranslations } from "next-intl";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function FinalCTA() {
  const t = useTranslations("finalCta");

  return (
    <ClosingCTA
      id="booking"
      title={t("title")}
      titleHighlight={t("titleHighlight")}
      description={t("description")}
      contactLabel={t("contactUs")}
      contactHref="tel"
      whatsappLabel={t("whatsapp")}
    />
  );
}
