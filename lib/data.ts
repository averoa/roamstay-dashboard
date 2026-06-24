import type { BlockedDate, Owner, Property } from "@/lib/types";

// In-memory data store. Persists for the lifetime of the server process.
// Seeded with realistic sample data so the dashboard feels production-like.

declare global {
  // eslint-disable-next-line no-var
  var __roamstayStore:
    | { owners: Owner[]; properties: Property[]; blockedDates: BlockedDate[] }
    | undefined;
}

function seed(): { owners: Owner[]; properties: Property[]; blockedDates: BlockedDate[] } {
  const owners: Owner[] = [
    {
      id: "own_1",
      name: "Amelia Carter",
      email: "amelia.carter@gmail.com",
      phone: "+1 415 555 0182",
      city: "San Francisco",
      country: "United States",
      status: "active",
      payoutMethod: "bank",
      avatarUrl: "https://i.pravatar.cc/150?img=47",
      joinedAt: "2023-02-14",
    },
    {
      id: "own_2",
      name: "Liam Nguyen",
      email: "liam.nguyen@outlook.com",
      phone: "+61 2 5550 1947",
      city: "Sydney",
      country: "Australia",
      status: "active",
      payoutMethod: "stripe",
      avatarUrl: "https://i.pravatar.cc/150?img=12",
      joinedAt: "2023-06-03",
    },
    {
      id: "own_3",
      name: "Sofia Rossi",
      email: "sofia.rossi@gmail.com",
      phone: "+39 06 5550 2231",
      city: "Rome",
      country: "Italy",
      status: "pending",
      payoutMethod: "paypal",
      avatarUrl: "https://i.pravatar.cc/150?img=32",
      joinedAt: "2024-01-21",
    },
    {
      id: "own_4",
      name: "Noah Williams",
      email: "noah.williams@yahoo.com",
      phone: "+44 20 5550 8841",
      city: "London",
      country: "United Kingdom",
      status: "active",
      payoutMethod: "bank",
      avatarUrl: "https://i.pravatar.cc/150?img=15",
      joinedAt: "2022-11-09",
    },
    {
      id: "own_5",
      name: "Yuki Tanaka",
      email: "yuki.tanaka@gmail.com",
      phone: "+81 3 5550 7712",
      city: "Tokyo",
      country: "Japan",
      status: "suspended",
      payoutMethod: "stripe",
      avatarUrl: "https://i.pravatar.cc/150?img=45",
      joinedAt: "2023-09-17",
    },
  ];

  const properties: Property[] = [
    {
      id: "prop_1",
      name: "Sunlit Marina Loft",
      type: "apartment",
      status: "active",
      city: "San Francisco",
      country: "United States",
      bedrooms: 2,
      bathrooms: 2,
      maxGuests: 4,
      pricePerNight: 245,
      rating: 4.92,
      ownerId: "own_1",
      imageUrl:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=60",
      createdAt: "2023-03-01",
    },
    {
      id: "prop_2",
      name: "Bondi Beach House",
      type: "house",
      status: "active",
      city: "Sydney",
      country: "Australia",
      bedrooms: 4,
      bathrooms: 3,
      maxGuests: 8,
      pricePerNight: 410,
      rating: 4.88,
      ownerId: "own_2",
      imageUrl:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60",
      createdAt: "2023-07-12",
    },
    {
      id: "prop_3",
      name: "Trastevere Garden Villa",
      type: "villa",
      status: "maintenance",
      city: "Rome",
      country: "Italy",
      bedrooms: 5,
      bathrooms: 4,
      maxGuests: 10,
      pricePerNight: 620,
      rating: 4.75,
      ownerId: "own_3",
      imageUrl:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=60",
      createdAt: "2024-02-02",
    },
    {
      id: "prop_4",
      name: "Notting Hill Studio",
      type: "studio",
      status: "active",
      city: "London",
      country: "United Kingdom",
      bedrooms: 1,
      bathrooms: 1,
      maxGuests: 2,
      pricePerNight: 180,
      rating: 4.6,
      ownerId: "own_4",
      imageUrl:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=60",
      createdAt: "2022-12-05",
    },
    {
      id: "prop_5",
      name: "Shibuya Sky Apartment",
      type: "apartment",
      status: "inactive",
      city: "Tokyo",
      country: "Japan",
      bedrooms: 2,
      bathrooms: 1,
      maxGuests: 3,
      pricePerNight: 210,
      rating: 4.81,
      ownerId: "own_5",
      imageUrl:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=60",
      createdAt: "2023-10-01",
    },
    {
      id: "prop_6",
      name: "Lake Tahoe Pine Cabin",
      type: "cabin",
      status: "active",
      city: "Lake Tahoe",
      country: "United States",
      bedrooms: 3,
      bathrooms: 2,
      maxGuests: 6,
      pricePerNight: 320,
      rating: 4.95,
      ownerId: "own_1",
      imageUrl:
        "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=800&q=60",
      createdAt: "2023-05-20",
    },
  ];

  const blockedDates: BlockedDate[] = [
    {
      id: "bd_1",
      propertyId: "prop_1",
      startDate: "2026-07-10",
      endDate: "2026-07-14",
      reason: "Owner stay",
    },
    {
      id: "bd_2",
      propertyId: "prop_1",
      startDate: "2026-08-01",
      endDate: "2026-08-05",
      reason: "Maintenance",
    },
    {
      id: "bd_3",
      propertyId: "prop_3",
      startDate: "2026-06-25",
      endDate: "2026-07-31",
      reason: "Maintenance",
    },
  ];

  return { owners, properties, blockedDates };
}

const store = globalThis.__roamstayStore ?? seed();
if (process.env.NODE_ENV !== "production") {
  globalThis.__roamstayStore = store;
}

function id(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

// ---- Owners ----

export function listOwners(): Owner[] {
  return [...store.owners].sort((a, b) => a.name.localeCompare(b.name));
}

export function getOwner(ownerId: string): Owner | undefined {
  return store.owners.find((o) => o.id === ownerId);
}

export function createOwner(data: Omit<Owner, "id" | "avatarUrl" | "joinedAt">): Owner {
  const owner: Owner = {
    ...data,
    id: id("own"),
    avatarUrl: `https://i.pravatar.cc/150?u=${encodeURIComponent(data.email)}`,
    joinedAt: new Date().toISOString().slice(0, 10),
  };
  store.owners.unshift(owner);
  return owner;
}

export function updateOwner(ownerId: string, data: Partial<Owner>): Owner | undefined {
  const owner = store.owners.find((o) => o.id === ownerId);
  if (!owner) return undefined;
  Object.assign(owner, data);
  return owner;
}

export function deleteOwner(ownerId: string): boolean {
  const before = store.owners.length;
  store.owners = store.owners.filter((o) => o.id !== ownerId);
  // Unassign properties owned by the removed owner.
  store.properties = store.properties.map((p) =>
    p.ownerId === ownerId ? { ...p, ownerId: "" } : p
  );
  return store.owners.length < before;
}

// ---- Properties ----

export function listProperties(): Property[] {
  return [...store.properties].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)
  );
}

export function getProperty(propertyId: string): Property | undefined {
  return store.properties.find((p) => p.id === propertyId);
}

export function createProperty(
  data: Omit<Property, "id" | "rating" | "imageUrl" | "createdAt">
): Property {
  const property: Property = {
    ...data,
    id: id("prop"),
    rating: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=60",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  store.properties.unshift(property);
  return property;
}

export function updateProperty(
  propertyId: string,
  data: Partial<Property>
): Property | undefined {
  const property = store.properties.find((p) => p.id === propertyId);
  if (!property) return undefined;
  Object.assign(property, data);
  return property;
}

export function deleteProperty(propertyId: string): boolean {
  const before = store.properties.length;
  store.properties = store.properties.filter((p) => p.id !== propertyId);
  // Remove any blocked dates for the deleted property.
  store.blockedDates = store.blockedDates.filter((b) => b.propertyId !== propertyId);
  return store.properties.length < before;
}

// ---- Blocked Dates ----

export function listBlockedDates(propertyId: string): BlockedDate[] {
  return store.blockedDates
    .filter((b) => b.propertyId === propertyId)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function addBlockedDate(input: Omit<BlockedDate, "id">): BlockedDate {
  const blocked: BlockedDate = { ...input, id: id("bd") };
  store.blockedDates.push(blocked);
  return blocked;
}

export function removeBlockedDate(blockedDateId: string): boolean {
  const before = store.blockedDates.length;
  store.blockedDates = store.blockedDates.filter((b) => b.id !== blockedDateId);
  return store.blockedDates.length < before;
}

// ---- Dashboard stats ----

export function getStats() {
  const properties = store.properties;
  const owners = store.owners;
  const active = properties.filter((p) => p.status === "active");
  const occupancy = properties.length
    ? Math.round((active.length / properties.length) * 100)
    : 0;
  // Estimated monthly revenue: assume ~20 booked nights/mo per active listing.
  const monthlyRevenue = active.reduce((sum, p) => sum + p.pricePerNight * 20, 0);
  const avgRating = properties.length
    ? properties.reduce((s, p) => s + p.rating, 0) / properties.length
    : 0;

  return {
    totalProperties: properties.length,
    activeProperties: active.length,
    totalOwners: owners.length,
    occupancy,
    monthlyRevenue,
    avgRating: Number(avgRating.toFixed(2)),
  };
}

export function getRevenueByMonth() {
  // Deterministic, realistic-looking 12-month trend derived from current revenue.
  const base = getStats().monthlyRevenue || 40000;
  const factors = [0.62, 0.68, 0.75, 0.82, 0.88, 0.95, 1.0, 0.98, 0.9, 0.84, 0.72, 0.8];
  const months = [
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  ];
  return months.map((month, i) => ({
    month,
    revenue: Math.round(base * factors[i]),
  }));
}

export function getBookingsByType() {
  const counts: Record<string, number> = {};
  for (const p of store.properties) {
    counts[p.type] = (counts[p.type] ?? 0) + 1;
  }
  return Object.entries(counts).map(([type, count]) => ({ type, count }));
}
