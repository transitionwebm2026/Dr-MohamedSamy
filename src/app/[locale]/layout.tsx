import type { Metadata, Viewport } from "next";
import { Montserrat, Tajawal } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CallButton } from "@/components/layout/CallButton";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteSettingsProvider } from "@/components/layout/SiteSettingsProvider";
import { getLayoutData } from "@/lib/cms/layout";
import { getSiteUrl } from "@/lib/site-url";
import { siteConfig } from "@/lib/site-config";

// "DG Tebian" is not available as a web font; Tajawal is used as the
// production-ready Arabic typeface it was requested as a fallback for.
const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  // Only the weights actually used by `font-*` utility classes in this
  // codebase (300/900 were loaded but never referenced anywhere).
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The public Supabase client (src/lib/supabase/public.ts) no longer touches
// cookies(), so these pages can be cached instead of re-querying on every
// request. The admin's save actions call revalidatePath("/", "layout") to
// invalidate this instantly on edit; this interval is just a safety net for
// data changed outside the dashboard (e.g. directly in Supabase).
export const revalidate = 60;

export const viewport: Viewport = {
  themeColor: "#290b4c",
  colorScheme: "dark",
};

type Props = {
  children: React.ReactNode;
  modal: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });
  const siteUrl = await getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${t("name")} | ${t("title")}`,
      template: `%s | ${t("name")}`,
    },
    description: t("description"),
    keywords: [
      "دكتور محمد سامي",
      "استشاري جهاز هضمي",
      "دكتور كبد",
      "منظار معدة",
      "منظار قولون",
      "Gastroenterology",
      "Hepatology",
      "Endoscopy",
    ],
    authors: [{ name: t("name") }],
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      url: siteUrl,
      title: `${t("name")} | ${t("title")}`,
      description: t("description"),
      siteName: t("name"),
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: `${t("name")} | ${t("title")}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t("name")} | ${t("title")}`,
      description: t("description"),
      images: ["/opengraph-image.jpg"],
    },
    alternates: {
      canonical: siteUrl,
      languages: { ar: "/ar", en: "/en" },
    },
    // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the code from Google
    // Search Console (Settings > Ownership verification > HTML tag) to
    // turn this on — no code change needed, just the env var + rebuild.
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}

export default async function LocaleLayout({ children, modal, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "site" });
  const dir = locale === "ar" ? "rtl" : "ltr";
  const { settings, navbar, footer, locations } = await getLayoutData(locale);
  const siteUrl = await getSiteUrl();

  // Only the namespaces that client components read via useTranslations() are
  // serialized into the page; everything else renders on the server. Sending the
  // whole catalogue bloated every page's HTML by tens of KB.
  const all = (await getMessages()) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const clientMessages = {
    nav: all.nav,
    site: all.site,
    about: all.about,
    aboutPage: { video: all.aboutPage?.video },
    contactPage: { form: all.contactPage?.form },
    servicesPage: { categories: all.servicesPage?.categories },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${siteUrl}/#physician`,
    name: t("nameEn"),
    alternateName: t("name"),
    medicalSpecialty: ["Gastroenterology", "Hepatology", "Endoscopy"],
    description: t("description"),
    url: siteUrl,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: t("address"),
      addressCountry: "EG",
    },
    sameAs: settings.socials.map((s) => s.href),
  };

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${tajawal.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        {/*
          Sends any *.vercel.app visitor (old links, bookmarks, deployment
          previews) to the real domain. Done client-side, not via
          next.config.js redirects() or vercel.json: redirects() isn't
          available under output: 'export', and Vercel's Next.js framework
          routing was found to take priority over vercel.json redirects for
          already-exported pages, so that rule silently never fired. This
          runs regardless of which layer serves the page.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(location.hostname.endsWith(".vercel.app")){location.replace(${JSON.stringify(siteConfig.url)}+location.pathname+location.search)}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`flex min-h-full flex-col overflow-x-clip ${locale === "ar" ? "font-tajawal" : "font-montserrat"}`}
      >
        <NextIntlClientProvider messages={clientMessages}>
          <SiteSettingsProvider value={settings}>
            <ScrollToTop />
            <Navbar data={navbar} />
            <main className="flex-1">{children}</main>
            <Footer data={footer} settings={settings} locations={locations} />
            <div className="fixed bottom-4 left-4 z-40 flex flex-col items-center gap-2.5 sm:bottom-6 sm:left-6 sm:gap-3">
              <WhatsAppButton href={settings.whatsapp} />
              <CallButton phone={settings.phone} />
            </div>
            {modal}
          </SiteSettingsProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
