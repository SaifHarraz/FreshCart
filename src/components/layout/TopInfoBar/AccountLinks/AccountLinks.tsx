import Link from "next/link";
import {
  LogOut,
  UserRound,
  UserPlus,
} from "lucide-react";

import type { AccountLinksProps } from "../../types";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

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

          <Button
            type="button"
            onClick={onSignOut}
            className="flex items-center gap-1.5 text-white/80 transition-colors hover:text-red-500 disabled:cursor-not-allowed"
          >
            <LogOut className="size-3.5" />
            <span>Sign Out</span>
          </Button>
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
