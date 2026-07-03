"use client";

import { motion } from "framer-motion";
import {
  philosophy,
  toolbox,
  stats,
  notices,
  currentFocus,
} from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

const timeline = [
  { year: "2004", label: "Born in Groningen, NL", accent: "#f2efe8" },
  { year: "2019", label: "Left traditional education — started building instead", accent: "#f2efe8" },
  { year: "2021", label: "Apple Store · Genius Bar · First taste of real product thinking", accent: "#f2efe8" },
  { year: "2022", label: "Overcame addiction · Built a new path from zero", accent: "#4080ff" },
  { year: "2023", label: "First e-commerce experiment (UBAZE) · uFlow prototype", accent: "#4080ff" },
  { year: "2024", label: "Founded MAYXZ · Accepted into MBO4 on portfolio alone", accent: "#ff3040" },
  { year: "2025", label: "MAYXZ Studio · Lead Finder · uBite · This site · Still accelerating", accent: "#7c4dff" },
  { year: "→", label: "Still building.", accent: "#c8a96e" },
];

const mindTraits = [
  "Sees patterns in systems other people miss",
  "Thinks in structures, not just ideas",
  "Finds automation opportunities automatically",
  "Notices design friction before being told it exists",
  "Connects things across disciplines that seem unrelated",
  "Hyperfocuses completely when something clicks",
];

export default function About({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(64,128,255,0.06) 0%, transparent 70%)" }}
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

        {/* ── Hero ── */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease }}
            className="headline-lg text-bone"
          >
            The story <span className="text-electric">behind</span><br />the work.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-body mt-6 max-w-2xl text-base leading-relaxed text-bone-dim"
        >
          Mike Ramírez is a creative director, builder, and founder based in Groningen, NL.
          He doesn&apos;t specialize in one thing — he builds products. Brands, software,
          websites, clothing, tools, automations, and systems — all connected. Got into MBO4
          Mediavormgeving on a portfolio and an interview alone. No diploma required. Proof of
          work was the credential.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-body mt-4 max-w-2xl text-base leading-relaxed text-bone-dim"
        >
          He has ADHD and Autism. Not as a limitation — as an operating system.
          He naturally notices patterns, systems, inefficiencies, and opportunities
          that most people scroll past. He thinks deeper, differently, and more
          systemically. That&apos;s not a diagnosis. That&apos;s a skillset.
        </motion.p>

        {/* ── Stats ── */}
        <div className="mt-16 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">By the numbers</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 mb-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * i, ease }}
              className="glass rounded-xl p-4 text-center"
            >
              <div className="font-display text-3xl font-bold text-electric">{s.value}</div>
              <div className="font-mono mt-1 text-[10px] uppercase tracking-[0.15em] text-bone-dim">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* ── Timeline ── */}
        <div className="mt-4 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Timeline</span>
        </div>
        <div className="flex flex-col gap-0 mb-16">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.06 * i, ease }}
              className="flex items-start gap-6 border-b border-bone-faint py-4"
            >
              <span
                className="font-mono w-12 shrink-0 text-sm font-bold pt-0.5"
                style={{ color: item.accent }}
              >
                {item.year}
              </span>
              <span className="font-body text-sm text-bone">{item.label}</span>
            </motion.div>
          ))}
        </div>

        {/* ── How my mind works ── */}
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">How my mind works</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-16">
          {mindTraits.map((trait, i) => (
            <motion.div
              key={trait}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.05 * i, ease }}
              className="glass flex items-center gap-4 rounded-xl px-5 py-4"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
              <span className="font-body text-sm text-bone">{trait}</span>
            </motion.div>
          ))}
        </div>

        {/* ── What I notice ── */}
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Things I notice</span>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-body mb-5 max-w-xl text-sm leading-relaxed text-bone-dim"
        >
          Walking into a room, opening an app, browsing a menu — I can&apos;t switch it off.
        </motion.p>
        <div className="flex flex-col gap-3 mb-16">
          {notices.map((notice, i) => (
            <motion.div
              key={notice}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.04 * i, ease }}
              className="flex items-center gap-4 border-b border-bone-faint py-3"
            >
              <span className="font-mono text-[10px] text-bone-dim w-6 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-body text-sm text-bone">{notice}</span>
            </motion.div>
          ))}
        </div>

        {/* ── Current Focus ── */}
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Current focus</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {currentFocus.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.07 * i, ease }}
              className="glass rounded-xl p-5"
            >
              <div
                className="font-display text-lg font-bold"
                style={{ color: item.accent }}
              >
                {item.title}
              </div>
              <div className="font-mono mt-1.5 text-[10px] uppercase tracking-[0.15em] text-bone-dim">
                {item.detail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Philosophy ── */}
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Philosophy</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-16">
          {philosophy.map((p, i) => (
            <motion.div
              key={p.principle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06 * i, ease }}
              className="glass rounded-2xl p-6"
            >
              <div className="font-display text-base font-bold text-bone">{p.principle}</div>
              <div className="font-body mt-2 text-sm leading-relaxed text-bone-dim">{p.detail}</div>
            </motion.div>
          ))}
        </div>

        {/* ── Toolbox ── */}
        <div className="mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">Toolbox</span>
        </div>
        <div className="flex flex-col gap-6 pb-20">
          {toolbox.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.07 * i, ease }}
            >
              <div
                className="font-mono mb-3 text-[10px] uppercase tracking-[0.25em]"
                style={{ color: group.accent }}
              >
                {group.group}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono rounded-full border border-bone-faint px-3 py-1 text-[10px] uppercase tracking-wide text-bone-dim"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
