/**
 * Lightweight static-analysis test for the login page cursor animation.
 *
 * Uses Node's built-in test runner (no extra dependencies needed):
 *   node --test app/login/login-cursor.test.mjs
 */

import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "../..");

const pageSource = readFileSync(resolve(__dirname, "page.tsx"), "utf-8");
const cssSource = readFileSync(resolve(__dirname, "../globals.css"), "utf-8");
const cursorSource = readFileSync(
  resolve(root, "components/login-cursor.tsx"),
  "utf-8",
);

// ── Login page ────────────────────────────────────────────────────────────────

test("login page imports LoginCursor", () => {
  assert.ok(
    pageSource.includes("LoginCursor"),
    "Expected page.tsx to import and use <LoginCursor />",
  );
});

test("login page renders LoginCursor inside the animated background wrapper", () => {
  // The component must appear after the opening wrapper div that carries
  // the login-animated-bg class.
  const bgPos = pageSource.indexOf("login-animated-bg");
  const cursorPos = pageSource.indexOf("<LoginCursor");
  assert.ok(bgPos !== -1, "Expected login-animated-bg class in page.tsx");
  assert.ok(cursorPos !== -1, "Expected <LoginCursor /> in page.tsx");
  assert.ok(
    cursorPos > bgPos,
    "<LoginCursor /> must appear inside the login-animated-bg wrapper",
  );
});

// ── LoginCursor component ─────────────────────────────────────────────────────

test("LoginCursor is a client component", () => {
  assert.ok(
    cursorSource.trimStart().startsWith('"use client"') ||
      cursorSource.trimStart().startsWith("'use client'"),
    "components/login-cursor.tsx must begin with a 'use client' directive",
  );
});

test("LoginCursor hides on coarse pointer (touch/mobile) devices", () => {
  assert.ok(
    cursorSource.includes("pointer: coarse"),
    "LoginCursor must skip rendering on coarse-pointer (touch) devices",
  );
});

test("LoginCursor skips rendering when prefers-reduced-motion is set", () => {
  assert.ok(
    cursorSource.includes("prefers-reduced-motion"),
    "LoginCursor must respect the prefers-reduced-motion media query",
  );
});

test("LoginCursor renders a dot element with aria-hidden", () => {
  assert.ok(
    cursorSource.includes("login-cursor-dot"),
    "LoginCursor must render a .login-cursor-dot element",
  );
  const dotSection = cursorSource.slice(cursorSource.indexOf("login-cursor-dot"));
  assert.ok(
    cursorSource.includes('aria-hidden="true"'),
    "Cursor elements must set aria-hidden to avoid polluting the accessibility tree",
  );
});

test("LoginCursor renders ripple elements on click", () => {
  assert.ok(
    cursorSource.includes("login-cursor-ripple"),
    "LoginCursor must render .login-cursor-ripple elements for click feedback",
  );
  assert.ok(
    cursorSource.includes("onClick") || cursorSource.includes("click"),
    "LoginCursor must listen for click events to spawn ripples",
  );
});

test("LoginCursor cleans up event listeners and class on unmount", () => {
  assert.ok(
    cursorSource.includes("removeEventListener"),
    "LoginCursor must remove event listeners in the useEffect cleanup",
  );
  assert.ok(
    cursorSource.includes("classList.remove"),
    "LoginCursor must remove the login-cursor-active class on unmount",
  );
});

// ── CSS ────────────────────────────────────────────────────────────────────────

test("globals.css defines login-cursor-dot", () => {
  assert.ok(
    cssSource.includes(".login-cursor-dot"),
    "Expected globals.css to define the .login-cursor-dot rule",
  );
});

test("globals.css defines login-cursor-ripple and its keyframe", () => {
  assert.ok(
    cssSource.includes(".login-cursor-ripple"),
    "Expected globals.css to define the .login-cursor-ripple rule",
  );
  assert.ok(
    cssSource.includes("login-cursor-ripple-expand"),
    "Expected globals.css to define the @keyframes login-cursor-ripple-expand animation",
  );
});

test("globals.css hides custom cursor elements under prefers-reduced-motion", () => {
  // The existing reduced-motion block covers the background animation; the
  // cursor rules must also be suppressed.
  const reducedMotionBlocks = cssSource.split("prefers-reduced-motion");
  // Find the block that mentions the cursor dot or ripple.
  const cursorBlock = reducedMotionBlocks.find(
    (block) =>
      block.includes("login-cursor-dot") || block.includes("login-cursor-ripple"),
  );
  assert.ok(
    cursorBlock !== undefined,
    "A prefers-reduced-motion block must suppress the cursor dot and ripple",
  );
});

test("globals.css hides native cursor via html.login-cursor-active", () => {
  assert.ok(
    cssSource.includes("login-cursor-active"),
    "Expected globals.css to define the html.login-cursor-active rule that hides the native cursor",
  );
  const activeSection = cssSource.slice(
    cssSource.indexOf("login-cursor-active"),
  );
  assert.ok(
    activeSection.includes("cursor: none"),
    "html.login-cursor-active must set cursor: none to hide the native cursor",
  );
});
