import { listBlockedDates, listOwners, listProperties } from "@/lib/data";
import { PropertiesTable } from "./properties-table";

export default function PropertiesPage() {
  const properties = listProperties();
  const owners = listOwners();
  // Pre-load all blocked dates keyed by propertyId so the table can pass them
  // to the dialog without a per-property fetch round-trip.
  const blockedDatesByProperty = Object.fromEntries(
    properties.map((p) => [p.id, listBlockedDates(p.id)])
  );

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
