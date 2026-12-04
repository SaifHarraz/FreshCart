"use client";
import { Suspense } from "react";
import Navbar from "../Navbar/Navbar";
import TopInfoBar from "../TopInfoBar/TopInfoBar";
import type { NavbarProps } from "../types";
import { signOut, useSession } from "next-auth/react";

export default function SiteHeader(props: NavbarProps) {
    const {data:userData,status} = useSession();
    function SignoutHandler(){
       signOut( {callbackUrl:"/"});
    }
  return (
    <>
      <TopInfoBar
        user={userData}
        sessionStatus={status}
        onLogout={SignoutHandler}
      />

        <Suspense
        fallback={
          <div className="h-16 bg-white shadow-sm lg:h-18" />
        }
        >
        <Navbar {...props } sessionStatus={status} onLogout={SignoutHandler} user={userData} />
        </Suspense>
    </>
  );
}
