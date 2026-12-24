import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";

export function WhatsAppButton({ href }: { href: string }) {
  const t = useTranslations("whatsapp");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: "0.6s" }}
      aria-label={t("tooltip")}
      className="animate-pop-in group relative flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#3ee083] to-brand-whatsapp text-white shadow-[0_10px_35px_-8px_rgba(37,211,102,0.75)] transition-transform duration-200 hover:scale-105 active:scale-95 sm:size-14"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-brand-whatsapp/60" />
      <FaWhatsapp className="size-5 sm:size-6" />
      <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-brand-dark px-3 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
        {t("tooltip")}
      </span>
    </a>
  );
}
