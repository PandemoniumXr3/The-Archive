"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/content";

const ease = [0.16, 1, 0.3, 1] as const;

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.08 * index, ease }}
      className="group relative overflow-hidden rounded-2xl"
      style={{
        background: "rgba(242,239,232,0.03)",
        border: "1px solid rgba(242,239,232,0.07)",
      }}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(300px circle at 30% 30%, ${project.accent}18, transparent 70%)` }}
      />

      {/* Clean accent header — no image placeholder text shown */}
      <div
        className="relative h-2 w-full"
        style={{ background: `linear-gradient(90deg, ${project.accent}60, ${project.accent}18)` }}
      >
        {/* Category pill */}
        <div
          className="absolute right-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
          style={{ background: `${project.accent}22`, border: `1px solid ${project.accent}44`, color: project.accent }}
        >
          {project.category}
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-bold text-bone sm:text-3xl">{project.title}</h3>
          <div className="flex items-center gap-3 shrink-0">
            <span
              className="font-mono rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em]"
              style={{ background: `${project.accent}18`, border: `1px solid ${project.accent}40`, color: project.accent }}
            >
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-bone-dim">{project.year}</span>
          </div>
        </div>

        <p className="font-body mt-2 text-sm leading-relaxed text-bone-dim">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono rounded-full border border-bone-faint px-3 py-1 text-[10px] uppercase tracking-wide text-bone-dim"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-4">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              data-cursor-label="Visit"
              className="font-mono group/link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-bone"
            >
              Live site <span className="transition-transform group-hover/link:translate-x-1">→</span>
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-bone"
            >
              GitHub →
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio({ onBack }: { onBack: () => void }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-void">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 h-full overflow-y-auto px-6 py-20 lg:px-[5vw]">
        {/* Header */}
        <div className="mb-14">
          <motion.button
            onClick={onBack}
            data-cursor="hover"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono mb-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-bone-dim transition-colors hover:text-bone"
          >
            ← Back
          </motion.button>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-bone-dim">04 — Portfolio</span>
          </motion.div>

          <div className="overflow-hidden mt-3">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease }}
              className="headline-lg text-bone"
            >
              Selected <span className="text-electric">work.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-body mt-4 max-w-lg text-sm leading-relaxed text-bone-dim"
          >
            Every project here was built from scratch — no templates, no
            generators. Real stacks, real clients, real results.
          </motion.p>
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 gap-6 pb-16 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>

      <div className="corner-label bottom-8 left-8">
        {projects.length} Projects
      </div>
    </div>
  );
}
