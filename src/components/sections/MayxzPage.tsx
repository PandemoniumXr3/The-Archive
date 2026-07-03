"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const drops = [
  { name: "Drop 001", item: "TS-001 True Story Zip Tracksuit", status: "In production", detail: "520 GSM · French Terry · Pantone Black C" },
  { name: "Drop 002", item: "THE DOCUMENTARY", status: "In development", detail: "Concept locked · Sampling 2025" },
];

const pillars = [
  { title: "True Story.", desc: "Every drop is a chapter. Not a product — a chapter." },
  { title: "Void Black.", desc: "One palette. Applied everywhere. Consistent forever." },
  { title: "Built to last.", desc: "520 GSM. Real specs. Real factory. Not a mockup." },
];

export default function MayxzPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      {/* Signal red atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(255,48,64,0.1) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 h-full overflow-y-auto px-6 py-20 lg:px-[5vw]">
        <motion.button
          onClick={onBack}
          data-cursor="hover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-bone-dim transition-colors hover:text-bone"
        >
          ← Back
        </motion.button>

        {/* Hero lockup */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-mono mb-4 text-[10px] uppercase tracking-[0.4em] text-signal"
          >
            05 — The Brand
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.05, ease }}
              className="headline-xl glow-signal text-bone"
              style={{ textShadow: "0 0 80px rgba(255,48,64,0.5)" }}
            >
              MAYXZ
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-body mt-5 max-w-xl text-base leading-relaxed text-bone-dim"
          >
            A streetwear brand built like a product company — not a hype
            drop, not a merch store. A repeatable system: identity, tech
            packs, storefront, and drop philosophy running from one
            machine.
          </motion.p>

          <motion.a
            href="https://mayxz.com"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            data-cursor="hover"
            data-cursor-label="Visit"
            className="font-mono group mt-7 inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-signal"
          >
            Visit MAYXZ.com
            <span className="h-px w-8 bg-signal transition-all duration-300 group-hover:w-16" />
          </motion.a>
        </div>

        {/* Brand pillars */}
        <div className="mb-14">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Brand philosophy</span>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
                className="rounded-2xl p-6"
                style={{ background: "rgba(255,48,64,0.05)", border: "1px solid rgba(255,48,64,0.12)" }}
              >
                <div className="font-display text-xl font-bold text-bone">{p.title}</div>
                <div className="font-body mt-2 text-sm leading-relaxed text-bone-dim">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Drops */}
        <div className="pb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Drop history</span>
          <div className="mt-5 flex flex-col gap-4">
            {drops.map((drop, i) => (
              <motion.div
                key={drop.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.2 + i * 0.1, ease }}
                className="flex items-center gap-6 rounded-xl border-b border-bone-faint pb-5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-signal">{drop.name}</span>
                <div className="flex-1">
                  <div className="font-display text-lg font-bold text-bone">{drop.item}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-bone-dim">{drop.detail}</div>
                </div>
                <span
                  className="font-mono shrink-0 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em]"
                  style={{ background: "rgba(255,48,64,0.12)", border: "1px solid rgba(255,48,64,0.25)", color: "#ff3040" }}
                >
                  {drop.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="corner-label bottom-8 left-8">Founded 2024</div>
      <div className="corner-label bottom-8 right-8">mayxz.com</div>
    </div>
  );
}
