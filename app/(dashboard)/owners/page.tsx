import { listOwners, listProperties } from "@/lib/data";
import { OwnersTable } from "./owners-table";

export default function OwnersPage() {
  const owners = listOwners();
  const properties = listProperties();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Owners</h1>
        <p className="text-sm text-muted-foreground">
          {owners.length} property owners in your network
        </p>
      </div>
      <OwnersTable owners={owners} properties={properties} />
    </div>
  );
}
