"use client";

import { useEffect, useRef, useState } from "react";

type LazyIframeProps = {
  src: string;
  title: string;
  className?: string;
};

// The browser's own loading="lazy" still starts third-party embeds (Google
// Maps pulls ~500KB of JS) as soon as they are within a screen or two of the
// viewport, which on short pages is immediately. This waits until the visitor
// actually scrolls close to the map.
export function LazyIframe({ src, title, className }: LazyIframeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {visible && (
        <iframe
          title={title}
          src={src}
          className="size-full"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
