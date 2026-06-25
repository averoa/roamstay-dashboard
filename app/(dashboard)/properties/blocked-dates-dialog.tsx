"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarOff, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { BlockedDate, Property } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { addBlockedDateAction, removeBlockedDateAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function BlockedDatesDialog({
  open,
  onOpenChange,
  property,
  blockedDates,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property: Property;
  blockedDates: BlockedDate[];
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [addPending, startAddTransition] = useTransition();
  const [removingId, setRemovingId] = useState<string | null>(null);

  function handleAdd(formData: FormData) {
    setFormError(null);
    startAddTransition(async () => {
      const result = await addBlockedDateAction(property.id, formData);
      if (result?.error) {
        setFormError(result.error);
        return;
      }
      toast.success("Blocked dates added");
      router.refresh();
    });
  }

  async function handleRemove(id: string) {
    setRemovingId(id);
    await removeBlockedDateAction(id);
    toast.success("Blocked dates removed");
    setRemovingId(null);
    router.refresh();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarOff className="size-4" />
            Blocked Dates — {property.name}
          </DialogTitle>
          <DialogDescription>
            Mark date ranges as unavailable for booking (e.g. maintenance, owner
            stay, off-season).
          </DialogDescription>
        </DialogHeader>

        {/* Existing blocked ranges */}
        <div className="space-y-2">
          {blockedDates.length === 0 ? (
            <p className="py-2 text-sm text-muted-foreground">
              No blocked dates for this property.
            </p>
          ) : (
            blockedDates.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-muted/40 px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{b.reason}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(b.startDate + "T12:00:00")} –{" "}
                    {formatDate(b.endDate + "T12:00:00")}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={removingId === b.id}
                  onClick={() => handleRemove(b.id)}
                  className="shrink-0 text-destructive hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                  <span className="sr-only">Remove</span>
                </Button>
              </div>
            ))
          )}
        </div>

        {/* Add new range */}
        <div className="rounded-xl border bg-card p-4 space-y-4">
          <p className="text-sm font-medium">Add blocked range</p>
          <form action={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start date</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="date"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End date</Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type="date"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason</Label>
              <Input
                id="reason"
                name="reason"
                placeholder="e.g. Maintenance, Owner stay"
                required
              />
            </div>

            {formError && (
              <p className="text-sm text-destructive">{formError}</p>
            )}

            <Button type="submit" disabled={addPending} className="w-full">
              <Plus />
              {addPending ? "Adding…" : "Add blocked range"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
