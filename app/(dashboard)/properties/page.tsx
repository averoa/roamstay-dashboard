import { listBlockedDates, listOwners, listProperties } from "@/lib/data";
import type { BlockedDate } from "@/lib/types";
import { PropertiesTable } from "./properties-table";

export default function PropertiesPage() {
  const properties = listProperties();
  const owners = listOwners();

  const blockedDatesByProperty: Record<string, BlockedDate[]> = {};
  for (const p of properties) {
    blockedDatesByProperty[p.id] = listBlockedDates(p.id);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Properties</h1>
        <p className="text-sm text-muted-foreground">
          {properties.length} listings across your portfolio
        </p>
      </div>
      <PropertiesTable
        properties={properties}
        owners={owners}
        blockedDatesByProperty={blockedDatesByProperty}
      />
    </div>
  );
}
