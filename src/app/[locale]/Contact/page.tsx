import { notFound } from "next/navigation";
import SocialMedias from "@/app/components/SocialMedias";
import { TRANSLATION_RESOURCES } from "@/services/i18n/config";
import { getPageMetadata } from "@/services/i18n/metadata/utils";
import type { LocaleRouteProps } from "@/services/i18n/types";
import { isLocale } from "@/services/i18n/utils";
import AnimatedContactHeader from "./Components/AnimatedContactHeader";
import { CONTACT_METHODS } from "./constants";

export const generateMetadata = async ({ params }: LocaleRouteProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return getPageMetadata(locale, "Contact");
};

const Contact = async ({ params }: LocaleRouteProps) => {
  // Translation
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const contact = TRANSLATION_RESOURCES[locale].translation.contact;

  // Derived/Memoized
  const socialMedias = CONTACT_METHODS.map((socialMedia) => {
    if (socialMedia.kind !== "email") return socialMedia;

    const subject = encodeURIComponent(contact.emailSubject);
    const body = encodeURIComponent(contact.emailBody);
    return { ...socialMedia, link: `mailto:${socialMedia.description}?subject=${subject}&body=${body}` };
  });

  // Render
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center gap-12 px-4 pb-16 pt-32 text-[var(--theme-ink)] sm:px-8 sm:pt-40">
      <AnimatedContactHeader
        locationText={contact.location}
        title={contact.title}
        description={contact.description}
      />
      <SocialMedias socialMedias={socialMedias} />
    </main>
  );
};

export default Contact;
