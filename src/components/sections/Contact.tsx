"use client";

import { motion } from "framer-motion";
import { contactInfo } from "@/data/content";
import dynamic from "next/dynamic";

const EntranceCanvas = dynamic(() => import("@/components/canvas/EntranceCanvas"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

const contactLinks = [
  { label: "Email",     value: contactInfo.email,    href: `mailto:${contactInfo.email}`,          accent: "#4080ff" },
  { label: "Instagram", value: contactInfo.instagram, href: "https://instagram.com/mayxz.nl",      accent: "#ff3040" },
  { label: "GitHub",    value: contactInfo.github,    href: `https://github.com/PandemoniumXr3`,   accent: "#7c4dff" },
];

export default function Contact({ onBack }: { onBack: () => void }) {
  return (
    <div className="vignette relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-void text-center">
      {/* Canvas behind */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <EntranceCanvas className="h-full w-full" />
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(200,169,110,0.07) 0%, transparent 65%)" }}
      />

      <motion.button
        onClick={onBack}
        data-cursor="hover"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-mono absolute left-6 top-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-bone-dim transition-colors hover:text-bone lg:left-[5vw]"
      >
        ← Back
      </motion.button>

      <div className="relative z-10 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="font-mono mb-6 text-[10px] uppercase tracking-[0.4em] text-bone-dim"
        >
          06 — Contact
        </motion.div>

        {["GOT SOMETHING", "WORTH BUILDING?"].map((line, i) => (
          <div key={line} className="overflow-hidden">
            <motion.div
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.05, delay: i * 0.14, ease }}
              className={`headline-xl glow-bone select-none ${i === 1 ? "text-electric glow-electric" : "text-bone"}`}
            >
              {line}
            </motion.div>
          </div>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-body mx-auto mt-6 max-w-sm text-sm leading-relaxed text-bone-dim"
        >
          {contactInfo.availability}. Response within 24 hours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-cursor="hover"
              data-cursor-label={link.label}
              className="group flex flex-col items-center gap-1.5 rounded-2xl border border-bone-faint px-8 py-5 transition-all duration-300 hover:border-opacity-40"
              style={{ "--acc": link.accent } as React.CSSProperties}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone-dim">
                {link.label}
              </span>
              <span
                className="font-display text-lg font-bold text-bone transition-colors duration-300 group-hover:text-[var(--acc)]"
              >
                {link.value}
              </span>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="font-mono mt-20 text-[10px] uppercase tracking-[0.35em] text-bone-dim"
        >
          Mike Ramírez · Groningen, NL · © {new Date().getFullYear()}
        </motion.div>
      </div>

      <div className="corner-label bottom-8 left-8">{contactInfo.location}</div>
      <div className="corner-label bottom-8 right-8">Open to collaboration</div>
    </div>
  );
}
