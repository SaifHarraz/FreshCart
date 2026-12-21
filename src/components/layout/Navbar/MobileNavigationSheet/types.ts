import type { HeaderNavItem, HeaderUser } from "../../types";

export interface MobileNavigationSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: Pick<HeaderUser, "name"> | null;
  navItems: HeaderNavItem[];
  supportHref: string;
  onLogout?: () => void;
  onSearch?: (query: string) => void;
}