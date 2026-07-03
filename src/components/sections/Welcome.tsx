"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const EntranceCanvas = dynamic(() => import("@/components/canvas/EntranceCanvas"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

const roles = [
  { label: "Creative Director", accent: "#f2efe8" },
  { label: "Brand Builder",     accent: "#4080ff" },
  { label: "Developer",         accent: "#f2efe8" },
  { label: "AI Systems Builder",accent: "#7c4dff" },
  { label: "Automation",        accent: "#f2efe8" },
  { label: "Designer",          accent: "#4080ff" },
  { label: "Founder",           accent: "#ff3040" },
  { label: "Entrepreneur",      accent: "#c8a96e" },
];

export default function Welcome({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="vignette relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-void">
      {/* Dimmer canvas behind */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <EntranceCanvas className="h-full w-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-mono mb-10 text-[10px] uppercase tracking-[0.4em] text-bone-dim"
        >
          Welcome to my world
        </motion.div>

        {/* Role stack — staggered reveal */}
        <div className="flex flex-col items-center gap-1.5">
          {roles.map((r, i) => (
            <div key={r.label} className="overflow-hidden">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.1 + i * 0.08, ease }}
              >
                <span
                  className="headline-md select-none"
                  style={{ color: r.accent }}
                >
                  {r.label}
                </span>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.1, delay: 1, ease }}
          className="my-10 h-px w-24 origin-center bg-electric/40"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="max-w-sm text-sm leading-relaxed text-bone-dim"
        >
          One person. Seven systems. Everything you&apos;re about to see was
          built by the same hands.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          onClick={onContinue}
          data-cursor="hover"
          className="group relative mt-10 overflow-hidden rounded-full border border-bone-faint px-9 py-4 font-mono text-xs uppercase tracking-[0.3em] text-bone-dim transition-all duration-500 hover:border-bone hover:text-bone"
        >
          <span className="absolute inset-0 -z-10 translate-y-full bg-bone-faint transition-transform duration-500 group-hover:translate-y-0" />
          Explore the world
        </motion.button>
      </div>

      <div className="corner-label bottom-8 left-8">02 — Welcome</div>
      <div className="corner-label bottom-8 right-8">Groningen, NL</div>
    </div>
  );
}
