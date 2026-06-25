/**
 * Smoke-test: verify that the animated background CSS is properly defined.
 *
 * Uses Node's built-in test runner (node:test) — no extra dependencies needed.
 * Run with:  node --test app/login/login-background.test.mjs
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cssPath = resolve(__dirname, "../globals.css");
const css = readFileSync(cssPath, "utf8");

const loginPagePath = resolve(__dirname, "page.tsx");
const loginPage = readFileSync(loginPagePath, "utf8");

describe("login animated background", () => {
  it("globals.css defines the @keyframes login-gradient-shift rule", () => {
    assert.ok(
      css.includes("@keyframes login-gradient-shift"),
      "Expected @keyframes login-gradient-shift to be defined in globals.css",
    );
  });

  it("globals.css defines the .login-animated-bg class with animation", () => {
    assert.ok(
      css.includes(".login-animated-bg"),
      "Expected .login-animated-bg class to be present in globals.css",
    );
    assert.ok(
      css.includes("animation: login-gradient-shift"),
      "Expected .login-animated-bg to reference the login-gradient-shift animation",
    );
  });

  it("globals.css includes a prefers-reduced-motion fallback that disables the animation", () => {
    assert.ok(
      css.includes("prefers-reduced-motion: reduce"),
      "Expected a @media (prefers-reduced-motion: reduce) block in globals.css",
    );
    assert.ok(
      css.includes("animation: none"),
      "Expected animation: none inside the reduced-motion media query",
    );
  });

  it("login page applies the login-animated-bg class to the outermost wrapper", () => {
    assert.ok(
      loginPage.includes("login-animated-bg"),
      "Expected the login page JSX to apply the login-animated-bg class",
    );
  });

  it("login page does not use a flat bg-muted background on the outermost wrapper", () => {
    // The flat bg-muted/40 wrapper was replaced; confirm it is gone from that element.
    // We check the wrapper line specifically — the demo-hint box still uses bg-muted/50.
    const wrapperLine = loginPage
      .split("\n")
      .find((line) => line.includes("login-animated-bg"));
    assert.ok(
      wrapperLine !== undefined,
      "Could not find the wrapper element with login-animated-bg",
    );
    assert.ok(
      !wrapperLine.includes("bg-muted/40"),
      "Wrapper should not still carry the old flat bg-muted/40 class",
    );
  });
});
