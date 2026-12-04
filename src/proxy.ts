import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import { startsWith } from "zod";
 const protectedRoutes = [
  "/profile",
  "/profile/edit",
  "/addresses",
  "/wishlist",
  "/cart",
  "/checkout",
  "/orders",
];
const authRoutes = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
];
export default async function proxy(request:NextRequest) {
    // conditions for routing 
  const {pathname}=request.nextUrl   
  const token=await getToken({ req: request ,secret:process.env.NEXTAUTH_SECRET, secureCookie: process.env.NODE_ENV === "production" })       
  
  // redirect to login 
      if (!token && protectedRoutes.some((path)=> path.startsWith(pathname))) {
         return NextResponse.redirect(new URL("/login", request.url))
      } 
   // redirect home 
      if (token && authRoutes.some((path) => path.startsWith(pathname))) {
        return NextResponse.redirect(new URL("/", request.url));
      }

   // green way 
      return NextResponse.next()
    }  
    export const config = {
matcher: [
  "/profile/:path*",
  "/addresses/:path*",
  "/wishlist/:path*",
  "/cart/:path*",
  "/checkout/:path*",
  "/orders/:path*",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
],
};   
