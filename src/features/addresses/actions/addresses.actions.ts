"use server";

import { revalidatePath } from "next/cache";
import { addAddressSchema } from "@/features/addresses/schemas/address.schema";
import type { AddAddressFormValues } from "@/features/addresses/types/address.types";
import type { ActionResult } from "@/types/action-result";
import { addAddress as addAddressService, removeAddress as removeAddressService } from "../services/addresses.service";
import { getApiToken } from "@/lib/server-utils/get-api-token";

function validationResult(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): ActionResult {
  return {
    success: false,
    message: "Please correct the highlighted fields.",
    fieldErrors: Object.fromEntries(
      error.issues.map(({ path, message }) => [path[0], message]),
    ),
  };
}



export async function addAddress(values: AddAddressFormValues): Promise<ActionResult> {
  const parsed = addAddressSchema.safeParse(values);
  if (!parsed.success) return validationResult(parsed.error);
  try {
    const result = await addAddressService(await getApiToken(), parsed.data);
    revalidatePath("/profile/addresses");
    return { success: true, message: result.message ?? "Your address was added successfully." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to save the address. Please try again." };
  }
}

export async function removeAddress(addressId: string): Promise<ActionResult> {
  if (!addressId.trim()) return { success: false, message: "Address ID is required." };
  try {
    const result = await removeAddressService(await getApiToken(), addressId);
    revalidatePath("/profile/addresses");
    return { success: true, message: result?.message ?? "Your address was removed." };
  } catch (error) {
    return { success: false, message: error instanceof Error ? error.message : "Unable to remove the address. Please try again." };
  }
}
