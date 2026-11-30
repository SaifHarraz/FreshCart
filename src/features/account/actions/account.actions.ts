"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { apiRequest, ApiRequestError, getApiMessage } from "@/lib/api/api-client";
import {
  addAddressSchema,
  changePasswordSchema,
  profileSchema,
  type AccountActionResult,
  type AddAddressFormValues,
  type ChangePasswordFormValues,
  type ProfileFormValues,
} from "../schemas/account.schemas";

async function getToken() {
  const token = (await cookies()).get("freshcart-token")?.value;
  if (!token) throw new ApiRequestError("Please sign in to continue.", 401);
  return token;
}

function invalidResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): AccountActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(error.issues.flatMap((issue) => {
      const key = issue.path[0];
      return typeof key === "string" ? [[key, issue.message]] : [];
    })),
  };
}

function failedResult(error: unknown): AccountActionResult {
  if (error instanceof ApiRequestError) {
    return { success: false, message: error.message, fieldErrors: error.fieldErrors };
  }
  return { success: false, message: "Unable to complete the request. Please try again." };
}

export async function updateProfile(values: ProfileFormValues): Promise<AccountActionResult> {
  const parsed = profileSchema.safeParse(values);
  if (!parsed.success) return invalidResult(parsed.error);
  try {
    const token = await getToken();
    const payload = await apiRequest("/users/updateMe/", { method: "PUT", body: parsed.data, token });
    revalidatePath("/profile");
    return { success: true, message: getApiMessage(payload, "Your profile was updated successfully.") };
  } catch (error) {
    return failedResult(error);
  }
}

export async function changePassword(values: ChangePasswordFormValues): Promise<AccountActionResult> {
  const parsed = changePasswordSchema.safeParse(values);
  if (!parsed.success) return invalidResult(parsed.error);
  try {
    const token = await getToken();
    const payload = await apiRequest("/users/changeMyPassword", { method: "PUT", body: parsed.data, token });
    return { success: true, message: getApiMessage(payload, "Your password was updated successfully.") };
  } catch (error) {
    return failedResult(error);
  }
}

export async function addAddress(values: AddAddressFormValues): Promise<AccountActionResult> {
  const parsed = addAddressSchema.safeParse(values);
  if (!parsed.success) return invalidResult(parsed.error);
  try {
    const token = await getToken();
    const payload = await apiRequest("/addresses", { method: "POST", body: parsed.data, token });
    revalidatePath("/profile/addresses");
    return { success: true, message: getApiMessage(payload, "Your address was added successfully.") };
  } catch (error) {
    return failedResult(error);
  }
}

export async function removeAddress(addressId: string): Promise<AccountActionResult> {
  if (!addressId.trim()) return { success: false, message: "Address ID is required." };
  try {
    const token = await getToken();
    const payload = await apiRequest(`/addresses/${encodeURIComponent(addressId)}`, { method: "DELETE", token });
    revalidatePath("/profile/addresses");
    return { success: true, message: getApiMessage(payload, "Your address was removed.") };
  } catch (error) {
    return failedResult(error);
  }
}
