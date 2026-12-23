import { notFound } from "next/navigation";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import HomeTitle from "./Components/HomeTitle";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return getPageMetadata(locale, "Home");
};

const Home = async ({ params }: LocaleRouteProps) => {
  // Derived/Memorized
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  // Render
  return (
    <main className="flex min-h-[100svh] w-full items-center justify-center px-4 pb-12 pt-24 sm:px-8 sm:pb-16 sm:pt-32">
      <HomeTitle locale={locale} />
    </main>
  );
};

export default Home;
