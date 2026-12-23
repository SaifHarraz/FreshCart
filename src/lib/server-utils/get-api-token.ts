"use server";

import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getToken() {
  const cookieStore = await cookies();

  const sessionToken =
    cookieStore.get("next-auth.session-token")?.value ??
    cookieStore.get("__Secure-next-auth.session-token")?.value;

  if (!sessionToken) return null;

  return decode({
    token: sessionToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });
}

export async function getApiToken() {
  const token = await getToken();
  return token?.ApiToken;
}

export async function getUserId() {
  const token = await getToken();
  return token?.user?.id;
}