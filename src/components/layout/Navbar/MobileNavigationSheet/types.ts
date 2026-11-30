import type { HeaderNavItem } from "../../types";

export interface MobileNavigationSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: { name: string } | null;
  navItems: HeaderNavItem[];
  supportHref: string;
  onLogout?: () => void;
  onSearch?: (query: string) => void;
}
