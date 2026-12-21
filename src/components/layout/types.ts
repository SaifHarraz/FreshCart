
import type { ReactNode } from "react";

export type SessionStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated";

export interface HeaderUser {
  name: string;
  email?: string;
  avatarUrl?: string;
}

export interface HeaderLink {
  label: string;
  href: string;
}

export interface HeaderNavItem extends HeaderLink {
  children?: HeaderLink[];
}

export interface HeaderActionProps {
  href: string;
  label: string;
  icon: ReactNode;
  count?: number;
  tone?: "danger";
}

export interface PromoItem {
  id: string;
  label: string;
  icon: "truck" | "gift";
}

export interface ContactItem {
  label: string;
  href: string;
}

export interface TopInfoBarData {
  promotions: PromoItem[];
  phone: ContactItem;
  email: ContactItem;
}

export interface TopInfoBarProps {
  user?: HeaderUser | null;
  sessionStatus: SessionStatus;
  onLogout?: () => void;
}

export interface NavbarProps {
  user?: HeaderUser | null;
  sessionStatus: SessionStatus;
  navItems?: HeaderNavItem[];
  categories?: HeaderLink[];
  cartCount?: number;
  wishlistCount?: number;
  supportHref?: string;
  onLogout?: () => void;
  onSearch?: (query: string) => void;
}

export type SiteHeaderProps = Omit<
  NavbarProps,
  "user" | "sessionStatus" | "onLogout"
>;

export type PromoMessagesProps = { items: PromoItem[] };
export type ContactLinksProps = { phone: ContactItem; email: ContactItem };
export type AccountLinksProps = {
  sessionStatus: SessionStatus;
  user?: HeaderUser | null;
  onSignOut?: () => void;
};
export type SearchBarProps = { onSearch?: (query: string) => void };
export type NavigationLinksProps = {
  items: HeaderNavItem[];
  mobile?: boolean;
  onNavigate?: () => void;
};
export type AccountMenuProps = { user: HeaderUser; onLogout?: () => void };
