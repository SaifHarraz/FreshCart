"use server";

import {
  requestPasswordReset as requestPasswordResetService,
  resetPasswordRequest,
  signup as signupService,
  verifyPasswordResetCode as verifyPasswordResetCodeService,
} from "../services/auth.service";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signupSchema,
  verifyCodeSchema,
} from "../schemas/auth.schemas";
import type { AuthActionResult, ForgotPasswordFormValues, ResetPasswordFormValues, SignupFormValues, VerifyCodeFormValues } from "../types/auth.types";

function validationResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): AuthActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(
      error.issues.map(({ path, message }) => [path[0], message]),
    ),
  };
}

export async function signup(values: SignupFormValues): Promise<AuthActionResult> {
  const parsed = signupSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);

  try {
    return await signupService(parsed.data);
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to create your account. Please try again." };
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
