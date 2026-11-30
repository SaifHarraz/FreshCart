import type { HeaderUser } from "../types";

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "facebook" | "twitter" | "instagram" | "youtube";
}

export interface FooterProps {
  user?: HeaderUser | null;
}

export interface FooterLinkColumnProps {
  title: string;
  links: FooterLink[];
}
