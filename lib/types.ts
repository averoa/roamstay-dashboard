export type PropertyStatus = "active" | "inactive" | "maintenance";
export type PropertyType = "apartment" | "house" | "villa" | "cabin" | "studio";

export interface Property {
  id: string;
  name: string;
  type: PropertyType;
  status: PropertyStatus;
  city: string;
  country: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  pricePerNight: number;
  rating: number;
  ownerId: string;
  imageUrl: string;
  createdAt: string;
}

export interface Owner {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  status: "active" | "pending" | "suspended";
  payoutMethod: "bank" | "paypal" | "stripe";
  avatarUrl: string;
  joinedAt: string;
}

export interface BlockedDate {
  id: string;
  propertyId: string;
  startDate: string; // ISO date YYYY-MM-DD, inclusive
  endDate: string;   // ISO date YYYY-MM-DD, inclusive
  reason: string;    // short label, e.g. "Maintenance", "Owner stay"
}
