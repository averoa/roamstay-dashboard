"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarOff, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { BlockedDate, Property } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import {
  addBlockedDateAction,
  removeBlockedDateAction,
} from "./blocked-dates-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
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
  const [pending, startTransition] = useTransition();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function onSubmit(formData: FormData) {
    setFormError(null);
    startTransition(async () => {
      const result = await addBlockedDateAction(property.id, formData);
      if (result?.error) {
        setFormError(result.error);
        return;
      }
      toast.success("Blocked dates added");
      router.refresh();
    });
  }

  function handleRemove(id: string) {
    setRemovingId(id);
    startTransition(async () => {
      await removeBlockedDateAction(id);
      toast.success("Blocked dates removed");
      setRemovingId(null);
      router.refresh();
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarOff className="size-4" />
            Blocked dates
          </DialogTitle>
          <DialogDescription>
            Manage unavailable date ranges for{" "}
            <span className="font-medium text-foreground">{property.name}</span>.
          </DialogDescription>
        </DialogHeader>

        {/* Existing blocked dates */}
        <div className="space-y-2">
          {blockedDates.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No blocked dates set for this property.
            </p>
          ) : (
            <ul className="divide-y rounded-lg border">
              {blockedDates.map((b) => (
                <li
                  key={b.id}
                  className="flex items-center justify-between gap-4 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{b.reason}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(b.startDate + "T12:00:00")} –{" "}
                      {formatDate(b.endDate + "T12:00:00")}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={pending && removingId === b.id}
                    onClick={() => handleRemove(b.id)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                    <span className="sr-only">Remove</span>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Separator />

        {/* Add new blocked date range */}
        <form action={onSubmit} className="space-y-4">
          <p className="text-sm font-medium">Add a new blocked range</p>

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
              placeholder="e.g. Maintenance, Owner stay, Off-season"
              required
            />
          </div>

          {formError && (
            <p className="text-sm text-destructive">{formError}</p>
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={pending}>
              <Plus className="mr-1 size-4" />
              {pending ? "Adding…" : "Add dates"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
