"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

const HOVER_SELECTOR = "a, button, [data-hover]";

/**
 * Decorative ring that trails the (still visible) native cursor.
 * Only renders on devices with a precise pointer; uses event delegation
 * so no per-element listeners are attached.
 */
export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicked, setClicked] = useState(false);

  const x = useSpring(-100, { stiffness: 500, damping: 35 });
  const y = useSpring(-100, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setHovering(Boolean(target?.closest?.(HOVER_SELECTOR)));
    };
    const leave = () => setVisible(false);
    const down = () => setClicked(true);
    const up = () => setClicked(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 z-[9998] pointer-events-none"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: hovering ? 56 : 32,
        height: hovering ? 56 : 32,
        opacity: clicked ? 0.5 : hovering ? 0.35 : 0.2,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <div className="w-full h-full rounded-full border-2 border-[#1a1a1a]" />
    </motion.div>
  );
}
