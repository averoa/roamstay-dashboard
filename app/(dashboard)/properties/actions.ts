"use server";

import { revalidatePath } from "next/cache";

import {
  addBlockedDate,
  createProperty,
  deleteProperty,
  removeBlockedDate,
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

export async function addBlockedDateAction(formData: FormData) {
  const propertyId = String(formData.get("propertyId") ?? "").trim();
  const startDate = String(formData.get("startDate") ?? "").trim();
  const endDate = String(formData.get("endDate") ?? "").trim();
  const reason = String(formData.get("reason") ?? "").trim();

  if (!propertyId || !startDate || !endDate || !reason) {
    return { error: "All fields are required." };
  }
  // Validate ISO YYYY-MM-DD format
  const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoDatePattern.test(startDate) || !isoDatePattern.test(endDate)) {
    return { error: "Dates must be in YYYY-MM-DD format." };
  }
  if (endDate < startDate) {
    return { error: "End date must be on or after start date." };
  }

  addBlockedDate({ propertyId, startDate, endDate, reason });
  revalidatePath("/properties");
  return { success: true };
}

export async function removeBlockedDateAction(blockedDateId: string) {
  removeBlockedDate(blockedDateId);
  revalidatePath("/properties");
  return { success: true };
}
