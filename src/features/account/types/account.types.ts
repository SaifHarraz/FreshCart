import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type AccountContentHeadingProps = {
  title: string;
  description?: ReactNode;
  icon: LucideIcon;
  action?: ReactNode;
};

export type AccountNavigationProps = { active: "addresses" | "settings" };
export type AccountProductImageProps = { src: string; alt: string; className?: string };
export type AccountPageHeroProps = { title: string; description: string; icon: LucideIcon };
