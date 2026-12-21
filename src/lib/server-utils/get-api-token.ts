"use server"
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getApiToken() {
    const cookieStore = await cookies();
    const decodedToken = cookieStore.get("next-auth.session-token")?.value
        ?? cookieStore.get("__Secure-next-auth.session-token")?.value;
    if (!decodedToken) return null;
    const token = await decode({
        token: decodedToken,
        secret: process.env.NEXTAUTH_SECRET ?? "",
    });
    return typeof token?.ApiToken === "string" ? token.ApiToken : null;
}

export async function getUserId() {
    const cookieStore = await cookies();
    const decodedToken = cookieStore.get("next-auth.session-token")?.value
        ?? cookieStore.get("__Secure-next-auth.session-token")?.value;
    if (!decodedToken) return null;
    const token = await decode({ token: decodedToken, secret: process.env.NEXTAUTH_SECRET ?? "" });
    return typeof token?.user?.id === "string" ? token.user.id : null;
}
