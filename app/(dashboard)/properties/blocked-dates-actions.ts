"use server";

import { revalidatePath } from "next/cache";

import { addBlockedDate, removeBlockedDate } from "@/lib/data";

export async function addBlockedDateAction(
  propertyId: string,
  formData: FormData
) {
  const startDate = String(formData.get("startDate") ?? "").trim();
  const endDate = String(formData.get("endDate") ?? "").trim();
  const reason = String(formData.get("reason") ?? "").trim();

  if (!startDate || !endDate || !reason) {
    return { error: "All fields are required." };
  }
  if (endDate < startDate) {
    return { error: "End date must be on or after the start date." };
  }

  addBlockedDate({ propertyId, startDate, endDate, reason });
  revalidatePath("/properties");
  return { success: true };
}

export async function removeBlockedDateAction(id: string) {
  removeBlockedDate(id);
  revalidatePath("/properties");
  return { success: true };
}
