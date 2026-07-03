"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CustomCursor from "@/components/cursor/CustomCursor";
import Entrance from "@/components/sections/Entrance";
import Welcome from "@/components/sections/Welcome";
import DoorsGrid from "@/components/sections/DoorsGrid";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Lab from "@/components/sections/Lab";
import MayxzPage from "@/components/sections/MayxzPage";
import Contact from "@/components/sections/Contact";

export type PageId =
  | "entrance"
  | "welcome"
  | "doors"
  | "portfolio"
  | "about"
  | "services"
  | "lab"
  | "mayxz"
  | "contact";

const transitionVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -20 },
};

export default function MikeWorld() {
  const [page, setPage] = useState<PageId>("entrance");
  const [transitioning, setTransitioning] = useState(false);

  const navigate = useCallback((to: PageId) => {
    if (transitioning || to === page) return;
    setTransitioning(true);
    setTimeout(() => {
      setPage(to);
      setTransitioning(false);
    }, 600);
  }, [page, transitioning]);

  const goToDoors = useCallback(() => navigate("doors"), [navigate]);

  return (
    <>
      <CustomCursor />
      <div className="scanline" />

      {/* Transition curtain */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            className="transition-overlay"
            initial={{ scaleY: 0, transformOrigin: "top" }}
            animate={{ scaleY: 1, transformOrigin: "top" }}
            exit={{ scaleY: 0, transformOrigin: "bottom" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          variants={transitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0"
        >
          {page === "entrance"  && <Entrance  onEnter={() => navigate("welcome")} />}
          {page === "welcome"   && <Welcome   onContinue={() => navigate("doors")} />}
          {page === "doors"     && <DoorsGrid onNavigate={navigate} />}
          {page === "portfolio" && <Portfolio onBack={goToDoors} />}
          {page === "about"     && <About     onBack={goToDoors} />}
          {page === "services"  && <Services  onBack={goToDoors} />}
          {page === "lab"       && <Lab       onBack={goToDoors} />}
          {page === "mayxz"     && <MayxzPage onBack={goToDoors} />}
          {page === "contact"   && <Contact   onBack={goToDoors} />}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
