import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";

export function CallButton({ phone }: { phone: string }) {
  const t = useTranslations("callButton");

  return (
    <a
      href={`tel:${phone}`}
      style={{ animationDelay: "0.5s" }}
      aria-label={t("tooltip")}
      className="animate-pop-in gradient-brand group relative flex size-12 items-center justify-center rounded-full text-white shadow-[0_10px_35px_-8px_rgba(110,75,152,0.75)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:size-14"
    >
      <Phone className="size-5 sm:size-6" />
      <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {t("tooltip")}
      </span>
    </a>
  );
}
