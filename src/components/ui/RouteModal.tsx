"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

function useCloseOnEscapeAndLockScroll(close: () => void) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close]);
}

type ModalProps = {
  children: React.ReactNode;
  closeLabel: string;
  // This modal only ever mounts via a same-tab client-side navigation (a
  // hard load/refresh of this URL renders the full page instead), so the
  // list page is normally one entry back in history. The fallback only
  // matters if this tab somehow has no earlier entry to return to.
  fallbackHref: string;
};

function useCloseModal(fallbackHref: string) {
  const router = useRouter();
  return () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };
}

// Same chrome as the article popup previously inlined in ArticlesSection —
// now lives behind an intercepted route (/articles/[slug]) so it carries a
// real, shareable, indexable URL instead of client-only state.
export function ArticleRouteModal({ children, closeLabel, fallbackHref }: ModalProps) {
  const close = useCloseModal(fallbackHref);
  useCloseOnEscapeAndLockScroll(close);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={close}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-surface/90 p-4 backdrop-blur-md"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-2xl">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            close();
          }}
          className="glass absolute -top-4 z-10 flex size-10 items-center justify-center rounded-full text-brand-ink ltr:-end-4 rtl:-end-4"
          aria-label={closeLabel}
        >
          <X className="size-5" />
        </button>

        <div className="glass-strong max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

// Same chrome as the shared VideoModal lightbox previously driven by client
// state — now lives behind an intercepted route (/videos/[slug]) so it
// carries a real, shareable, indexable URL instead of client-only state.
export function VideoRouteModal({ children, closeLabel, fallbackHref }: ModalProps) {
  const close = useCloseModal(fallbackHref);
  useCloseOnEscapeAndLockScroll(close);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={close}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        aria-label={closeLabel}
        className="glass absolute end-4 top-4 z-10 flex size-11 items-center justify-center rounded-full text-white sm:end-6 sm:top-6"
      >
        <X className="size-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-4xl flex-col items-center gap-4 p-4 sm:p-10"
      >
        {children}
      </div>
    </div>
  );
}
