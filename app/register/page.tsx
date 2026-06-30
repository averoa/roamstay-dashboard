"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Spark {
  id: number;
  x: number;
  y: number;
  angle: number;
}

export default function RegisterPage() {
  const [sparks, setSparks] = useState<Spark[]>([]);
  const nextId = useRef(0);

  function handleRegisterClick(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    const newSparks: Spark[] = Array.from({ length: 8 }, (_, i) => ({
      id: nextId.current++,
      x: cx,
      y: cy,
      angle: i * 45,
    }));

    setSparks((prev) => [...prev, ...newSparks]);

    const sparkIds = new Set(newSparks.map((s) => s.id));

    // Small delay lets React flush sparks to the DOM before the alert pauses JS.
    setTimeout(() => {
      alert("Registration coming soon! 🎉");
    }, 50);

    // Clean up sparks after the CSS animation finishes (600 ms).
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !sparkIds.has(s.id)));
    }, 700);
  }

  return (
    <div className="login-animated-bg flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Building2 className="size-6" />
          </div>
          <h1 className="text-xl font-semibold">Roamstay</h1>
          <p className="text-sm text-muted-foreground">
            Create your account to get started
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create account</CardTitle>
            <CardDescription>Fill in the details below</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                />
              </div>

              {/* Sparks are siblings of the button inside this relative wrapper */}
              <div className="relative">
                <Button
                  type="button"
                  className="w-full"
                  onClick={handleRegisterClick}
                >
                  Register Me
                </Button>
                {sparks.map((spark) => (
                  <span
                    key={spark.id}
                    className="spark"
                    style={
                      {
                        "--spark-x": `${spark.x}px`,
                        "--spark-y": `${spark.y}px`,
                        "--spark-angle": `${spark.angle}deg`,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
