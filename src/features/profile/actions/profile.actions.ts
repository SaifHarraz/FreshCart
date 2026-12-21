"use server";

import { revalidatePath } from "next/cache";
import { getApiToken } from "@/lib/server-utils/get-api-token";
import { changePasswordSchema, profileSchema } from "@/features/profile/schemas/profile.schema";
import type { ChangePasswordFormValues, ProfileFormValues } from "@/features/profile/types/profile.types";
import type { ActionResult } from "@/types/action-result";
import { changePassword as changePasswordService, updateProfile as updateProfileService } from "../services/profile.service";

function validationResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): ActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(
      error.issues.map(({ path, message }) => [path[0], message]),
    ),
  };
}

async function getToken() {
  const token = await getApiToken();
  if (!token) throw new Error("Please sign in to continue.");
  return token;
}

export async function updateProfile(values: ProfileFormValues): Promise<ActionResult> {
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const result = await updateProfileService(await getToken(), parsed.data);
    revalidatePath("/profile");
    revalidatePath("/profile/settings");
    return { success: true, message: result.message ?? "Your profile was updated successfully." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to update your profile. Please try again." };
  }
}

export async function changePassword(values: ChangePasswordFormValues): Promise<ActionResult> {
  const parsed = changePasswordSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const result = await changePasswordService(await getToken(), parsed.data);
    return { success: true, message: result.message ?? "Your password was updated successfully." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to update your password. Please try again." };
  }
}
