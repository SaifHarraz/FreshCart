"use client";

import { Suspense } from "react";
import { signOut, useSession } from "next-auth/react";

import Navbar from "../Navbar/Navbar";
import TopInfoBar from "../TopInfoBar/TopInfoBar";
import type { SiteHeaderProps } from "../types";

export default function SiteHeader(props: SiteHeaderProps) {
  const { data: session, status } = useSession();

  const user = session?.user
    ? {
        name: session.user.name ?? "My Account",
        email: session.user.email ?? undefined,
            }
    : null;

  function signoutHandler() {
    signOut({ callbackUrl: "/" });
  }

  return (
    <>
      <TopInfoBar
        user={user}
        sessionStatus={status}
        onLogout={signoutHandler}
      />

      <Suspense fallback={<div className="h-16 bg-white shadow-sm lg:h-18" />}>
        <Navbar
          {...props}
          sessionStatus={status}
          onLogout={signoutHandler}
          user={user}
        />
      </Suspense>
    </>
  );
}