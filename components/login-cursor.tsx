"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * LoginCursor — desktop-only custom pointer animation for the login page.
 *
 * Renders a filled dot that tracks the pointer and spawns an expanding ring
 * on each click. Skipped automatically on touch / coarse-pointer devices and
 * when the user has opted in to prefers-reduced-motion.
 *
 * The component adds the `login-cursor-active` class to <html> while it is
 * mounted so that the native cursor is hidden only on this page.
 */
export function LoginCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [active, setActive] = useState(false);
  const nextId = useRef(0);

  useEffect(() => {
    // Skip on touch / coarse-pointer (phones, tablets) and when the user
    // prefers reduced motion — keeps native behaviour on those devices.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduced) return;

    setActive(true);
    document.documentElement.classList.add("login-cursor-active");

    function onMove(e: PointerEvent) {
      setPos({ x: e.clientX, y: e.clientY });
    }

    function onClick(e: MouseEvent) {
      const id = nextId.current++;
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
      document.documentElement.classList.remove("login-cursor-active");
    };
  }, []);

  const removeRipple = useCallback((id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  }, []);

  if (!active) return null;

  return (
    <>
      {/* Dot that follows the cursor — translated to (x, y) via inline style
          so the browser can GPU-composite the move without layout recalc. */}
      <div
        aria-hidden="true"
        className="login-cursor-dot"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      />
      {/* Ripple rings spawned at each click position, removed after the
          CSS animation ends. */}
      {ripples.map((r) => (
        <div
          key={r.id}
          aria-hidden="true"
          className="login-cursor-ripple"
          style={{ transform: `translate(${r.x}px, ${r.y}px)` }}
          onAnimationEnd={() => removeRipple(r.id)}
        />
      ))}
    </>
  );
}
