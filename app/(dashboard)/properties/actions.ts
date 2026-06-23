"use server";

import { revalidatePath } from "next/cache";

import {
  createProperty,
  deleteProperty,
  updateProperty,
} from "@/lib/data";
import type { PropertyStatus, PropertyType } from "@/lib/types";

function parse(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    type: String(formData.get("type") ?? "apartment") as PropertyType,
    status: String(formData.get("status") ?? "active") as PropertyStatus,
    city: String(formData.get("city") ?? "").trim(),
    country: String(formData.get("country") ?? "").trim(),
    ownerId: String(formData.get("ownerId") ?? ""),
    bedrooms: Number(formData.get("bedrooms") ?? 0),
    bathrooms: Number(formData.get("bathrooms") ?? 0),
    maxGuests: Number(formData.get("maxGuests") ?? 0),
    pricePerNight: Number(formData.get("pricePerNight") ?? 0),
  };
}

export async function createPropertyAction(formData: FormData) {
  const data = parse(formData);
  if (!data.name || !data.city) {
    return { error: "Name and city are required." };
  }
  createProperty(data);
  revalidatePath("/properties");
  revalidatePath("/");
  return { success: true };
}

export async function updatePropertyAction(id: string, formData: FormData) {
  const data = parse(formData);
  if (!data.name || !data.city) {
    return { error: "Name and city are required." };
  }
  updateProperty(id, data);
  revalidatePath("/properties");
  revalidatePath("/");
  return { success: true };
}

export async function deletePropertyAction(id: string) {
  deleteProperty(id);
  revalidatePath("/properties");
  revalidatePath("/");
  return { success: true };
}
