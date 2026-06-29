"use client";

import { Mail, MapPin, Phone } from "lucide-react";

import type { Owner, Property } from "@/lib/types";
import { StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function OwnerDetailDialog({
  open,
  onOpenChange,
  owner,
  properties,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  owner: Owner | null;
  properties: Property[];
}) {
  if (!owner) return null;

  const ownerProperties = properties.filter((p) => p.ownerId === owner.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[560px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <Avatar className="size-10">
              <AvatarImage src={owner.avatarUrl} alt={owner.name} />
              <AvatarFallback>
                {owner.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle>{owner.name}</DialogTitle>
              <DialogDescription className="mt-0.5 capitalize">
                {owner.status} owner
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">Contact details</h3>
          <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Email</dt>
              <dd className="truncate">{owner.email}</dd>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Phone</dt>
              <dd>{owner.phone}</dd>
            </div>
            <div className="flex items-center gap-2 text-sm sm:col-span-2">
              <MapPin className="size-4 shrink-0 text-muted-foreground" />
              <dt className="sr-only">Location</dt>
              <dd>
                {owner.city}, {owner.country}
              </dd>
            </div>
          </dl>
        </section>

        <Separator />

        <section className="space-y-3">
          <h3 className="text-sm font-semibold">
            Assigned properties{" "}
            <span className="font-normal text-muted-foreground">
              ({ownerProperties.length})
            </span>
          </h3>

          {ownerProperties.length === 0 ? (
            <p className="rounded-lg border border-dashed py-6 text-center text-sm text-muted-foreground">
              No properties assigned to this owner.
            </p>
          ) : (
            <div className="rounded-xl border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ownerProperties.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell className="capitalize text-sm">{p.type}</TableCell>
                      <TableCell>
                        <StatusBadge status={p.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {p.city}, {p.country}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </section>
      </DialogContent>
    </Dialog>
  );
}
