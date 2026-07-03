"use client";

import { motion } from "framer-motion";
import { services } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Services({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-20" />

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
            What I <span className="text-electric">build</span><br />for you.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-body mt-5 max-w-lg text-sm leading-relaxed text-bone-dim"
        >
          Not freelancer packages. Not agency overhead. Direct, fast,
          functional — built to save time and earn its cost on both sides.
        </motion.p>

        <div className="mt-14 grid grid-cols-1 gap-5 pb-16 sm:grid-cols-2">
          {services.map((svc, i) => (
            <motion.div
              key={svc.index}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease }}
              className="glass group relative overflow-hidden rounded-2xl p-7 transition-all duration-300 hover:border-bone-faint"
            >
              <div
                className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `radial-gradient(200px circle at 20% 20%, ${svc.accent}18, transparent 70%)` }}
              />

              <div className="relative z-10">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.25em]"
                  style={{ color: svc.accent }}
                >
                  {svc.index}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold text-bone">{svc.title}</h3>

                <ul className="mt-4 space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-bone-dim">
                      <span className="h-px w-4 shrink-0" style={{ background: svc.accent }} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div
                  className="font-mono mt-6 text-sm font-bold"
                  style={{ color: svc.accent }}
                >
                  {svc.range}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
