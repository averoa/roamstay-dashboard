/**
 * Lightweight static-analysis test for the register page + sparkling effect.
 *
 * Uses Node's built-in test runner (no extra dependencies needed):
 *   node --test app/register/register.test.mjs
 */

import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const pageSource = readFileSync(
  new URL("page.tsx", import.meta.url),
  "utf-8",
);

const cssSource = readFileSync(
  new URL("../globals.css", import.meta.url),
  "utf-8",
);

const loginSource = readFileSync(
  new URL("../login/page.tsx", import.meta.url),
  "utf-8",
);

// ── Register page structure ────────────────────────────────────────────────

test("register page includes a name input field", () => {
  assert.ok(
    pageSource.includes('name="name"'),
    "Expected register page to include a name input (name=\"name\")",
  );
});

test("register page includes an email input field", () => {
  assert.ok(
    pageSource.includes('name="email"'),
    "Expected register page to include an email input (name=\"email\")",
  );
});

test("register page includes a password input field", () => {
  assert.ok(
    pageSource.includes('name="password"'),
    "Expected register page to include a password input (name=\"password\")",
  );
});

test("register page includes a confirm password input field", () => {
  assert.ok(
    pageSource.includes('name="confirmPassword"'),
    "Expected register page to include a confirmPassword input",
  );
});

test("register page includes a 'Register Me' button", () => {
  assert.ok(
    pageSource.includes("Register Me"),
    "Expected register page to include a 'Register Me' button",
  );
});

test("register page uses the login-animated-bg class on the outermost wrapper", () => {
  assert.ok(
    pageSource.includes("login-animated-bg"),
    "Expected register page to reuse the login-animated-bg class",
  );
});

// ── Sparkling effect ───────────────────────────────────────────────────────

test("register page renders spark elements on button click", () => {
  assert.ok(
    pageSource.includes("spark"),
    "Expected register page to reference the 'spark' CSS class",
  );
});

test("globals.css defines the spark-burst keyframe animation", () => {
  assert.ok(
    cssSource.includes("@keyframes spark-burst"),
    "Expected globals.css to define @keyframes spark-burst",
  );
});

test("globals.css defines the .spark rule", () => {
  assert.ok(
    cssSource.includes(".spark"),
    "Expected globals.css to define the .spark rule",
  );
});

test("globals.css includes a prefers-reduced-motion guard for sparks", () => {
  // Find the reduced-motion block that covers .spark
  const idx = cssSource.lastIndexOf("prefers-reduced-motion");
  assert.ok(idx !== -1, "Expected a @media (prefers-reduced-motion) block for sparks");
  const block = cssSource.slice(idx);
  assert.ok(
    block.includes(".spark"),
    "The prefers-reduced-motion block should reference .spark",
  );
});

// ── Login page link ────────────────────────────────────────────────────────

test("login page includes a link to /register", () => {
  assert.ok(
    loginSource.includes('href="/register"'),
    "Expected login page to include a link to /register",
  );
});
