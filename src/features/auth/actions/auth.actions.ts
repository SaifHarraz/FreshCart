"use server";

import { cookies } from "next/headers";
import {
  requestPasswordReset as requestPasswordResetService,
  resetPasswordRequest,
  signin as signinService,
  verifyPasswordResetCode as verifyPasswordResetCodeService,
} from "../services/auth.service";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  verifyCodeSchema,
} from "../schemas/auth.schemas";
import type { AuthActionResult, ForgotPasswordFormValues, LoginFormValues, ResetPasswordFormValues, VerifyCodeFormValues } from "../types/auth.types";

function validationResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): AuthActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(
      error.issues.map(({ path, message }) => [path[0], message]),
    ),
  };
}

export async function signin(values: LoginFormValues): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);

  const { email, password, keepSignedIn } = parsed.data;
  try {
    const payload = await signinService(email, password);
    const token =
      payload && typeof payload === "object" && "token" in payload
        ? payload.token
        : payload && typeof payload === "object" && "data" in payload &&
            payload.data && typeof payload.data === "object" && "token" in payload.data
          ? payload.data.token
          : undefined;

    if (typeof token !== "string" || !token) {
      return { success: false, message: "The sign-in response did not include a usable token." };
    }

    const cookieStore = await cookies();
    cookieStore.set("freshcart-token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      ...(keepSignedIn ? { maxAge: 60 * 60 * 24 * 30 } : {}),
    });
    return {
      success: true,
      message: typeof payload.message === "string" && payload.message.trim()
        ? payload.message
        : "Signed in successfully.",
    };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to complete the request. Please try again." };
  }
}

export async function requestPasswordReset(
  values: ForgotPasswordFormValues,
): Promise<AuthActionResult> {
  const parsed = forgotPasswordSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const payload = await requestPasswordResetService(parsed.data.email);
    return { success: true, message: typeof payload.message === "string" && payload.message.trim() ? payload.message : "A reset code was sent to your email." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to complete the request. Please try again." };
  }
}

export async function verifyPasswordResetCode(
  values: VerifyCodeFormValues,
): Promise<AuthActionResult> {
  const parsed = verifyCodeSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const payload = await verifyPasswordResetCodeService(parsed.data.resetCode);
    return { success: true, message: typeof payload.message === "string" && payload.message.trim() ? payload.message : "Your reset code was verified." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to complete the request. Please try again." };
  }
}

export async function resetPassword(
  values: ResetPasswordFormValues,
): Promise<AuthActionResult> {
  const parsed = resetPasswordSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const payload = await resetPasswordRequest(parsed.data.email, parsed.data.newPassword);
    return { success: true, message: typeof payload.message === "string" && payload.message.trim() ? payload.message : "Your password was updated. You can sign in." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to complete the request. Please try again." };
  }
}
