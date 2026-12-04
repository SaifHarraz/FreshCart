import Link from "next/link";
import {
  LogOut,
  UserRound,
  UserPlus,
} from "lucide-react";

import type { HeaderUser } from "../../types";
import { Spinner } from "@/components/ui/spinner";

type AccountLinksProps = {
  sessionStatus: "loading" | "authenticated" | "unauthenticated";
  user?: HeaderUser | null;
  onSignOut?: () => void;
};

export function AccountLinks({
  sessionStatus,
  user,
  onSignOut,
}: AccountLinksProps) {
  return (
    <div className="flex items-center gap-4">
      {sessionStatus === "loading" ? (
        <Spinner />
      ) : sessionStatus === "authenticated" ? (
        <>
          <Link
            href="/profile"
            className="flex items-center gap-1.5 text-white/80 transition-colors hover:text-primary"
          >
            <UserRound className="size-3.5" />
            <span>{user?.name ?? "My Account"}</span>
          </Link>

          <button
            type="button"
            onClick={onSignOut}
            className="flex items-center gap-1.5 text-white/80 transition-colors hover:text-red-500 disabled:cursor-not-allowed"
          >
            <LogOut className="size-3.5" />
            <span>Sign Out</span>
          </button>
        </>
      ) : (
        <>
          <Link
            href="/login"
            className="flex items-center gap-1.5 text-white/80 transition-colors hover:text-primary"
          >
            <UserRound className="size-3.5" />
            <span>Sign In</span>
          </Link>

          <Link
            href="/signup"
            className="flex items-center gap-1.5 text-white/80 transition-colors hover:text-primary"
          >
            <UserPlus className="size-3.5" />
            <span>Sign Up</span>
          </Link>
        </>
      )}
    </div>
  );
}