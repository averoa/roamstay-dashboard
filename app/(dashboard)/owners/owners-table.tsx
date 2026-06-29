"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Pencil, Plus, Search, Trash2, User } from "lucide-react";
import { toast } from "sonner";

import type { Owner, Property } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { deleteOwnerAction } from "./actions";
import { OwnerDialog } from "./owner-dialog";
import { OwnerDetailDialog } from "./owner-detail-dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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

export function OwnersTable({
  owners,
  properties,
}: {
  owners: Owner[];
  properties: Property[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Owner | null>(null);
  const [deleting, setDeleting] = useState<Owner | null>(null);
  const [detailOwner, setDetailOwner] = useState<Owner | null>(null);

  const propertyCount = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of properties) {
      counts.set(p.ownerId, (counts.get(p.ownerId) ?? 0) + 1);
    }
    return (id: string) => counts.get(id) ?? 0;
  }, [properties]);

  const filtered = owners.filter((o) => {
    const q = query.toLowerCase();
    return (
      o.name.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q) ||
      o.city.toLowerCase().includes(q) ||
      o.country.toLowerCase().includes(q)
    );
  });

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(o: Owner) {
    setEditing(o);
    setDialogOpen(true);
  }

  async function confirmDelete() {
    if (!deleting) return;
    await deleteOwnerAction(deleting.id);
    toast.success("Owner deleted");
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
            placeholder="Search owners…"
            className="pl-8"
          />
        </div>
        <Button onClick={openCreate}>
          <Plus />
          Add owner
        </Button>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Owner</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              <TableHead>Listings</TableHead>
              <TableHead className="hidden lg:table-cell">Payout</TableHead>
              <TableHead className="hidden lg:table-cell">Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No owners found.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((o) => (
              <TableRow key={o.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={o.avatarUrl} alt={o.name} />
                      <AvatarFallback>
                        {o.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{o.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {o.email}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <p className="text-sm">{o.city}</p>
                  <p className="text-xs text-muted-foreground">{o.country}</p>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{propertyCount(o.id)}</Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell capitalize text-sm">
                  {o.payoutMethod}
                </TableCell>
                <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                  {formatDate(o.joinedAt)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={o.status} />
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
                      <DropdownMenuItem onClick={() => setDetailOwner(o)}>
                        <User />
                        View details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => openEdit(o)}>
                        <Pencil />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setDeleting(o)}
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

      <OwnerDetailDialog
        open={Boolean(detailOwner)}
        onOpenChange={(o) => !o && setDetailOwner(null)}
        owner={detailOwner}
        properties={properties}
      />

      <OwnerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        owner={editing}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(o) => !o && setDeleting(null)}
        title="Delete owner"
        description={`This will remove “${deleting?.name}” and unassign their listings.`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
