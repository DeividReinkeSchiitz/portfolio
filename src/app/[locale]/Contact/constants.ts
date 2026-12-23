import type { SocialMedia } from "@/app/components/SocialMedias/types";

export const CONTACT_METHODS: readonly SocialMedia[] = [
  {
    kind: "profile",
    name: "LinkedIn",
    description: "deividrs",
    icon: "/linkedin.svg",
    link: "https://www.linkedin.com/in/deividrs/",
  },
  {
    kind: "profile",
    name: "Instagram",
    description: "_deivid.rs_",
    icon: "/instagram.svg",
    link: "https://www.instagram.com/_deivid.rs_/",
  },
  {
    kind: "profile",
    name: "GitHub",
    description: "DeividReinkeSchiitz",
    icon: "/github.svg",
    link: "https://github.com/DeividReinkeSchiitz",
  },
  {
    kind: "email",
    name: "Email",
    description: "deivid@schiitz.com",
    link: "mailto:deivid@schiitz.com?subject=Hello&body=I%20wanted%20to%20reach%20out.",
  },
];
