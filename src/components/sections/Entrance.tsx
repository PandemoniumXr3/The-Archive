"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const EntranceCanvas = dynamic(() => import("@/components/canvas/EntranceCanvas"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

export default function Entrance({ onEnter }: { onEnter: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);

  useEffect(() => {
    // Simulate cinematic load sequence
    const steps = [20, 45, 68, 85, 100];
    steps.forEach((pct, i) => {
      setTimeout(() => {
        setLoadPct(pct);
        if (pct === 100) setTimeout(() => setLoaded(true), 400);
      }, 300 + i * 280);
    });
  }, []);

  return (
    <div className="vignette relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-void">
      {/* 3D canvas — full bleed behind everything */}
      <div className="pointer-events-none absolute inset-0">
        <EntranceCanvas className="h-full w-full" />
      </div>

      {/* Radial fog */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(64,128,255,0.1) 0%, transparent 68%)" }}
      />

      {/* Blueprint grid */}
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />

      {/* Loading phase */}
      {!loaded && (
        <motion.div
          className="absolute flex flex-col items-center gap-6"
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.35em] text-bone-dim">
            Initialising System
          </div>
          <div className="h-px w-48 overflow-hidden bg-bone-faint">
            <motion.div
              className="h-full bg-electric"
              initial={{ width: "0%" }}
              animate={{ width: `${loadPct}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <div className="font-mono text-[10px] tracking-widest text-electric">
            {loadPct.toString().padStart(3, "0")}%
          </div>
        </motion.div>
      )}

      {/* Main content — appears after load */}
      {loaded && (
        <div className="relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="font-mono mb-8 text-[10px] uppercase tracking-[0.45em] text-bone-dim"
          >
            Mike Ramírez · V2025 · Creative Director
          </motion.div>

          {/* MIKE in huge display type */}
          {["MIKE", "RAMÍREZ"].map((word, i) => (
            <div key={word} className="overflow-hidden">
              <motion.div
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.05, delay: i * 0.14, ease }}
                className={`headline-xl select-none leading-[0.88] ${
                  i === 0 ? "text-bone glow-bone" : "text-electric glow-electric"
                }`}
              >
                {word}
              </motion.div>
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease }}
            className="my-6 h-px w-32 origin-center bg-electric/40"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            className="font-mono max-w-xs text-xs uppercase tracking-[0.3em] text-bone-dim"
          >
            Founder · Builder · Creative Director
          </motion.p>

          {/* ENTER CTA */}
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
            onClick={onEnter}
            data-cursor="hover"
            data-cursor-label="Enter"
            className="group relative mt-12 overflow-hidden rounded-full border border-electric/40 px-10 py-4 font-mono text-xs uppercase tracking-[0.35em] text-bone transition-all duration-500 hover:border-electric"
          >
            <span className="absolute inset-0 -z-10 translate-y-full bg-electric/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
            <span className="relative">Enter my world</span>
          </motion.button>
        </div>
      )}

      {/* Corner labels */}
      <div className="corner-label bottom-8 left-8">53.22°N · 6.56°E</div>
      <div className="corner-label bottom-8 right-8">
        <span className="text-electric">●</span> System online
      </div>
      <div className="corner-label right-8 top-8">MIKE_OS · 2025</div>
    </div>
  );
}
