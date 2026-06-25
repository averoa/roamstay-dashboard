/**
 * Lightweight static-analysis test for the login page animated background.
 *
 * Uses Node's built-in test runner (no extra dependencies needed):
 *   node --test app/login/login-background.test.mjs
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

test("login page applies the login-animated-bg class to the outermost wrapper", () => {
  assert.ok(
    pageSource.includes("login-animated-bg"),
    "Expected page.tsx to include the CSS class 'login-animated-bg'",
  );
});

test("login page does not use a flat bg-muted/40 background on the outermost wrapper", () => {
  // The outermost <div> should no longer carry bg-muted/40; check the first
  // occurrence of the wrapper div classname string.
  const wrapperMatch = pageSource.match(/<div\s+className="([^"]+)"/);
  assert.ok(wrapperMatch, "Expected to find a div with className in page.tsx");
  assert.ok(
    !wrapperMatch[1].includes("bg-muted/40"),
    "The outermost wrapper should not use the flat bg-muted/40 class",
  );
});

test("globals.css defines the login-animated-bg keyframe animation", () => {
  assert.ok(
    cssSource.includes("@keyframes login-gradient-shift"),
    "Expected globals.css to define the @keyframes login-gradient-shift animation",
  );
  assert.ok(
    cssSource.includes(".login-animated-bg"),
    "Expected globals.css to define the .login-animated-bg rule",
  );
});

test("globals.css includes a prefers-reduced-motion fallback for the login background", () => {
  assert.ok(
    cssSource.includes("prefers-reduced-motion"),
    "Expected globals.css to include a @media (prefers-reduced-motion) rule",
  );
  // The reduced-motion block must disable the animation.
  const reducedMotionBlock = cssSource.slice(
    cssSource.indexOf("prefers-reduced-motion"),
  );
  assert.ok(
    reducedMotionBlock.includes("animation: none"),
    "The prefers-reduced-motion block must set animation: none",
  );
});
