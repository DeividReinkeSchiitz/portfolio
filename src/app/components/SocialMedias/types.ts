interface ContactMethod {
  name: string;
  description: string;
  link: string;
}

export type SocialMedia = ContactMethod & (
  | { kind: "profile"; icon: string }
  | { kind: "email" }
);

export interface SocialMediasProps {
  className?: string;
  socialMedias: readonly SocialMedia[];
}
