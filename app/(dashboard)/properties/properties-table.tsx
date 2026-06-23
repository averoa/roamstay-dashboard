"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarOff, MoreHorizontal, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { BlockedDate, Owner, Property } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { deletePropertyAction } from "./actions";
import { PropertyDialog } from "./property-dialog";
import { BlockedDatesDialog } from "./blocked-dates-dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function PropertiesTable({
  properties,
  owners,
  blockedDatesByProperty,
}: {
  properties: Property[];
  owners: Owner[];
  blockedDatesByProperty: Record<string, BlockedDate[]>;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [deleting, setDeleting] = useState<Property | null>(null);
  const [blockedDatesProperty, setBlockedDatesProperty] = useState<Property | null>(null);

  const ownerName = useMemo(() => {
    const map = new Map(owners.map((o) => [o.id, o.name]));
    return (id: string) => map.get(id) ?? "Unassigned";
  }, [owners]);

  const filtered = properties.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      ownerName(p.ownerId).toLowerCase().includes(q)
    );
  });

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(p: Property) {
    setEditing(p);
    setDialogOpen(true);
  }

  function openBlockedDates(p: Property) {
    setBlockedDatesProperty(p);
  }

  async function confirmDelete() {
    if (!deleting) return;
    await deletePropertyAction(deleting.id);
    toast.success("Property deleted");
    setDeleting(null);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search listings…"
            className="pl-8"
          />
        </div>
        <Button onClick={openCreate}>
          <Plus />
          Add property
        </Button>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Listing</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead className="hidden md:table-cell">Beds / Baths</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No properties found.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div
                      className="size-10 shrink-0 rounded-md bg-cover bg-center"
                      style={{ backgroundImage: `url(${p.imageUrl})` }}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{p.name}</p>
                      <p className="text-xs capitalize text-muted-foreground">
                        {p.type} · {p.maxGuests} guests
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="text-sm">{p.city}</p>
                  <p className="text-xs text-muted-foreground">{p.country}</p>
                </TableCell>
                <TableCell className="text-sm">{ownerName(p.ownerId)}</TableCell>
                <TableCell className="hidden md:table-cell text-sm">
                  {p.bedrooms} bd · {p.bathrooms} ba
                </TableCell>
                <TableCell className="font-medium">
                  {formatCurrency(p.pricePerNight)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={p.status} />
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => openEdit(p)}>
                        <Pencil />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => openBlockedDates(p)}>
                        <CalendarOff />
                        Blocked dates
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => setDeleting(p)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PropertyDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        owners={owners}
        property={editing}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => !o && setDeleting(null)}
        title=”Delete property”
        description={`This will permanently remove “${deleting?.name}” from your portfolio.`}
        onConfirm={confirmDelete}
      />

      {blockedDatesProperty && (
        <BlockedDatesDialog
          open={Boolean(blockedDatesProperty)}
          onOpenChange={(o) => !o && setBlockedDatesProperty(null)}
          property={blockedDatesProperty}
          blockedDates={blockedDatesByProperty[blockedDatesProperty.id] ?? []}
        />
      )}
    </div>
  );
}
