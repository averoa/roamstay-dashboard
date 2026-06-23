import { Badge } from "@/components/ui/badge";

const VARIANT: Record<
  string,
  "default" | "secondary" | "destructive" | "success" | "warning" | "muted"
> = {
  active: "success",
  inactive: "muted",
  maintenance: "warning",
  pending: "warning",
  suspended: "destructive",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={VARIANT[status] ?? "secondary"} className="capitalize">
      {status}
    </Badge>
  );
}
