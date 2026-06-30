"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarOff, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import type { BlockedDate, Property } from "@/lib/types";
import { addBlockedDateAction, removeBlockedDateAction } from "./actions";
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
  DialogTrigger,
} from "@/components/ui/dialog";

export function BlockedDatesDialog({
  property,
  blockedDates,
}: {
  property: Property;
  blockedDates: BlockedDate[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [addPending, startAddTransition] = useTransition();
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleAdd(formData: FormData) {
    formData.set("propertyId", property.id);
    setFormError(null);
    startAddTransition(async () => {
      const result = await addBlockedDateAction(formData);
      if (result?.error) {
        setFormError(result.error);
        return;
      }
      toast.success("Blocked date range added");
      router.refresh();
      // Reset the form inputs
      const form = document.getElementById(
        `blocked-dates-form-${property.id}`
      ) as HTMLFormElement | null;
      form?.reset();
    });
  }

  async function handleRemove(id: string) {
    setRemovingId(id);
    await removeBlockedDateAction(id);
    toast.success("Blocked date range removed");
    router.refresh();
    setRemovingId(null);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <CalendarOff className="size-3.5" />
          <span>{blockedDates.length} blocked</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>Blocked dates — {property.name}</DialogTitle>
          <DialogDescription>
            Mark date ranges as unavailable for booking (e.g. maintenance, owner
            stay).
          </DialogDescription>
        </DialogHeader>

        {/* Existing blocked date ranges */}
        {blockedDates.length > 0 ? (
          <ul className="divide-y rounded-lg border">
            {blockedDates.map((bd) => (
              <li
                key={bd.id}
                className="flex items-center justify-between gap-3 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{bd.reason}</p>
                  <p className="text-xs text-muted-foreground">
                    {bd.startDate} → {bd.endDate}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-destructive hover:text-destructive"
                  disabled={removingId === bd.id}
                  onClick={() => handleRemove(bd.id)}
                  aria-label={`Remove blocked date range: ${bd.reason}`}
                >
                  <Trash2 className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No blocked date ranges yet.
          </p>
        )}

        <Separator />

        {/* Add new blocked range form */}
        <div className="space-y-3">
          <p className="text-sm font-medium">Add a blocked range</p>
          <form
            id={`blocked-dates-form-${property.id}`}
            action={handleAdd}
            className="space-y-3"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor={`start-${property.id}`}>Start date</Label>
                <Input
                  id={`start-${property.id}`}
                  name="startDate"
                  type="date"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor={`end-${property.id}`}>End date</Label>
                <Input
                  id={`end-${property.id}`}
                  name="endDate"
                  type="date"
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`reason-${property.id}`}>Reason</Label>
              <Input
                id={`reason-${property.id}`}
                name="reason"
                placeholder="e.g. Maintenance, Owner stay"
                required
              />
            </div>

            {formError && (
              <p className="text-sm text-destructive" role="alert">
                {formError}
              </p>
            )}

            <div className="flex justify-end">
              <Button type="submit" disabled={addPending} size="sm">
                <Plus className="size-4" />
                {addPending ? "Adding…" : "Add range"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
