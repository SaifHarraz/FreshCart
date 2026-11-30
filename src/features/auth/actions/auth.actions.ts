"use server";

import { cookies } from "next/headers";
import { apiRequest, ApiRequestError, getApiMessage } from "@/lib/api/api-client";
import { signin as signinService } from "../services/auth.service";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  verifyCodeSchema,
  type AuthActionResult,
  type ForgotPasswordFormValues,
  type LoginFormValues,
  type ResetPasswordFormValues,
  type VerifyCodeFormValues,
} from "../schemas/auth.schemas";

function validationResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): AuthActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(
      error.issues.flatMap((issue) => {
        const key = issue.path[0];
        return typeof key === "string" ? [[key, issue.message]] : [];
      }),
    ),
  };
}

function requestResult(error: unknown): AuthActionResult {
  if (error instanceof ApiRequestError) {
    return {
      success: false,
      message: error.message,
      fieldErrors: error.fieldErrors,
    };
  }
  return { success: false, message: "Unable to complete the request. Please try again." };
}

export async function signin(values: LoginFormValues): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);

  const { email, password, keepSignedIn } = parsed.data;
  try {
    const payload = await signinService(email, password);

    // The published docs omit the response schema, so accept both token envelopes.
    const token =
      payload && typeof payload === "object" && "token" in payload
        ? (payload as { token?: unknown }).token
        : payload && typeof payload === "object" && "data" in payload &&
            payload.data && typeof payload.data === "object" && "token" in payload.data
          ? (payload.data as { token?: unknown }).token
        : undefined;
    if (typeof token !== "string" || !token) {
      return {
        success: false,
        message: "The sign-in response did not include a usable token.",
      };
    }

    const cookieStore = await cookies();
    cookieStore.set("freshcart-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      ...(keepSignedIn ? { maxAge: 60 * 60 * 24 * 30 } : {}),
    });
    return { success: true, message: getApiMessage(payload, "Signed in successfully.") };
  } catch (error) {
    return requestResult(error);
  }
}

export async function requestPasswordReset(
  values: ForgotPasswordFormValues,
): Promise<AuthActionResult> {
  const parsed = forgotPasswordSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const payload = await apiRequest("/auth/forgotPasswords", {
      method: "POST",
      body: parsed.data,
    });
    return { success: true, message: getApiMessage(payload, "A reset code was sent to your email.") };
  } catch (error) {
    return requestResult(error);
  }
}

export async function verifyPasswordResetCode(
  values: VerifyCodeFormValues,
): Promise<AuthActionResult> {
  const parsed = verifyCodeSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const payload = await apiRequest("/auth/verifyResetCode", {
      method: "POST",
      body: parsed.data,
    });
    return { success: true, message: getApiMessage(payload, "Your reset code was verified.") };
  } catch (error) {
    return requestResult(error);
  }
}

export async function resetPassword(
  values: ResetPasswordFormValues,
): Promise<AuthActionResult> {
  const parsed = resetPasswordSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  const { email, newPassword } = parsed.data;
  try {
    const payload = await apiRequest("/auth/resetPassword", {
      method: "PUT",
      body: { email, newPassword },
    });
    return { success: true, message: getApiMessage(payload, "Your password was updated. You can sign in.") };
  } catch (error) {
    return requestResult(error);
  }
}
