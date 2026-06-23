import Link from "next/link";
import {
  ArrowUpRight,
  DollarSign,
  Hotel,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

import {
  getBookingsByType,
  getRevenueByMonth,
  getStats,
  listProperties,
  getOwner,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import {
  PropertyTypeChart,
  RevenueChart,
} from "@/components/dashboard-charts";

export default function DashboardPage() {
  const stats = getStats();
  const revenue = getRevenueByMonth();
  const byType = getBookingsByType();
  const recent = listProperties().slice(0, 5);

  const cards = [
    {
      label: "Monthly revenue",
      value: formatCurrency(stats.monthlyRevenue),
      delta: "+12.4%",
      icon: DollarSign,
    },
    {
      label: "Active properties",
      value: `${stats.activeProperties} / ${stats.totalProperties}`,
      delta: `${stats.occupancy}% live`,
      icon: Hotel,
    },
    {
      label: "Owners",
      value: String(stats.totalOwners),
      delta: "+2 this month",
      icon: Users,
    },
    {
      label: "Avg. rating",
      value: stats.avgRating.toFixed(2),
      delta: "Across portfolio",
      icon: Star,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back — portfolio performance at a glance
          </p>
        </div>
        <Button asChild>
          <Link href="/properties">
            Manage properties
            <ArrowUpRight />
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {c.label}
              </CardTitle>
              <c.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{c.value}</div>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="size-3 text-emerald-500" />
                {c.delta}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
            <CardDescription>Last 12 months (estimated)</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <RevenueChart data={revenue} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Listings by type</CardTitle>
            <CardDescription>Distribution across your portfolio</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <PropertyTypeChart data={byType} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent listings</CardTitle>
            <CardDescription>Newest properties added to Roamstay</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/properties">View all</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-1">
          {recent.map((p) => {
            const owner = getOwner(p.ownerId);
            return (
              <div
                key={p.id}
                className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted/60"
              >
                <div
                  className="size-11 shrink-0 rounded-md bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.imageUrl})` }}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{p.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {p.city}, {p.country} · {owner?.name ?? "Unassigned"}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium">
                    {formatCurrency(p.pricePerNight)}
                    <span className="text-xs font-normal text-muted-foreground">
                      {" "}
                      /night
                    </span>
                  </p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
