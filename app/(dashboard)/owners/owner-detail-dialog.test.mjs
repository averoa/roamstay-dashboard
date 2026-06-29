/**
 * Static-analysis tests for the owner detail dialog feature.
 *
 * Uses Node's built-in test runner (no extra dependencies needed):
 *   node --test "app/(dashboard)/owners/owner-detail-dialog.test.mjs"
 */

import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const detailDialogSource = readFileSync(
  new URL("owner-detail-dialog.tsx", import.meta.url),
  "utf-8",
);

const ownersTableSource = readFileSync(
  new URL("owners-table.tsx", import.meta.url),
  "utf-8",
);

// ---- owner-detail-dialog.tsx checks ----

test("owner-detail-dialog renders owner contact fields: name, email, phone, city, country", () => {
  // Name comes through DialogTitle / owner.name
  assert.ok(
    detailDialogSource.includes("owner.name"),
    "Expected owner.name to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("owner.email"),
    "Expected owner.email to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("owner.phone"),
    "Expected owner.phone to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("owner.city"),
    "Expected owner.city to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("owner.country"),
    "Expected owner.country to be rendered",
  );
});

test("owner-detail-dialog renders property fields: name, type, status, location", () => {
  assert.ok(
    detailDialogSource.includes("p.name"),
    "Expected property name (p.name) to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("p.type"),
    "Expected property type (p.type) to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("StatusBadge"),
    "Expected StatusBadge to be used for property status",
  );
  // Location is rendered as city + country
  assert.ok(
    detailDialogSource.includes("p.city"),
    "Expected property city (p.city) to be rendered",
  );
  assert.ok(
    detailDialogSource.includes("p.country"),
    "Expected property country (p.country) to be rendered",
  );
});

test("owner-detail-dialog shows empty-state message when owner has no properties", () => {
  assert.ok(
    detailDialogSource.includes("No properties assigned"),
    "Expected an empty-state message when there are no assigned properties",
  );
});

test("owner-detail-dialog filters properties to those belonging to the owner", () => {
  assert.ok(
    detailDialogSource.includes("ownerId"),
    "Expected the dialog to filter properties by ownerId",
  );
});

// ---- owners-table.tsx checks ----

test("owners-table imports OwnerDetailDialog", () => {
  assert.ok(
    ownersTableSource.includes("OwnerDetailDialog"),
    "Expected owners-table to import and use OwnerDetailDialog",
  );
});

test("owners-table has a 'View details' menu item", () => {
  assert.ok(
    ownersTableSource.includes("View details"),
    "Expected owners-table to have a 'View details' menu action",
  );
});

test("owners-table tracks detailOwner state", () => {
  assert.ok(
    ownersTableSource.includes("detailOwner"),
    "Expected owners-table to maintain detailOwner state for the detail dialog",
  );
});
