"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { Owner, Property } from "@/lib/types";
import {
  createPropertyAction,
  updatePropertyAction,
} from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TYPES = ["apartment", "house", "villa", "cabin", "studio"];
const STATUSES = ["active", "inactive", "maintenance"];

export function PropertyDialog({
  open,
  onOpenChange,
  owners,
  property,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  owners: Owner[];
  property?: Property | null;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const isEdit = Boolean(property);

  // Controlled values for the Select inputs (native form can't read Radix Select).
  const [type, setType] = useState(property?.type ?? "apartment");
  const [status, setStatus] = useState(property?.status ?? "active");
  const [ownerId, setOwnerId] = useState(property?.ownerId || owners[0]?.id || "");

  function onSubmit(formData: FormData) {
    formData.set("type", type);
    formData.set("status", status);
    formData.set("ownerId", ownerId);

    startTransition(async () => {
      const result = property
        ? await updatePropertyAction(property.id, formData)
        : await createPropertyAction(formData);

      if (result?.error) {
        toast.error(result.error);
        return;
      }
      toast.success(isEdit ? "Property updated" : "Property created");
      onOpenChange(false);
      router.refresh();
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[560px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit property" : "Add property"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update the details for this listing."
              : "Create a new listing in your portfolio."}
          </DialogDescription>
        </DialogHeader>

        <form action={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Listing name</Label>
            <Input
              id="name"
              name="name"
              defaultValue={property?.name}
              placeholder="Sunlit Marina Loft"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as typeof type)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TYPES.map((t) => (
                    <SelectItem key={t} value={t} className="capitalize">
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as typeof status)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="capitalize">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                defaultValue={property?.city}
                placeholder="San Francisco"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                name="country"
                defaultValue={property?.country}
                placeholder="United States"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Owner</Label>
            <Select value={ownerId} onValueChange={setOwnerId}>
              <SelectTrigger>
                <SelectValue placeholder="Select an owner" />
              </SelectTrigger>
              <SelectContent>
                {owners.map((o) => (
                  <SelectItem key={o.id} value={o.id}>
                    {o.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                name="bedrooms"
                type="number"
                min={0}
                defaultValue={property?.bedrooms ?? 1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                name="bathrooms"
                type="number"
                min={0}
                defaultValue={property?.bathrooms ?? 1}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxGuests">Guests</Label>
              <Input
                id="maxGuests"
                name="maxGuests"
                type="number"
                min={1}
                defaultValue={property?.maxGuests ?? 2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pricePerNight">$ / night</Label>
              <Input
                id="pricePerNight"
                name="pricePerNight"
                type="number"
                min={0}
                defaultValue={property?.pricePerNight ?? 150}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Saving…" : isEdit ? "Save changes" : "Create property"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
