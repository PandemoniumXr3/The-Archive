"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "hover" | "text" | "hidden" | "drag";

export default function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth follower ring — slower spring = more cinematic lag
  const springCfg = { damping: 28, stiffness: 220, mass: 0.6 };
  const dotX   = useSpring(cursorX, { damping: 40, stiffness: 500, mass: 0.3 });
  const dotY   = useSpring(cursorY, { damping: 40, stiffness: 500, mass: 0.3 });
  const ringX  = useSpring(cursorX, springCfg);
  const ringY  = useSpring(cursorY, springCfg);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const enter = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const cursorType = el.closest("[data-cursor]")?.getAttribute("data-cursor") as CursorVariant | null;
      const cursorText = el.closest("[data-cursor-label]")?.getAttribute("data-cursor-label") ?? "";
      setLabel(cursorText);
      setVariant(cursorType ?? "default");
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("mouseover", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", enter);
    };
  }, [cursorX, cursorY]);

  const isHover = variant === "hover" || variant === "text";
  const dotSize = isHover ? 6 : 8;
  const ringSize = isHover ? 52 : 32;

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] rounded-full bg-bone mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          width: dotSize,
          height: dotSize,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ scale: variant === "hidden" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />

      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[10000] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: "-50%",
          translateY: "-50%",
          border: isHover ? "1px solid rgba(64,128,255,0.7)" : "1px solid rgba(242,239,232,0.25)",
        }}
        animate={{
          scale: isHover ? 1 : 1,
          opacity: variant === "hidden" ? 0 : 1,
        }}
        transition={{ duration: 0.25 }}
      >
        {label && (
          <span className="font-mono pointer-events-none text-[9px] uppercase tracking-[0.2em] text-electric">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
