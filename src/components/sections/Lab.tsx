"use client";

import { motion } from "framer-motion";
import { labItems } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Lab({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 45% at 60% 40%, rgba(124,77,255,0.1) 0%, transparent 68%)" }}
      />
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-30" />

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

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease }}
            className="headline-lg text-bone"
          >
            The <span className="text-violet">lab.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body mt-5 max-w-lg text-sm leading-relaxed text-bone-dim"
        >
          The experiments. The prototypes. The things that don&apos;t have a
          polished case study yet — kept visible on purpose. This is where
          the next system starts.
        </motion.p>

        <div className="mt-14 flex flex-col gap-4 pb-16">
          {labItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 + i * 0.1, ease }}
              className="group flex items-start gap-6 rounded-2xl p-6 transition-all duration-300"
              style={{
                background: "rgba(242,239,232,0.03)",
                border: "1px solid rgba(242,239,232,0.06)",
              }}
            >
              <div
                className="mt-1 h-2 w-2 shrink-0 rounded-full"
                style={{ background: item.accent, boxShadow: `0 0 8px ${item.accent}` }}
              />
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl font-bold text-bone">{item.title}</span>
                  <span
                    className="font-mono shrink-0 rounded-full px-3 py-1 text-[9px] uppercase tracking-[0.2em]"
                    style={{
                      background: `${item.accent}18`,
                      border: `1px solid ${item.accent}40`,
                      color: item.accent,
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="font-mono mt-0.5 text-[10px] uppercase tracking-[0.2em] text-bone-dim">
                  {item.subtitle}
                </div>
                <p className="font-body mt-2 text-sm leading-relaxed text-bone-dim">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="corner-label bottom-8 right-8">Experiments · R&amp;D</div>
    </div>
  );
}
