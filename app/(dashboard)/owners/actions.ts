"use server";

import { revalidatePath } from "next/cache";

import { createOwner, deleteOwner, updateOwner } from "@/lib/data";
import type { Owner } from "@/lib/types";

function parse(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    country: String(formData.get("country") ?? "").trim(),
    status: String(formData.get("status") ?? "active") as Owner["status"],
    payoutMethod: String(
      formData.get("payoutMethod") ?? "bank"
    ) as Owner["payoutMethod"],
  };
}

export async function createOwnerAction(formData: FormData) {
  const data = parse(formData);
  if (!data.name || !data.email) {
    return { error: "Name and email are required." };
  }
  createOwner(data);
  revalidatePath("/owners");
  revalidatePath("/");
  return { success: true };
}

export async function updateOwnerAction(id: string, formData: FormData) {
  const data = parse(formData);
  if (!data.name || !data.email) {
    return { error: "Name and email are required." };
  }
  updateOwner(id, data);
  revalidatePath("/owners");
  revalidatePath("/");
  return { success: true };
}

export async function deleteOwnerAction(id: string) {
  deleteOwner(id);
  revalidatePath("/owners");
  revalidatePath("/");
  return { success: true };
}
