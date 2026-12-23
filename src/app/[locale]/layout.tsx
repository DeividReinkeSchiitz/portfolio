import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import SquaresBack from "@/app/components/SquaresBack";
import Gtag from "@/app/config/Gtag";
import I18nProvider from "@/app/providers/I18nProvider";
import { THEME_INIT_SCRIPT } from "@/app/theme/constants";
import { HTML_LANGUAGES, SUPPORTED_LOCALES } from "@/services/i18n/constants";
import { getSiteUrl, isLocale } from "@/services/i18n/utils";
import "../globals.css";
import type { LocaleLayoutProps } from "./types";
import { getPrivatePreviewFontStyles } from "./utils";

const raleway = localFont({
  src: "../fonts/Raleway.ttf",
  variable: "--font-raleway",
});

const righteous = localFont({
  src: "../fonts/Righteous-Regular.ttf",
  variable: "--font-righteous",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Deivid Reinke Schiitz",
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  SUPPORTED_LOCALES.map((locale) => ({ locale }));

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  // Derived/Memorized
  const { locale } = await params;

  if (!isLocale(locale)) notFound();
  const previewFontStyles = await getPrivatePreviewFontStyles();

  // Render
  return (
    <html lang={HTML_LANGUAGES[locale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {previewFontStyles && <style>{previewFontStyles}</style>}
      </head>
      <body className={`${righteous.variable} ${raleway.variable} antialiased`}>
        {process.env.NODE_ENV === "production" && <Gtag />}
        <div className="relative z-10 flex min-h-screen w-full flex-col">
          <SquaresBack />
          <I18nProvider key={locale} locale={locale}>
            <Header />
            {children}
          </I18nProvider>
        </div>
      </body>
    </html>
  );
};

export default LocaleLayout;
