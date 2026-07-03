"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { doors } from "@/data/content";
import type { PageId } from "@/components/layout/MikeWorld";

const ease = [0.16, 1, 0.3, 1] as const;

function DoorCard({
  door,
  index,
  onNavigate,
}: {
  door: typeof doors[0];
  index: number;
  onNavigate: (id: PageId) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // 3D tilt — very subtle
  const rotateX = useTransform(mouseY, [0, 1], [4, -4]);
  const rotateY = useTransform(mouseX, [0, 1], [-5, 5]);
  // Glow follows cursor inside card
  const glowX = useTransform(mouseX, [0, 1], ["10%", "90%"]);
  const glowY = useTransform(mouseY, [0, 1], ["10%", "90%"]);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };
  const onMouseLeave = () => { mouseX.set(0.5); mouseY.set(0.5); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.05 + index * 0.07, ease }}
      style={{ perspective: 1000 }}
    >
      <motion.button
        ref={ref}
        onClick={() => onNavigate(door.id as PageId)}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          rotateX, rotateY,
          transformStyle: "preserve-3d",
          background: "rgba(242,239,232,0.03)",
          border: "1px solid rgba(242,239,232,0.07)",
          backdropFilter: "blur(20px)",
          minHeight: "180px",
        } as React.CSSProperties}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        data-cursor="hover"
        data-cursor-label="Open"
        className="group relative w-full overflow-hidden rounded-2xl text-left"
      >
        {/* Cursor glow inside card */}
        <motion.div
          className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(180px circle at ${glowX.get()} ${glowY.get()}, ${door.accent}22, transparent 70%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-7">
          <div className="flex items-start justify-between">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.25em]"
              style={{ color: door.accent }}
            >
              {door.index}
            </span>
            <motion.span
              initial={{ opacity: 0, x: -6 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="font-mono text-xs text-bone-dim"
            >
              →
            </motion.span>
          </div>

          <div className="mt-8">
            <h3
              className="headline-md text-bone transition-colors duration-300 group-hover:text-bone"
              style={{ "--hover-color": door.accent } as React.CSSProperties}
            >
              {door.title}
            </h3>
            <p className="font-mono mt-1 text-[10px] uppercase tracking-[0.2em] text-bone-dim">
              {door.subtitle}
            </p>
            <p className="font-body mt-3 max-w-[240px] text-xs leading-relaxed text-bone-dim opacity-0 transition-all duration-300 group-hover:opacity-100">
              {door.description}
            </p>
          </div>
        </div>

        {/* Bottom accent line — grows on hover */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4, ease }}
          style={{ background: door.accent, width: "100%" }}
        />
      </motion.button>
    </motion.div>
  );
}

export default function DoorsGrid({
  onNavigate,
}: {
  onNavigate: (id: PageId) => void;
}) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-void">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 flex h-full flex-col overflow-y-auto px-6 py-20 lg:px-[5vw]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-bone-dim">
            03 — Choose your path
          </span>
          <h2 className="headline-lg mt-3 text-bone">
            My world.<br />
            <span className="text-electric">Your door.</span>
          </h2>
        </motion.div>

        {/* 6-door grid */}
        <div className="grid flex-1 grid-cols-1 gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">
          {doors.map((door, i) => (
            <DoorCard key={door.id} door={door} index={i} onNavigate={onNavigate} />
          ))}
        </div>
      </div>

      <div className="corner-label bottom-8 left-8">MIKE_OS · Navigation</div>
      <div className="corner-label bottom-8 right-8">6 Systems</div>
    </div>
  );
}
